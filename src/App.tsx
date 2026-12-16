import { useEffect, useRef, useState, type ReactNode } from "react";
import { Megaphone, ShieldAlert, ShieldCheck } from "lucide-react";
import { ADMIN_EMAIL, withTimeout } from "@/config/firebase";
import { banDevice, isDeviceBanned, unbanDevice, watchBlacklist } from "@/features/blacklist/blacklist.repository";
import { clearInbox, pushBroadcast, sendUserMessage, watchBroadcast, watchInbox } from "@/features/notifications/notifications.repository";
import { createAccessKey, patchAccessKey, redeemAccessKey, removeAccessKey, setUserKey, watchKeys, watchSingleKey } from "@/features/keys/keys.repository";
import { ensureProfile, loginWithEmail, logoutCloud, observeAuth, prepareAuthPersistence, registerWithEmail } from "@/services/authentication";
import { firebaseErrorCode } from "@/services/firestore";
import { INACTIVITY_TIMEOUT } from "@/utils/constants";
import { ADMIN_PAGES, KEY_PAGES } from "@/core/router";
import { isKeyMember, isKeyPageAllowed } from "@/features/access-control/guards";
import { secureAccessCode } from "@/features/keys/key-generator";
import { downloadJson } from "@/services/export";
import { recordLogin, removeAccountRecord, setOnlineState, watchAccounts, watchProfile } from "@/features/users/users.repository";
import { watchLogs, writeLog } from "@/features/activity-logs/activity-log.repository";
import { getDeviceId, peekDeviceId } from "@/utils/device";
import { isMessageSeen, markMessageSeen, messageSignature } from "@/features/messages/message-state";
import { getKeyStatus } from "@/utils/formatters";
import { playSfx } from "@/utils/sfx";
import type {
  AccessKey,
  BlacklistEntry,
  Broadcast,
  InboxMessage,
  LogEntry,
  PageId,
  Profile,
  ToastTone,
} from "@/core/types";
import type { NewKeyInput, WorkspaceActions, WorkspaceValue } from "@/core/workspace";
import AuthView from "@/auth/AuthView";
import CosmicBackdrop from "@/components/shared/CosmicBackdrop";
import Dashboard from "@/components/layout/Dashboard";
import { WorkspaceProvider } from "@/core/WorkspaceProvider";
import { Brand, Modal, Spinner, ToastStack, type ToastItem } from "@/components/shared/ui";
import HomePage from "@/pages/dashboard/HomePage";
import AccountsPage from "@/pages/admin/AccountsPage";
import GenerateKeyPage from "@/pages/admin/GenerateKeyPage";
import KeysPage from "@/pages/admin/KeysPage";
import BlacklistPage from "@/pages/admin/BlacklistPage";
import LogsPage from "@/pages/admin/LogsPage";
import KeyInputPage from "@/pages/access/KeyInputPage";
import FaqPage from "@/pages/faq/FaqPage";
import TestingPage from "@/pages/testing/TestingPage";
import QureoPage from "@/pages/solutions/QureoPage";

type Unsubscribe = () => void;
type Phase = "loading" | "auth" | "app";
type Theme = "dark" | "light";
type Notice = { kind: "success" | "info" | "warning" | "error"; title: string; message: string } | null;


function mapAuthError(error: unknown): string {
  const code = firebaseErrorCode(error);
  if (["auth/invalid-credential", "auth/wrong-password", "auth/user-not-found", "auth/invalid-login-credentials"].includes(code)) {
    return "البريد الإلكتروني أو كلمة المرور غير صحيحة.";
  }
  if (code === "auth/email-already-in-use") return "هذا البريد مسجّل بالفعل. جرّب تسجيل الدخول.";
  if (code === "auth/invalid-email") return "البريد الإلكتروني غير صالح.";
  if (code === "auth/weak-password") return "كلمة المرور ضعيفة — استخدم 8 أحرف على الأقل.";
  if (code === "auth/too-many-requests") return "محاولات كثيرة. انتظر قليلاً ثم حاول مجدداً.";
  if (code === "auth/network-request-failed" || code === "OFFLINE") {
    return "تعذّر الاتصال بخادم Firebase بعد عدة محاولات. افتح «تشخيص الاتصال» لمعرفة السبب أو جرّب شبكة أخرى.";
  }
  if (code === "auth/api-key-not-valid" || code.includes("api-key")) {
    return "مفتاح Firebase غير صالح أو مقيّد بالنطاقات. راجع إعدادات API key في Google Cloud.";
  }
  if (code === "auth/unauthorized-domain") {
    return "هذا النطاق غير مصرّح به في Firebase Authentication. أضفه إلى Authorized Domains.";
  }
  if (code === "auth/web-storage-unsupported" || code === "auth/storage-unavailable") {
    return "متصفحك يمنع تخزين الجلسة. جرّب متصفحاً آخر أو افتح النسخة عبر رابط https.";
  }
  if (code === "auth/operation-not-allowed") return "تسجيل الدخول بالبريد غير مفعّل في إعدادات Firebase.";
  return "تعذّر إتمام العملية. حاول مرة أخرى.";
}

