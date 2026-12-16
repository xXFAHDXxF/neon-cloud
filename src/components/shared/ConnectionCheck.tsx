import { useCallback, useEffect, useState } from "react";
import {
  Activity,
  CheckCircle2,
  ClipboardCopy,
  CloudOff,
  Copy,
  Database,
  Globe2,
  KeyRound,
  RefreshCw,
  RotateCcw,
  ServerCrash,
  ShieldAlert,
  Wifi,
  WifiOff,
  XCircle,
} from "lucide-react";
import { FIREBASE_API_KEY, FIREBASE_PROJECT_ID } from "@/config/firebase";
import { Modal, Spinner } from "@/components/shared/ui";
import { cn } from "@/utils/cn";

type Status = "running" | "ok" | "warn" | "fail";

interface CheckResult {
  id: string;
  label: string;
  detail: string;
  status: Status;
  http?: number;
  ms?: number;
  error?: string;
}

const initialChecks: CheckResult[] = [
  { id: "online", label: "اتصال الجهاز بالإنترنت", detail: "جارٍ الفحص...", status: "running" },
  { id: "network", label: "الوصول إلى خدمات Google", detail: "جارٍ الفحص...", status: "running" },
  { id: "auth", label: "خادم تسجيل الدخول (Firebase Auth)", detail: "جارٍ الفحص...", status: "running" },
  { id: "firestore", label: "قاعدة البيانات (Firestore)", detail: "جارٍ الفحص...", status: "running" },
];

async function timedFetch(url: string, init?: RequestInit, timeout = 12000) {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), timeout);
  const started = performance.now();
  try {
    const response = await fetch(url, { ...init, signal: controller.signal, cache: "no-store" });
    return { response, ms: Math.round(performance.now() - started) };
  } finally {
    window.clearTimeout(timer);
  }
}