function mapActionError(error: unknown): string {
  const code = firebaseErrorCode(error);
  if (code === "KEY_NOT_FOUND") return "المفتاح غير موجود. تأكد من الكود أو تواصل مع الدعم.";
  if (code === "KEY_EXPIRED") return "انتهت صلاحية هذا المفتاح.";
  if (code === "DEVICE_LIMIT") return "تم الوصول إلى الحد الأقصى للأجهزة لهذا المفتاح.";
  if (code === "KEY_FORMAT") return "صيغة المفتاح غير صحيحة.";
  if (code === "permission-denied" || code === "firestore/permission-denied") {
    return "ليست لديك صلاحية لتنفيذ هذا الإجراء. تحقق من نشر قواعد Firestore.";
  }
  if (code === "unavailable") return "تعذّر الوصول إلى الخادم. تحقق من اتصالك بالإنترنت.";
  return "تعذّر تنفيذ العملية. تحقق من اتصالك وحاول مجدداً.";
}



function LoadingScreen({ theme }: { theme: Theme }) {
  return (
    <div className="relative flex min-h-dvh items-center justify-center overflow-hidden">
      <CosmicBackdrop variant="auth" theme={theme} />
      <div className="relative z-10 flex flex-col items-center px-6 text-center">
        <div className="relative grid h-24 w-24 place-items-center">
          <span
            className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-[var(--cyan)] border-l-[var(--purple)]"
            style={{ animationDuration: "1.9s" }}
          />
          <span
            className="absolute inset-2.5 animate-spin rounded-full border-2 border-transparent border-b-[var(--pink)] border-r-[var(--blue)]"
            style={{ animationDuration: "2.7s", animationDirection: "reverse" }}
          />
          <span className="hex-badge grid h-12 w-12 place-items-center bg-gradient-to-br from-[var(--cyan)] via-[var(--purple)] to-[var(--pink)] text-[#05040a]">
            <ShieldCheck size={22} />
          </span>
        </div>
        <Brand className="mt-6" />
        <div className="mt-5 flex items-center gap-2 text-xs text-[var(--muted)]">
          <Spinner size={14} />
          جارٍ تجهيز مساحتك الآمنة...
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [theme, setTheme] = useState<Theme>(() => {
    try {
      return localStorage.getItem("theme") === "light" ? "light" : "dark";
    } catch {
      return "dark";
    }
  });
  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => {
    try {
      return localStorage.getItem("neon_sfx") === "1";
    } catch {
      return false;
    }
  });
  const [phase, setPhase] = useState<Phase>("loading");
  const [profile, setProfile] = useState<Profile | null>(null);
  const [page, setPage] = useState<PageId>("home");
  const [authNotice, setAuthNotice] = useState<Notice>(null);
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [accounts, setAccounts] = useState<Profile[]>([]);
  const [keys, setKeys] = useState<AccessKey[]>([]);
  const [blacklist, setBlacklist] = useState<BlacklistEntry[]>([]);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [broadcast, setBroadcast] = useState<Broadcast | null>(null);
  const [activeKey, setActiveKey] = useState<AccessKey | null>(null);
  const [inbox, setInbox] = useState<InboxMessage | null>(null);
  const [incomingBroadcast, setIncomingBroadcast] = useState<Broadcast | null>(null);
  const [dataLoading, setDataLoading] = useState(false);
  const [backendNotice, setBackendNotice] = useState<string | null>(null);
  const [remaining, setRemaining] = useState(INACTIVITY_TIMEOUT);
  const [now, setNow] = useState(() => Date.now());

  const profileRef = useRef<Profile | null>(null);
  const phaseRef = useRef<Phase>("loading");
  const soundRef = useRef<boolean>(soundEnabled);
  const deviceIdRef = useRef<string>("");
  const lastActivityRef = useRef(Date.now());
  const logoutRef = useRef<(reason?: "manual" | "inactivity") => void>(() => undefined);
  const toastTimersRef = useRef<number[]>([]);

  useEffect(() => {
    profileRef.current = profile;
    phaseRef.current = phase;
    soundRef.current = soundEnabled;
  }, [profile, phase, soundEnabled]);

  useEffect(() => {
    document.documentElement.classList.toggle("light", theme === "light");
    try {
      localStorage.setItem("theme", theme);
    } catch {
      /* ignore */
    }
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem("neon_sfx", soundEnabled ? "1" : "0");
    } catch {
      /* ignore */
    }
  }, [soundEnabled]);

  const toast = (tone: ToastTone, message: string) => {
    const id = Date.now() + Math.floor(Math.random() * 1000);
    setToasts((items) => [...items.slice(-3), { id, tone, message }]);
    if (tone === "success") playSfx("success", soundRef.current);
    else if (tone === "error") playSfx("error", soundRef.current);
    const timer = window.setTimeout(() => {
      setToasts((items) => items.filter((item) => item.id !== id));
    }, 4800);
    toastTimersRef.current.push(timer);
  };

  useEffect(() => {
    return () => toastTimersRef.current.forEach((t) => window.clearTimeout(t));
  }, []);

  const isAdmin = profile?.email?.toLowerCase() === ADMIN_EMAIL;

  const performLogout = (reason: "manual" | "inactivity" = "manual") => {
    const current = profileRef.current;
    if (current) {
      setOnlineState(current.email, false).catch(() => undefined);
      logoutCloud().catch(() => undefined);
    }
    setPhase("auth");
    setProfile(null);
    setPage("home");
    setActiveKey(null);
    setIncomingBroadcast(null);
    setInbox(null);
    setBroadcast(null);
    setAccounts([]);
    setKeys([]);
    setBlacklist([]);
    setLogs([]);
    setBackendNotice(null);
    setRemaining(INACTIVITY_TIMEOUT);
    lastActivityRef.current = Date.now();
    if (reason === "inactivity") {
      setAuthNotice({
        kind: "warning",
        title: "تم تسجيل خروجك تلقائياً",
        message: "انتهت مهلة 5 دقائق دون أي تفاعل لحماية حسابك. يمكنك تسجيل الدخول مجدداً.",
      });
    }
  };
  logoutRef.current = performLogout;

  /* Safety guard so a slow auth callback never leaves the loading screen stuck */
  useEffect(() => {
    const guard = window.setTimeout(() => {
      if (phaseRef.current === "loading" && !profileRef.current) setPhase("auth");
    }, 7000);
    return () => window.clearTimeout(guard);
  }, []);

  /* Firebase authentication observer */
  useEffect(() => {
    let active = true;
    prepareAuthPersistence().catch(() => undefined);
    const stop = observeAuth(async (user) => {
      if (!active) return;
      if (!user) {
        setProfile(null);
        setPhase("auth");
        return;
      }
      try {
        setPhase("loading");
        const email = user.email || "";
        if (!email) {
          await logoutCloud().catch(() => undefined);
          setPhase("auth");
          setAuthNotice({ kind: "error", title: "تعذّر التحقق", message: "هذا الحساب لا يحتوي على بريد إلكتروني صالح." });
          return;
        }
        const knownDevice = deviceIdRef.current || peekDeviceId();
        const nextProfile = await withTimeout(ensureProfile(user, knownDevice), 18000, "PROFILE_TIMEOUT");
        if (!active) return;
        if (nextProfile.isBanned) {
          await logoutCloud().catch(() => undefined);
          setPhase("auth");
          setAuthNotice({ kind: "error", title: "الحساب محظور", message: "هذا الحساب موقوف من قبل الإدارة." });
          return;
        }
        const profileDevice = nextProfile.deviceId || "";
        let banned = false;
        try {
          banned = Boolean(profileDevice) && (await withTimeout(isDeviceBanned(profileDevice), 5000, "BAN_TIMEOUT"));
        } catch {
          banned = false;
        }
        if (banned) {
          await logoutCloud().catch(() => undefined);
          setPhase("auth");
          setAuthNotice({ kind: "error", title: "الجهاز محظور", message: "هذا الجهاز محظور من الوصول إلى Neon Cloud." });
          return;
        }
        if (!active) return;
        setProfile({ ...nextProfile, email: nextProfile.email || email });
        setPhase("app");
        setPage("home");
        setAuthNotice(null);
        lastActivityRef.current = Date.now();
        setRemaining(INACTIVITY_TIMEOUT);
        setOnlineState(nextProfile.email, true).catch(() => undefined);
        recordLogin(nextProfile.email).catch(() => undefined);

        // Background device-ban verification with fresh browser fingerprint
        void (async () => {
          try {
            const currentDevice = deviceIdRef.current || (await withTimeout(getDeviceId(), 5000, "DEVICE_TIMEOUT"));
            deviceIdRef.current = currentDevice;
            if (currentDevice && currentDevice !== profileDevice && (await isDeviceBanned(currentDevice))) {
              if (!active) return;
              await logoutCloud().catch(() => undefined);
              setProfile(null);
              setPhase("auth");
              setAuthNotice({ kind: "error", title: "الجهاز محظور", message: "هذا الجهاز محظور من الوصول إلى Neon Cloud." });
            }
          } catch {
            /* ignore fingerprint unavailability */
          }
        })();
      } catch (error) {
        if (!active) return;
        await logoutCloud().catch(() => undefined);
        setPhase("auth");
        const timedOut = error instanceof Error && error.message === "PROFILE_TIMEOUT";
        const denied = firebaseErrorCode(error) === "permission-denied";
        setAuthNotice({
          kind: "error",
          title: timedOut ? "تأخر الاتصال بقاعدة البيانات" : denied ? "صلاحية قاعدة البيانات" : "تعذّر التحقق",
          message: timedOut
            ? "استغرقت قراءة ملفك الشخصي وقتاً طويلاً. تأكد من الإنترنت وحاول مجدداً."
            : denied
              ? "قواعد Firestore تمنع قراءة ملف الحساب. انشر ملف firestore.rules المرفق من Firebase Console."
              : "لم نتمكن من تحميل بيانات حسابك. تحقق من اتصالك وحاول مجدداً.",
        });
      }
    });
    return () => {
      active = false;
      stop();
    };
  }, []);

  /* Mark offline on tab close */
  useEffect(() => {
    const markOffline = () => {
      const current = profileRef.current;
      if (current) setOnlineState(current.email, false).catch(() => undefined);
    };
    window.addEventListener("beforeunload", markOffline);
    window.addEventListener("pagehide", markOffline);
    return () => {
      window.removeEventListener("beforeunload", markOffline);
      window.removeEventListener("pagehide", markOffline);
    };
  }, []);

  /* Firestore live subscriptions */
  useEffect(() => {
    if (!profile) return undefined;
    setDataLoading(true);
    const unsubs: Unsubscribe[] = [];
    const onErr = () => {
      setBackendNotice("تعذّر تحميل بعض البيانات بسبب صلاحيات Firestore. تأكد من نشر ملف firestore.rules في Firebase Console.");
      setDataLoading(false);
    };

    if (isAdmin) {
      unsubs.push(watchAccounts((next) => { setAccounts(next); setDataLoading(false); }, onErr));
      unsubs.push(watchKeys((next) => { setKeys(next); setDataLoading(false); }, onErr));
      unsubs.push(watchBlacklist(setBlacklist, onErr));
      unsubs.push(watchLogs(setLogs, onErr));
    } else {
      setDataLoading(false);
    }

    unsubs.push(
      watchProfile(profile.email, (next) => {
        if (!next) {
          setAuthNotice({ kind: "error", title: "انتهت الجلسة", message: "لم يعد ملف حسابك موجوداً." });
          logoutRef.current("manual");
          return;
        }
        if (next.isBanned) {
          setAuthNotice({ kind: "error", title: "تم إيقاف الحساب", message: "أوقفت الإدارة هذا الحساب." });
          logoutRef.current("manual");
          return;
        }
        setProfile((cur) => (cur ? { ...cur, ...next, email: cur.email } : cur));
      })
    );
    unsubs.push(watchBroadcast(setBroadcast));
    unsubs.push(
      watchInbox(profile.email, (message) => {
        if (!message) {
          setInbox(null);
          return;
        }
        const signature = messageSignature(`inbox_${profile.email}`, message.timestamp, message.text);
        if (isMessageSeen(signature)) return;
        setInbox(message);
      })
    );

    return () => unsubs.forEach((u) => { try { u(); } catch { /* ignore */ } });
  }, [profile?.email, isAdmin]);

  /* Live key watcher for members */
  useEffect(() => {
    if (!profile || isAdmin || !profile.activeKeyCode) {
      setActiveKey(null);
      return undefined;
    }
    return watchSingleKey(profile.activeKeyCode, (key) => {
      if (!key) {
        setActiveKey(null);
        if (profileRef.current?.activeKeyCode) {
          setUserKey(profile.email, null).catch(() => undefined);
          setProfile((cur) => (cur ? { ...cur, activeKeyCode: null } : cur));
          toast("error", "تم إلغاء المفتاح أو حذفه — تم سحب الوصول.");
          setPage("key-input");
        }
        return;
      }
      const isMember = isKeyMember(key, profile.email);
      if (key.claimedAt && !isMember) {
        setActiveKey(null);
        setUserKey(profile.email, null).catch(() => undefined);
        setProfile((cur) => (cur ? { ...cur, activeKeyCode: null } : cur));
        toast("error", "تم سحب وصول هذا الجهاز من المفتاح.");
        setPage("key-input");
        return;
      }
      setActiveKey(key);
    });
  }, [profile?.email, profile?.activeKeyCode, isAdmin]);

  /* Broadcast popup */
  useEffect(() => {
    if (!broadcast || !profile) return;
    const signature = messageSignature(`broadcast_${profile.email}`, broadcast.timestamp, broadcast.text);
    if (isMessageSeen(signature)) return;
    setIncomingBroadcast(broadcast);
  }, [broadcast?.timestamp, broadcast?.text, profile?.email]);

  /* 1-second clock + 5-minute inactivity auto-logout + exact key expiry enforcement */
  useEffect(() => {
    if (phase !== "app") return undefined;
    lastActivityRef.current = Date.now();
    setRemaining(INACTIVITY_TIMEOUT);

    const bump = () => {
      const ts = Date.now();
      if (ts - lastActivityRef.current >= INACTIVITY_TIMEOUT) {
        logoutRef.current("inactivity");
        return;
      }
      lastActivityRef.current = ts;
      setRemaining(INACTIVITY_TIMEOUT);
    };

    const events: (keyof WindowEventMap)[] = ["pointerdown", "keydown", "touchstart", "wheel", "scroll"];
    events.forEach((ev) => window.addEventListener(ev, bump, { passive: true }));

    const onVis = () => {
      if (document.visibilityState === "visible") {
        const elapsed = Date.now() - lastActivityRef.current;
        if (elapsed >= INACTIVITY_TIMEOUT) logoutRef.current("inactivity");
        else setRemaining(Math.max(0, INACTIVITY_TIMEOUT - elapsed));
      }
    };
    document.addEventListener("visibilitychange", onVis);

    const interval = window.setInterval(() => {
      const ts = Date.now();
      setNow(ts);
      const next = INACTIVITY_TIMEOUT - (ts - lastActivityRef.current);
      if (next <= 0) logoutRef.current("inactivity");
      else setRemaining(next);
    }, 1000);

    return () => {
      events.forEach((ev) => window.removeEventListener(ev, bump));
      document.removeEventListener("visibilitychange", onVis);
      window.clearInterval(interval);
    };
  }, [phase, profile?.email]);

  /* Exact key expiry revocation */
  useEffect(() => {
    if (!activeKey?.expiry || !profile || isAdmin) return;
    if (now >= activeKey.expiry) {
      setActiveKey(null);
      setUserKey(profile.email, null).catch(() => undefined);
      setProfile((cur) => (cur ? { ...cur, activeKeyCode: null } : cur));
      toast("error", "انتهت صلاحية مفتاحك. جدّد المفتاح للمتابعة.");
      setPage("key-input");
    }
  }, [now, activeKey?.expiry, profile?.email, isAdmin]);

  /* Route guards */
  useEffect(() => {
    if (phase !== "app" || !profile) return;
    if (!isAdmin && ADMIN_PAGES.includes(page)) {
      setPage("home");
      return;
    }
    if (KEY_PAGES.includes(page)) {
      const allowed = isKeyPageAllowed(activeKey, profile.email, page, now);
      if (!allowed) setPage(isAdmin ? "home" : "key-input");
    }
  }, [phase, page, isAdmin, activeKey, profile?.email, now]);

  /* Auth handlers */
  const handleLogin = async (email: string, password: string) => {
    try {
      setAuthNotice(null);
      await withTimeout(loginWithEmail(email, password), 25000, "AUTH_TIMEOUT");
    } catch (error) {
      if (error instanceof Error && error.message === "AUTH_TIMEOUT") {
        throw new Error("تأخر الاتصال بخادم Firebase. تأكد من الإنترنت ثم حاول مجدداً.");
      }
      throw new Error(mapAuthError(error));
    }
  };

  const handleRegister = async ({ username, email, password }: { username: string; email: string; password: string }) => {
    try {
      const deviceId = deviceIdRef.current || (await withTimeout(getDeviceId(), 5000, "DEVICE_TIMEOUT"));
      deviceIdRef.current = deviceId;
      const banned = await withTimeout(isDeviceBanned(deviceId), 6000, "BAN_TIMEOUT").catch(() => false);
      if (banned) throw new Error("هذا الجهاز محظور من إنشاء الحسابات.");
      await withTimeout(registerWithEmail({ username, email, password, deviceId }), 30000, "AUTH_TIMEOUT");
      await writeLog("إنشاء حساب", `انضم عضو جديد: ${username}`, username);
    } catch (error) {
      if (error instanceof Error && (error.message.includes("محظور") || error.message.includes("تعذّر"))) throw error;
      if (error instanceof Error && error.message === "AUTH_TIMEOUT") {
        throw new Error("استغرق إنشاء الحساب وقتاً طويلاً. حاول مجدداً.");
      }
      throw new Error(mapAuthError(error));
    }
  };

;

  const buildKey = (input: NewKeyInput): AccessKey => ({
    code: secureAccessCode(),
    pages: input.pages,
    deviceLimit: Math.max(1, Math.floor(input.deviceLimit)),
    devicesUsed: [],
    durationMs: input.durationMs,
    claimedAt: null,
    expiry: null,
    createdAt: Date.now(),
    allowedLevels: input.allowedLevels || "all",
    createdBy: profile?.email || ADMIN_EMAIL,
  });

  const actions: WorkspaceActions = {
    toast,
    navigate: (nextPage) => {
      setPage(nextPage);
      window.setTimeout(() => window.scrollTo({ top: 0, behavior: "smooth" }), 0);
    },
    generateKey: async (input) => {
      const key = buildKey(input);
      try {
        await createAccessKey(key);
        await writeLog("توليد مفتاح", `${key.code} · ${input.pages.join(", ")}`, profile?.username || "مدير");
        toast("success", "تم توليد المفتاح بنجاح.");
        return key.code;
      } catch (error) {
        toast("error", mapActionError(error));
        return null;
      }
    },
    generateKeysBatch: async (input, count) => {
      const total = Math.max(1, Math.min(10, Math.floor(count)));
      const created: string[] = [];
      try {
        for (let i = 0; i < total; i += 1) {
          const key = buildKey(input);
          key.createdAt += i;
          await createAccessKey(key);
          created.push(key.code);
        }
        await writeLog("توليد دفعة مفاتيح", `تم توليد ${created.length} مفاتيح`, profile?.username || "مدير");
        toast("success", `تم توليد ${created.length} مفاتيح بنجاح.`);
        return created;
      } catch (error) {
        toast("error", mapActionError(error));
        return created;
      }
    },
    updateKey: async (code, updates) => {
      try {
        const previous = keys.find((k) => k.code === code);
        const removed = previous
          ? (previous.devicesUsed || []).filter((d) => !(updates.devicesUsed || []).some((n) => n.email === d.email))
          : [];
        await patchAccessKey(code, updates);
        await Promise.allSettled(removed.map((d) => setUserKey(d.email, null)));
        await writeLog("تعديل مفتاح", `${code}${removed.length ? ` · سحب ${removed.length} جهاز` : ""}`, profile?.username || "مدير");
        toast("success", "تم حفظ تعديلات المفتاح.");
        return true;
      } catch (error) {
        toast("error", mapActionError(error));
        return false;
      }
    },
    deleteKey: async (code) => {
      try {
        const target = keys.find((k) => k.code === code);
        await removeAccessKey(code);
        await Promise.allSettled((target?.devicesUsed || []).map((d) => setUserKey(d.email, null)));
        await writeLog("حذف مفتاح", code, profile?.username || "مدير");
        toast("success", "تم حذف المفتاح وسحب الوصول المرتبط به.");
        return true;
      } catch (error) {
        toast("error", mapActionError(error));
        return false;
      }
    },
    deleteExpiredKeys: async () => {
      const expired = keys.filter((k) => getKeyStatus(k, Date.now()) === "expired");
      if (!expired.length) return 0;
      let count = 0;
      for (const k of expired) {
        try {
          await removeAccessKey(k.code);
          await Promise.allSettled((k.devicesUsed || []).map((d) => setUserKey(d.email, null)));
          count += 1;
        } catch {
          /* continue */
        }
      }
      if (count > 0) {
        await writeLog("تنظيف مفاتيح منتهية", `تم حذف ${count} مفتاح منتهٍ`, profile?.username || "مدير");
        toast("success", `تم حذف ${count} مفتاح منتهي الصلاحية.`);
      }
      return count;
    },
    banAccount: async (account, reason) => {
      if (!account.deviceId) {
        toast("error", "لا توجد بصمة جهاز مسجّلة لهذا الحساب بعد.");
        return false;
      }
      try {
        await banDevice({ deviceId: account.deviceId, email: account.email, username: account.username, reason });
        await writeLog("حظر حساب", `${account.username} (${account.email})`, profile?.username || "مدير");
        toast("success", "تم حظر الجهاز وإيقاف الحساب.");
        return true;
      } catch (error) {
        toast("error", mapActionError(error));
        return false;
      }
    },
    unbanDevice: async (entry) => {
      try {
        await unbanDevice(entry.id || entry.deviceId || "", entry.email);
        await writeLog("فك حظر", entry.email, profile?.username || "مدير");
        toast("success", "تم إلغاء حظر الجهاز.");
        return true;
      } catch (error) {
        toast("error", mapActionError(error));
        return false;
      }
    },
    deleteAccount: async (email) => {
      try {
        await removeAccountRecord(email);
        await writeLog("حذف حساب", email, profile?.username || "مدير");
        toast("success", "تم حذف الحساب من قاعدة البيانات.");
        return true;
      } catch (error) {
        toast("error", mapActionError(error));
        return false;
      }
    },
    sendMessage: async (email, text) => {
      try {
        await sendUserMessage(email, text);
        await writeLog("إرسال رسالة", email, profile?.username || "مدير");
        toast("success", "تم إرسال الرسالة بنجاح.");
        return true;
      } catch (error) {
        toast("error", mapActionError(error));
        return false;
      }
    },
    broadcast: async (text, tone = "info") => {
      try {
        await pushBroadcast(text, tone);
        await writeLog("بث إشعار", text, profile?.username || "مدير");
        toast("success", "تم بث الإشعار لجميع الأعضاء.");
        return true;
      } catch (error) {
        toast("error", mapActionError(error));
        return false;
      }
    },
    redeemKey: async (rawCode) => {
      if (!profile) return false;
      try {
        const result = await redeemAccessKey(rawCode.trim(), profile);
        setProfile((cur) => (cur ? { ...cur, activeKeyCode: result.code } : cur));
        await writeLog("إدخال مفتاح", result.code, profile.username);
        toast("success", "تم التحقق من المفتاح وتفعيل وصولك.");
        const firstPage = (result.pages?.[0] as PageId) || "page-solve";
        window.setTimeout(() => setPage(firstPage), 700);
        return true;
      } catch (error) {
        toast("error", mapActionError(error));
        return false;
      }
    },
    logout: () => logoutRef.current("manual"),
    downloadBackup: async () => {
      downloadJson(
        { exportedAt: new Date().toISOString(), accounts, keys, blacklist, logs },
        "neon-cloud-backup"
      );
      toast("success", "تم تنزيل النسخة الاحتياطية بنجاح.");
    },
  };

  if (phase === "loading") return <LoadingScreen theme={theme} />;

  if (phase === "auth" || !profile) {
    return (
      <>
        <AuthView
          theme={theme}
          onToggleTheme={() => setTheme((c) => (c === "dark" ? "light" : "dark"))}
          soundEnabled={soundEnabled}
          onToggleSound={() => {
            const next = !soundEnabled;
            setSoundEnabled(next);
            if (next) playSfx("click", true);
          }}
          onLogin={handleLogin}
          onRegister={handleRegister}
          notice={authNotice}
        />
        <ToastStack items={toasts} onDismiss={(id) => setToasts((items) => items.filter((i) => i.id !== id))} />
      </>
    );
  }

  const workspace: WorkspaceValue = {
    profile,
    accounts,
    keys,
    blacklist,
    logs,
    activeKey,
    isAdmin: Boolean(isAdmin),
    dataLoading,
    backendNotice,
    now,
    soundEnabled,
    setSoundEnabled,
    actions,
  };

  const dismissBroadcast = () => {
    if (incomingBroadcast) {
      markMessageSeen(messageSignature(`broadcast_${profile.email}`, incomingBroadcast.timestamp, incomingBroadcast.text));
    }
    setIncomingBroadcast(null);
  };

  const dismissInbox = () => {
    if (inbox) {
      markMessageSeen(messageSignature(`inbox_${profile.email}`, inbox.timestamp, inbox.text));
    }
    setInbox(null);
    clearInbox(profile.email).catch(() => undefined);
  };

  let pageContent: ReactNode;
  switch (page) {
    case "accounts":
      pageContent = <AccountsPage />;
      break;
    case "generate-key":
      pageContent = <GenerateKeyPage />;
      break;
    case "keys-list":
      pageContent = <KeysPage />;
      break;
    case "blacklist":
      pageContent = <BlacklistPage />;
      break;
    case "logs":
      pageContent = <LogsPage />;
      break;
    case "key-input":
      pageContent = <KeyInputPage />;
      break;
    case "faq":
      pageContent = <FaqPage />;
      break;
    case "page-solve":
      pageContent = <QureoPage />;
      break;
    case "page-test":
      pageContent = <TestingPage mode="test" />;
      break;
    default:
      pageContent = <HomePage />;
  }

  const broadcastModalTone =
    incomingBroadcast?.tone === "warning" ? "warning" : incomingBroadcast?.tone === "success" ? "success" : "info";

  return (
    <WorkspaceProvider value={workspace}>
      <Dashboard
        page={page}
        onNavigate={actions.navigate}
        theme={theme}
        onToggleTheme={() => setTheme((c) => (c === "dark" ? "light" : "dark"))}
        sessionRemaining={remaining}
        sessionTotal={INACTIVITY_TIMEOUT}
        warningVisible={remaining <= 60_000 && remaining > 0}
        onExtendSession={() => {
          lastActivityRef.current = Date.now();
          setRemaining(INACTIVITY_TIMEOUT);
          toast("info", "تم تجديد مهلة الجلسة إلى 5 دقائق.");
        }}
        onLogout={() => {
          setAuthNotice(null);
          logoutRef.current("manual");
        }}
      >
        {pageContent}
      </Dashboard>

      <Modal
        open={Boolean(incomingBroadcast)}
        onClose={dismissBroadcast}
        title="إشعار من إدارة Neon Cloud"
        description="رسالة عامة لجميع الأعضاء"
        icon={Megaphone}
        tone={broadcastModalTone}
        footer={
          <button type="button" className="btn btn-primary btn-sm" onClick={dismissBroadcast}>
            <ShieldCheck size={14} /> حسناً، شكراً
          </button>
        }
      >
        <div className="inner-well p-4">
          <p className="whitespace-pre-wrap text-sm font-medium leading-7">{incomingBroadcast?.text}</p>
          <div className="mt-2.5 text-[11px] text-[var(--faint)]">
            {incomingBroadcast
              ? new Intl.DateTimeFormat("ar-EG-u-nu-latn", { dateStyle: "medium", timeStyle: "short" }).format(
                  new Date(incomingBroadcast.timestamp)
                )
              : ""}
          </div>
        </div>
      </Modal>

      <Modal
        open={Boolean(inbox)}
        onClose={dismissInbox}
        title="رسالة من المطور"
        description="رسالة خاصة موجهة لحسابك"
        icon={Megaphone}
        tone="warning"
        footer={
          <button type="button" className="btn btn-pink btn-sm" onClick={dismissInbox}>
            <ShieldCheck size={14} /> حسناً، فهمت
          </button>
        }
      >
        <div className="inner-well p-4">
          <p className="whitespace-pre-wrap text-sm leading-7">{inbox?.text}</p>
          <div className="mt-2.5 flex items-center gap-1.5 text-[11px] text-[var(--faint)]">
            <ShieldAlert size={12} /> فريقنا لا يطلب كلمة المرور أبداً.
          </div>
        </div>
      </Modal>

      <ToastStack items={toasts} onDismiss={(id) => setToasts((items) => items.filter((i) => i.id !== id))} />
    </WorkspaceProvider>
  );
}