export default function ConnectionCheck({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [checks, setChecks] = useState<CheckResult[]>(initialChecks);
  const [copied, setCopied] = useState(false);
  const [running, setRunning] = useState(false);
  const [resetting, setResetting] = useState(false);

  const resetBrowserSession = async () => {
    if (!window.confirm("سيتم مسح الجلسة المؤقتة وإعادة تحميل الصفحة. حسابك في Firebase لن يتأثر. متابعة؟")) return;
    setResetting(true);
    try {
      Object.keys(localStorage)
        .filter((key) => key.startsWith("neon_") || key.startsWith("seen_broadcast_"))
        .forEach((key) => localStorage.removeItem(key));
      sessionStorage.clear();
      if ("caches" in window) {
        const names = await caches.keys();
        await Promise.all(names.map((name) => caches.delete(name)));
      }
      if (indexedDB && indexedDB.databases) {
        const databases = await indexedDB.databases();
        await Promise.all(
          databases
            .filter((db) => db.name && /firebase/i.test(db.name))
            .map(
              (db) =>
                new Promise<void>((resolve) => {
                  const req = indexedDB.deleteDatabase(db.name as string);
                  req.onsuccess = req.onerror = req.onblocked = () => resolve();
                })
            )
        );
      }
    } catch {
      /* best effort */
    }
    window.location.reload();
  };

  const run = useCallback(async () => {
    setRunning(true);
    const next: CheckResult[] = [];
    const push = (item: CheckResult) => {
      next.push(item);
      setChecks([
        ...next,
        ...initialChecks.slice(next.length).map((rest) => ({ ...rest, status: "running" as Status, detail: "جارٍ الفحص..." })),
      ]);
    };

    const online = typeof navigator === "undefined" ? true : navigator.onLine;
    push({
      id: "online",
      label: "اتصال الجهاز بالإنترنت",
      detail: online
        ? `المتصفح متصل · ${window.location.protocol === "file:" ? "ملف محلي (file://)" : window.location.host}`
        : "المتصفح في وضع عدم الاتصال. وصّل الشبكة ثم أعد الفحص.",
      status: online ? "ok" : "fail",
    });

    if (!online) {
      initialChecks.slice(1).forEach((item) =>
        push({ ...item, detail: "لم يُنفَّذ لأن الجهاز غير متصل بالإنترنت.", status: "fail" })
      );
    } else {
      try {
        const { response, ms } = await timedFetch("https://www.gstatic.com/generate_204", { mode: "no-cors" });
        push({
          id: "network",
          label: "الوصول إلى خدمات Google",
          detail: `استجابة سليمة في ${ms}ms.`,
          status: "ok",
          ms,
          http: response.status || undefined,
        });
      } catch (error) {
        push({
          id: "network",
          label: "الوصول إلى خدمات Google",
          detail: "تعذّر الوصول إلى gstatic.com — قد يحجب جدار الحماية أو مانع الإعلانات طلبات Google.",
          status: "fail",
          error: String(error),
        });
      }

      try {
        const { response, ms } = await timedFetch(
          `https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${FIREBASE_API_KEY}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email: "connection-check@invalid.test", password: "not-a-real-password", returnSecureToken: true }),
          }
        );
        const payload = (await response.json().catch(() => ({}))) as { error?: { message?: string } };
        const message = payload?.error?.message || "";
        const reachable = response.status === 400 || response.ok;
        const referrerBlocked = /HTTP_REFERRER_BLOCKED|REFERRER/i.test(message);
        const apiDisabled = /API_KEY|PROJECT|CONFIGURATION_NOT_FOUND|PERMISSION_DENIED|FORBIDDEN|SERVICE_BLOCKED/i.test(message);
        push({
          id: "auth",
          label: "خادم تسجيل الدخول (Firebase Auth)",
          detail: reachable
            ? `الخادم يستجيب (HTTP ${response.status}) في ${ms}ms.`
            : referrerBlocked
              ? `مفتاح Firebase مقيّد بالنطاقات (${message}). أزل تقييد HTTP referrers من Google Cloud أو اسمح بنطاقك.`
              : apiDisabled
                ? `استجابة HTTP ${response.status} (${message}). راجع إعدادات المفتاح وخدمة Identity Toolkit.`
                : `استجابة غير متوقعة HTTP ${response.status}${message ? ` (${message})` : ""}.`,
          status: reachable ? "ok" : "warn",
          http: response.status,
          ms,
        });
      } catch (error) {
        push({
          id: "auth",
          label: "خادم تسجيل الدخول (Firebase Auth)",
          detail: "تعذّر الوصول إلى identitytoolkit.googleapis.com. جرّب شبكة أخرى أو أوقف مانع الإعلانات.",
          status: "fail",
          error: String(error),
        });
      }

      try {
        const { response, ms } = await timedFetch(
          `https://firestore.googleapis.com/v1/projects/${FIREBASE_PROJECT_ID}/databases/(default)/documents/users/connection-check@invalid.test`
        );
        const reachable = response.status > 0 && response.status !== 503;
        push({
          id: "firestore",
          label: "قاعدة البيانات (Firestore)",
          detail: reachable
            ? `الخادم يستجيب (HTTP ${response.status}) في ${ms}ms.${response.status === 403 ? " رفض 403 طبيعي قبل تسجيل الدخول." : ""}`
            : `الخادم غير جاهز (HTTP ${response.status}).`,
          status: reachable ? "ok" : "fail",
          http: response.status,
          ms,
        });
      } catch (error) {
        push({
          id: "firestore",
          label: "قاعدة البيانات (Firestore)",
          detail: "تعذّر الوصول إلى firestore.googleapis.com. تحقق من الشبكة.",
          status: "fail",
          error: String(error),
        });
      }
    }

    setChecks(next);
    setRunning(false);
  }, []);

  useEffect(() => {
    if (open) void run();
  }, [open, run]);

  const failed = checks.filter((c) => c.status === "fail");
  const warned = checks.filter((c) => c.status === "warn");
  const summary = running
    ? "جارٍ فحص الاتصال..."
    : failed.length
      ? "يوجد حجب أو انقطاع يمنع الوصول إلى Firebase من هذه الشبكة."
      : warned.length
        ? "الاتصال يصل لكن هناك إعداداً يحتاج مراجعة في Firebase."
        : "الاتصال بخوادم Firebase سليم تماماً من هذا الجهاز.";

  const report = [
    "Neon Cloud — تقرير الاتصال",
    `التاريخ: ${new Date().toISOString()}`,
    `البروتوكول: ${window.location.protocol}//${window.location.host || "local"}`,
    `الاتصال: ${navigator.onLine ? "متصل" : "غير متصل"}`,
    ...checks.map((c) => `- ${c.label}: ${c.status} | ${c.detail}${c.error ? ` | ${c.error}` : ""}`),
  ].join("\n");

  const iconById: Record<string, typeof Wifi> = { online: Wifi, network: Globe2, auth: KeyRound, firestore: Database };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="تشخيص الاتصال"
      description="فحص مباشر للشبكة وخوادم Firebase من متصفحك."
      icon={Activity}
      tone="info"
      footer={
        <>
          <button type="button" disabled={resetting} className="btn btn-secondary btn-sm" onClick={() => void resetBrowserSession()}>
            <RotateCcw size={13} className={resetting ? "animate-spin" : ""} /> مسح الجلسة
          </button>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(report);
                setCopied(true);
                window.setTimeout(() => setCopied(false), 1600);
              } catch {
                setCopied(false);
              }
            }}
          >
            {copied ? <Copy size={13} /> : <ClipboardCopy size={13} />} {copied ? "تم النسخ" : "نسخ التقرير"}
          </button>
          <button type="button" disabled={running} className="btn btn-primary btn-sm" onClick={() => void run()}>
            {running ? <Spinner size={13} /> : <RefreshCw size={13} />} إعادة الفحص
          </button>
        </>
      }
    >
      <div className="space-y-2.5">
        {checks.map((check) => {
          const Icon = iconById[check.id] || Wifi;
          return (
            <div
              key={check.id}
              className={cn(
                "rounded-2xl border p-3 transition-colors",
                check.status === "ok"
                  ? "border-[rgba(34,230,160,.24)] bg-[rgba(34,230,160,.05)]"
                  : check.status === "warn"
                    ? "border-[rgba(255,191,92,.26)] bg-[rgba(255,191,92,.06)]"
                    : check.status === "fail"
                      ? "border-[rgba(255,77,109,.28)] bg-[rgba(255,77,109,.06)]"
                      : "border-[var(--line)] bg-[var(--input-bg)]"
              )}
            >
              <div className="flex items-center gap-2.5">
                <Icon size={15} className="text-[var(--muted)]" />
                <span className="text-xs font-bold">{check.label}</span>
                <span className="mr-auto flex items-center gap-1.5">
                  {check.ms !== undefined && <span className="key-code text-[11px] text-[var(--faint)]">{check.ms}ms</span>}
                  {check.status === "ok" && <CheckCircle2 size={15} className="text-[var(--green)]" />}
                  {check.status === "warn" && <ShieldAlert size={15} className="text-[var(--amber)]" />}
                  {check.status === "fail" && <XCircle size={15} className="text-[var(--danger)]" />}
                  {check.status === "running" && <Spinner size={14} className="text-[var(--muted)]" />}
                </span>
              </div>
              <p className="mt-1 pr-6 text-xs leading-5 text-[var(--muted)]">{check.detail}</p>
            </div>
          );
        })}
      </div>

      <div
        className={cn(
          "mt-3.5 flex items-start gap-2.5 rounded-2xl border px-3.5 py-3 text-xs leading-6",
          failed.length
            ? "border-[rgba(255,77,109,.28)] bg-[rgba(255,77,109,.07)] text-[var(--danger)]"
            : warned.length
              ? "border-[rgba(255,191,92,.28)] bg-[rgba(255,191,92,.07)] text-[var(--amber)]"
              : "border-[rgba(34,230,160,.24)] bg-[rgba(34,230,160,.06)] text-[var(--green)]"
        )}
      >
        {failed.length ? <CloudOff size={15} className="mt-0.5 shrink-0" /> : warned.length ? <ServerCrash size={15} className="mt-0.5 shrink-0" /> : <Wifi size={15} className="mt-0.5 shrink-0" />}
        <div className="font-semibold">{summary}</div>
      </div>

      <div className="mt-3 flex items-center gap-2 text-[11px] text-[var(--faint)]">
        {navigator.onLine ? <Wifi size={12} className="text-[var(--green)]" /> : <WifiOff size={12} className="text-[var(--danger)]" />}
        <span className="truncate" dir="ltr">
          {window.location.protocol}//{window.location.host || "local-file"}
        </span>
      </div>
    </Modal>
  );
}
