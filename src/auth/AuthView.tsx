import {
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type FormEvent,
  type KeyboardEvent as ReactKeyboardEvent,
  type MouseEvent as ReactMouseEvent,
} from "react";
import {
  Activity,
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  AtSign,
  Check,
  CheckCircle2,
  Eye,
  EyeOff,
  Fingerprint,
  KeyRound,
  LockKeyhole,
  LifeBuoy,
  Mail,
  MessageCircle,
  Send,
  ShieldCheck,
  Sparkles,
  TimerReset,
  UserPlus,
  UserRound,
  Volume2,
  VolumeX,
  Zap,
} from "lucide-react";
import { cn } from "@/utils/cn";
import { isValidEmail } from "@/utils/validators";
import { playSfx } from "@/utils/sfx";
import CosmicBackdrop from "@/components/shared/CosmicBackdrop";
import ConnectionCheck from "@/components/shared/ConnectionCheck";
import { Brand, Modal, Spinner, ThemeToggle } from "@/components/shared/ui";
import { SUPPORT_TELEGRAM, telegramUrl, whatsappUrl } from "@/utils/constants";

export interface AuthRegisterInput {
  username: string;
  email: string;
  password: string;
}

interface AuthViewProps {
  theme: "dark" | "light";
  onToggleTheme: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onLogin: (email: string, password: string) => Promise<void>;
  onRegister: (input: AuthRegisterInput) => Promise<void>;
  notice?: { kind: "success" | "info" | "warning" | "error"; title: string; message: string } | null;
}

type Mode = "login" | "register";

interface Spark {
  id: number;
  dx: number;
  dy: number;
  color: string;
  size: number;
  delay: number;
}

function passwordChecks(password: string) {
  return [
    { label: "8+ أحرف", ok: password.length >= 8 },
    { label: "حرف كبير", ok: /[A-Z]/.test(password) },
    { label: "رقم", ok: /\d/.test(password) },
    { label: "رمز", ok: /[^A-Za-z0-9]/.test(password) },
  ];
}

/** Animated geometric 3D-feel Neon Vault Core inside the sliding curtain */
function VaultCore({ mode, pulsing }: { mode: Mode; pulsing: boolean }) {
  const uid = useId();
  const isRegister = mode === "register";
  return (
    <div className={cn("relative mx-auto grid h-40 w-40 place-items-center transition-transform duration-700", pulsing && "scale-110")}>
      {/* Ambient radial halo */}
      <div
        className="animate-pulse-glow absolute inset-2 rounded-full blur-2xl transition-colors duration-700"
        style={{
          background: isRegister
            ? "radial-gradient(circle, rgba(255,45,149,0.55), rgba(168,85,247,0.25), transparent 70%)"
            : "radial-gradient(circle, rgba(0,240,255,0.55), rgba(168,85,247,0.25), transparent 70%)",
        }}
      />
      {/* Rotating geometric layers */}
      <svg viewBox="0 0 200 200" className="relative h-full w-full overflow-visible" aria-hidden="true">
        <defs>
          <linearGradient id={`${uid}-a`} x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#00f0ff" />
            <stop offset="0.5" stopColor="#a855f7" />
            <stop offset="1" stopColor="#ff2d95" />
          </linearGradient>
          <linearGradient id={`${uid}-b`} x1="1" y1="0" x2="0" y2="1">
            <stop stopColor="#ff2d95" />
            <stop offset="0.5" stopColor="#a855f7" />
            <stop offset="1" stopColor="#00f0ff" />
          </linearGradient>
        </defs>
        <g
          style={{
            transformOrigin: "100px 100px",
            animation: `spin-cw ${pulsing ? "2.4s" : "18s"} linear infinite`,
          }}
        >
          <circle cx="100" cy="100" r="88" fill="none" stroke={`url(#${uid}-a)`} strokeWidth="1.2" strokeDasharray="10 10" opacity="0.65" />
          <circle cx="100" cy="12" r="4.5" fill={isRegister ? "#ff2d95" : "#00f0ff"} />
          <circle cx="100" cy="188" r="3.5" fill="#a855f7" />
        </g>
        <g
          style={{
            transformOrigin: "100px 100px",
            animation: `spin-ccw ${pulsing ? "1.8s" : "13s"} linear infinite`,
          }}
        >
          <polygon
            points="100,26 164,63 164,137 100,174 36,137 36,63"
            fill="rgba(255,255,255,0.02)"
            stroke={`url(#${uid}-b)`}
            strokeWidth="1.5"
            opacity="0.85"
          />
          <circle cx="164" cy="63" r="3.5" fill="#00f0ff" />
          <circle cx="36" cy="137" r="3.5" fill="#ff2d95" />
        </g>
        <g
          style={{
            transformOrigin: "100px 100px",
            animation: `spin-cw ${pulsing ? "1.4s" : "24s"} linear infinite`,
          }}
        >
          <polygon
            points="100,48 145,74 145,126 100,152 55,126 55,74"
            fill="none"
            stroke={`url(#${uid}-a)`}
            strokeWidth="1"
            strokeDasharray="4 6"
            opacity="0.6"
          />
        </g>
      </svg>
      {/* Inner glowing hexagonal emblem */}
      <div
        className="hex-badge absolute grid h-16 w-16 place-items-center transition-all duration-700"
        style={{
          background: isRegister
            ? "linear-gradient(135deg, #ff2d95, #a855f7, #3b82f6)"
            : "linear-gradient(135deg, #00f0ff, #3b82f6, #a855f7)",
          boxShadow: isRegister
            ? "0 0 36px rgba(255,45,149,0.65)"
            : "0 0 36px rgba(0,240,255,0.65)",
        }}
      >
        <div className="hex-badge grid h-[58px] w-[58px] place-items-center bg-[#090814] text-white">
          {isRegister ? <UserPlus size={24} className="text-[#ff2d95]" /> : <ShieldCheck size={24} className="text-[#00f0ff]" />}
        </div>
      </div>
    </div>
  );
}

export default function AuthView({
  theme,
  onToggleTheme,
  soundEnabled,
  onToggleSound,
  onLogin,
  onRegister,
  notice,
}: AuthViewProps) {
  const [mode, setMode] = useState<Mode>("login");
  const [transitionKey, setTransitionKey] = useState(0);
  const [laserDir, setLaserDir] = useState<"sweep-right" | "sweep-left" | "">("");
  const [pulsing, setPulsing] = useState(false);
  const [sparks, setSparks] = useState<Spark[]>([]);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const stageRef = useRef<HTMLDivElement>(null);
  const fxTimer = useRef<number | null>(null);

  // Login form
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [loginError, setLoginError] = useState("");
  const [loginShake, setLoginShake] = useState(false);
  const [loginLoading, setLoginLoading] = useState(false);

  // Register form
  const [username, setUsername] = useState("");
  const [registerEmail, setRegisterEmail] = useState("");
  const [registerPassword, setRegisterPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showRegisterPassword, setShowRegisterPassword] = useState(false);
  const [accepted, setAccepted] = useState(true);
  const [registerError, setRegisterError] = useState("");
  const [registerShake, setRegisterShake] = useState(false);
  const [registerLoading, setRegisterLoading] = useState(false);

  // Extras
  const [capsLock, setCapsLock] = useState(false);
  const [cooldown, setCooldown] = useState(0);
  const [attempts, setAttempts] = useState(0);
  const [supportOpen, setSupportOpen] = useState(false);
  const [legalOpen, setLegalOpen] = useState<"terms" | "privacy" | null>(null);
  const [diagnosticsOpen, setDiagnosticsOpen] = useState(false);
  const reportedNetworkIssue = useRef(false);

  useEffect(() => {
    if (cooldown <= 0) return undefined;
    const interval = window.setInterval(() => setCooldown((c) => Math.max(0, c - 1)), 1000);
    return () => window.clearInterval(interval);
  }, [cooldown]);

  useEffect(() => {
    return () => {
      if (fxTimer.current) window.clearTimeout(fxTimer.current);
    };
  }, []);

  const triggerShake = (which: Mode) => {
    if (which === "login") {
      setLoginShake(false);
      window.setTimeout(() => setLoginShake(true), 10);
    } else {
      setRegisterShake(false);
      window.setTimeout(() => setRegisterShake(true), 10);
    }
  };

  const switchMode = (next: Mode) => {
    if (next === mode) return;
    playSfx("switch", soundEnabled);
    setMode(next);
    setLoginError("");
    setRegisterError("");
    setTransitionKey((k) => k + 1);
    setLaserDir(next === "register" ? "sweep-right" : "sweep-left");
    setPulsing(true);

    const colors = ["#00f0ff", "#a855f7", "#ff2d95", "#3b82f6", "#ffffff"];
    const burst: Spark[] = Array.from({ length: 16 }, (_, i) => {
      const angle = (Math.PI * 2 * i) / 16 + (Math.random() - 0.5) * 0.35;
      const dist = 120 + Math.random() * 220;
      return {
        id: Date.now() + i,
        dx: Math.cos(angle) * dist,
        dy: Math.sin(angle) * dist,
        color: colors[i % colors.length],
        size: 3 + Math.random() * 3.5,
        delay: Math.random() * 90,
      };
    });
    setSparks(burst);

    if (fxTimer.current) window.clearTimeout(fxTimer.current);
    fxTimer.current = window.setTimeout(() => {
      setLaserDir("");
      setPulsing(false);
      setSparks([]);
    }, 900);
  };

  const handleStageMove = (event: ReactMouseEvent<HTMLDivElement>) => {
    if (window.innerWidth < 900) return;
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -ny * 3.2, ry: nx * 3.8 });
  };

  const handleKeyState = (event: ReactKeyboardEvent<HTMLInputElement>) => {
    setCapsLock(event.getModifierState("CapsLock"));
  };

  const handleLogin = async (event: FormEvent) => {
    event.preventDefault();
    setLoginError("");
    if (cooldown > 0) return;
    if (!isValidEmail(loginEmail)) {
      setLoginError("أدخل بريداً إلكترونياً صالحاً للمتابعة.");
      triggerShake("login");
      playSfx("error", soundEnabled);
      return;
    }
    if (!loginPassword) {
      setLoginError("أدخل كلمة المرور للمتابعة.");
      triggerShake("login");
      playSfx("error", soundEnabled);
      return;
    }
    setLoginLoading(true);
    try {
      await onLogin(loginEmail.trim(), loginPassword);
      setLoginPassword("");
      setAttempts(0);
      playSfx("success", soundEnabled);
    } catch (error) {
      const message = error instanceof Error ? error.message : "تعذّر تسجيل الدخول. حاول مرة أخرى.";
      setLoginError(message);
      triggerShake("login");
      playSfx("error", soundEnabled);
      if (/الاتصال|الشبكة|تأخر|الإنترنت/.test(message) && !reportedNetworkIssue.current) {
        reportedNetworkIssue.current = true;
        setDiagnosticsOpen(true);
      }
      const nextAttempts = attempts + 1;
      setAttempts(nextAttempts);
      if (nextAttempts >= 5) {
        setCooldown(30);
        setAttempts(0);
        setLoginError("تم إيقاف المحاولات مؤقتاً لحماية حسابك. انتظر 30 ثانية.");
      }
    } finally {
      setLoginLoading(false);
    }
  };

  const handleRegister = async (event: FormEvent) => {
    event.preventDefault();
    setRegisterError("");
    if (!username.trim() || username.trim().length < 3) {
      setRegisterError("اسم الحساب يجب أن يتكوّن من 3 أحرف على الأقل.");
      triggerShake("register");
      playSfx("error", soundEnabled);
      return;
    }
    if (!isValidEmail(registerEmail)) {
      setRegisterError("أدخل بريداً إلكترونياً صالحاً.");
      triggerShake("register");
      playSfx("error", soundEnabled);
      return;
    }
    if (registerPassword.length < 8) {
      setRegisterError("كلمة المرور يجب أن تكون 8 أحرف على الأقل.");
      triggerShake("register");
      playSfx("error", soundEnabled);
      return;
    }
    if (registerPassword !== confirmPassword) {
      setRegisterError("كلمتا المرور غير متطابقتين.");
      triggerShake("register");
      playSfx("error", soundEnabled);
      return;
    }
    if (!accepted) {
      setRegisterError("يجب الموافقة على شروط الاستخدام وسياسة الخصوصية.");
      triggerShake("register");
      playSfx("error", soundEnabled);
      return;
    }
    setRegisterLoading(true);
    try {
      await onRegister({ username: username.trim(), email: registerEmail.trim(), password: registerPassword });
      setRegisterPassword("");
      setConfirmPassword("");
      playSfx("success", soundEnabled);
    } catch (error) {
      setRegisterError(error instanceof Error ? error.message : "تعذّر إنشاء الحساب. حاول مرة أخرى.");
      triggerShake("register");
      playSfx("error", soundEnabled);
    } finally {
      setRegisterLoading(false);
    }
  };

;

  const pwChecks = passwordChecks(registerPassword);
  const pwScore = pwChecks.filter((c) => c.ok).length;
  const pwLabel = !registerPassword ? "" : ["ضعيفة", "ضعيفة", "مقبولة", "جيدة", "قوية جداً"][pwScore];
  const pwColor = pwScore <= 1 ? "var(--danger)" : pwScore === 2 ? "var(--amber)" : pwScore === 3 ? "var(--cyan)" : "var(--green)";

  const noticeTone = {
    success: "border-[rgba(34,230,160,.28)] bg-[rgba(34,230,160,.08)] text-[var(--green)]",
    info: "border-[rgba(0,240,255,.28)] bg-[rgba(0,240,255,.08)] text-[var(--cyan)]",
    warning: "border-[rgba(255,191,92,.3)] bg-[rgba(255,191,92,.09)] text-[var(--amber)]",
    error: "border-[rgba(255,77,109,.3)] bg-[rgba(255,77,109,.09)] text-[var(--danger)]",
  };

  return (
    <div className="relative flex min-h-dvh flex-col overflow-x-hidden">
      <CosmicBackdrop variant="auth" polarity={mode === "register" ? "pink" : "cyan"} theme={theme} />

      {/* Minimal floating top bar */}
      <header className="relative z-20 mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
        <Brand />
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setDiagnosticsOpen(true)}
            className="hidden h-9 items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] px-3.5 text-xs font-medium text-[var(--muted)] backdrop-blur-xl transition-all hover:border-[rgba(0,240,255,.35)] hover:text-[var(--text)] sm:inline-flex"
          >
            <span className="status-dot online pulse" />
            فحص الاتصال
          </button>
          <button
            type="button"
            onClick={onToggleSound}
            className="btn-icon"
            aria-label={soundEnabled ? "كتم المؤثرات الصوتية" : "تفعيل المؤثرات الصوتية"}
            title={soundEnabled ? "كتم المؤثرات الصوتية" : "تفعيل المؤثرات الصوتية"}
          >
            {soundEnabled ? <Volume2 size={16} className="text-[var(--cyan)]" /> : <VolumeX size={16} />}
          </button>
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
        </div>
      </header>

      {/* Main centered Quantum Vault Stage */}
      <main className="relative z-10 flex flex-1 flex-col items-center justify-center px-4 py-6 sm:px-6 sm:py-10">
        {/* Compact centered headline above the vault */}
        <div className="mb-6 text-center sm:mb-7">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[rgba(0,240,255,0.24)] bg-[rgba(0,240,255,0.06)] px-3.5 py-1 text-xs font-semibold text-[var(--cyan)] backdrop-blur-md">
            <Sparkles size={13} />
            <span>البوابة السحابية الآمنة</span>
          </div>
          <h1 className="font-display text-[clamp(1.7rem,3.6vw,2.65rem)] font-black leading-tight tracking-tight">
            {mode === "login" ? (
              <>
                ادخل إلى <span className="gradient-text">مساحتك المحمية</span>
              </>
            ) : (
              <>
                ابدأ رحلتك في{" "}
                <span className="gradient-text whitespace-nowrap" dir="ltr">
                  Neon Cloud
                </span>
              </>
            )}
          </h1>
        </div>

        {/* Dual-Chamber Prism Card */}
        <div
          style={{ perspective: "1800px" }}
          className="w-full max-w-[980px]"
          onMouseMove={handleStageMove}
          onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
        >
          <div
            ref={stageRef}
            className="vault-stage"
            data-mode={mode}
            style={{
              transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
            }}
          >
            {/* Mobile liquid-neon segmented switch */}
            <div className="relative z-10 border-b border-[var(--line)] p-3 min-[861px]:hidden">
              <div className="relative grid grid-cols-2 rounded-2xl border border-[var(--line)] bg-black/25 p-1">
                <span
                  className="pointer-events-none absolute top-1 bottom-1 w-[calc(50%-4px)] rounded-xl transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)]"
                  style={{
                    right: 4,
                    transform: mode === "register" ? "translateX(-100%)" : "translateX(0%)",
                    background:
                      mode === "register"
                        ? "linear-gradient(115deg, #ff2d95, #a855f7)"
                        : "linear-gradient(115deg, #00f0ff, #3b82f6, #a855f7)",
                    boxShadow:
                      mode === "register"
                        ? "0 6px 22px rgba(255,45,149,0.4)"
                        : "0 6px 22px rgba(0,240,255,0.35)",
                  }}
                />
                <button
                  type="button"
                  onClick={() => switchMode("login")}
                  className={cn(
                    "relative z-10 h-10 rounded-xl text-xs font-bold transition-colors",
                    mode === "login" ? "text-[#05040a]" : "text-[var(--muted)]"
                  )}
                >
                  تسجيل الدخول
                </button>
                <button
                  type="button"
                  onClick={() => switchMode("register")}
                  className={cn(
                    "relative z-10 h-10 rounded-xl text-xs font-bold transition-colors",
                    mode === "register" ? "text-white" : "text-[var(--muted)]"
                  )}
                >
                  إنشاء حساب
                </button>
              </div>
            </div>

            {/* Transition FX: laser seam + shockwave + sparks */}
            {laserDir && <div key={`laser-${transitionKey}`} className={cn("vault-laser", laserDir)} />}
            {pulsing && <div key={`wave-${transitionKey}`} className="vault-shockwave fire" />}
            {sparks.map((spark) => (
              <span
                key={spark.id}
                className="vault-spark"
                style={
                  {
                    "--dx": `${spark.dx}px`,
                    "--dy": `${spark.dy}px`,
                    width: spark.size,
                    height: spark.size,
                    background: spark.color,
                    boxShadow: `0 0 10px ${spark.color}`,
                    animationDelay: `${spark.delay}ms`,
                  } as CSSProperties
                }
              />
            ))}

            <div className="vault-grid">
              {/* RIGHT PANE (RTL col 1): LOGIN */}
              <section className="vault-pane vault-pane-login" aria-hidden={mode !== "login"}>
                <div className="stagger-field flex items-start justify-between gap-3">
                  <div>
                    <span className="chip chip-cyan mb-2.5">
                      <LockKeyhole size={12} /> تسجيل الدخول
                    </span>
                    <h2 className="font-display text-2xl font-black tracking-tight">مرحباً بعودتك</h2>
                    <p className="mt-1 text-xs leading-6 text-[var(--muted)]">
                      أدخل بيانات حسابك للوصول الفوري إلى بوابة التحكم.
                    </p>
                  </div>
                  <span className="hex-badge grid h-11 w-11 shrink-0 place-items-center bg-gradient-to-br from-[rgba(0,240,255,0.2)] to-[rgba(168,85,247,0.2)] text-[var(--cyan)]">
                    <KeyRound size={18} />
                  </span>
                </div>

                {notice && (
                  <div className={cn("stagger-field mt-4 flex items-start gap-2.5 rounded-2xl border px-3.5 py-2.5 text-xs leading-6", noticeTone[notice.kind])}>
                    {notice.kind === "success" ? <CheckCircle2 size={15} className="mt-0.5 shrink-0" /> : <AlertCircle size={15} className="mt-0.5 shrink-0" />}
                    <div>
                      <div className="font-bold">{notice.title}</div>
                      <div className="opacity-90">{notice.message}</div>
                    </div>
                  </div>
                )}

                <form onSubmit={handleLogin} className={cn("mt-5 space-y-4", loginShake && "animate-shake")} noValidate>
                  <div className="stagger-field">
                    <label className="field-label" htmlFor="login-email">
                      البريد الإلكتروني
                    </label>
                    <div className={cn("field", loginError && "invalid")}>
                      <span className="field-icon">
                        <AtSign size={16} />
                      </span>
                      <input
                        id="login-email"
                        type="email"
                        dir="ltr"
                        value={loginEmail}
                        onChange={(e) => {
                          setLoginEmail(e.target.value);
                          setLoginError("");
                        }}
                        placeholder="name@example.com"
                        autoComplete="email"
                        maxLength={160}
                        className="text-left"
                        tabIndex={mode === "login" ? 0 : -1}
                      />
                    </div>
                  </div>

                  <div className="stagger-field">
                    <div className="field-label">
                      <label htmlFor="login-password">كلمة المرور</label>
                      <button
                        type="button"
                        onClick={() => setSupportOpen(true)}
                        className="text-xs font-semibold text-[var(--cyan)] transition-opacity hover:opacity-80"
                        tabIndex={mode === "login" ? 0 : -1}
                      >
                        نسيت كلمة المرور؟ تواصل مع الدعم
                      </button>
                    </div>
                    <div className={cn("field", loginError && "invalid")}>
                      <span className="field-icon">
                        <LockKeyhole size={16} />
                      </span>
                      <input
                        id="login-password"
                        type={showLoginPassword ? "text" : "password"}
                        value={loginPassword}
                        onChange={(e) => {
                          setLoginPassword(e.target.value);
                          setLoginError("");
                        }}
                        onKeyUp={handleKeyState}
                        onKeyDown={handleKeyState}
                        placeholder="••••••••"
                        autoComplete="current-password"
                        maxLength={128}
                        className="pl-11"
                        tabIndex={mode === "login" ? 0 : -1}
                      />
                      <button
                        type="button"
                        className="field-action"
                        onClick={() => setShowLoginPassword((v) => !v)}
                        aria-label={showLoginPassword ? "إخفاء كلمة المرور" : "إظهار كلمة المرور"}
                        tabIndex={mode === "login" ? 0 : -1}
                      >
                        {showLoginPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    </div>
                    {capsLock && mode === "login" && (
                      <div className="mt-1.5 flex items-center gap-1.5 text-[11px] text-[var(--amber)]">
                        <AlertCircle size={12} /> تنبيه: زر Caps Lock مفعّل.
                      </div>
                    )}
                  </div>

                  {loginError && (
                    <div className="rounded-xl border border-[rgba(255,77,109,0.28)] bg-[rgba(255,77,109,0.08)] px-3.5 py-2.5 text-xs leading-6 text-[var(--danger)]">
                      <div className="flex items-start gap-2">
                        <AlertCircle size={14} className="mt-1 shrink-0" />
                        <span>{loginError}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setDiagnosticsOpen(true)}
                        className="mt-1.5 inline-flex items-center gap-1.5 text-[11px] font-semibold text-[var(--cyan)] hover:underline"
                      >
                        <Activity size={12} /> اختبر اتصال الشبكة وخوادم Firebase
                      </button>
                    </div>
                  )}

                  <div className="stagger-field pt-1">
                    <button
                      type="submit"
                      disabled={loginLoading || cooldown > 0}
                      className="btn btn-primary btn-lg w-full"
                      tabIndex={mode === "login" ? 0 : -1}
                    >
                      {loginLoading ? <Spinner size={17} /> : <Zap size={17} />}
                      <span>
                        {loginLoading
                          ? "جارٍ التحقق الآمن..."
                          : cooldown > 0
                            ? `انتظر ${cooldown} ثانية`
                            : "دخول آمن إلى حسابي"}
                      </span>
                      {!loginLoading && cooldown === 0 && <ArrowLeft size={16} />}
                    </button>
                  </div>
                </form>

                <div className="stagger-field mt-5 flex items-center gap-2.5 rounded-2xl border border-[rgba(34,230,160,0.18)] bg-[rgba(34,230,160,0.05)] px-3.5 py-2.5 text-xs text-[var(--muted)]">
                  <TimerReset size={15} className="shrink-0 text-[var(--green)]" />
                  <span>جلسة محمية: تسجيل خروج تلقائي بعد 5 دقائق دون تفاعل.</span>
                </div>

                <div className="stagger-field mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--line)] pt-4 text-xs text-[var(--faint)]">
                  <button
                    type="button"
                    onClick={() => setDiagnosticsOpen(true)}
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--cyan)]"
                    tabIndex={mode === "login" ? 0 : -1}
                  >
                    <Activity size={13} /> تشخيص الاتصال
                  </button>
                  <div className="flex items-center gap-1.5 min-[861px]:hidden">
                    <span>جديد هنا؟</span>
                    <button type="button" onClick={() => switchMode("register")} className="font-bold text-[var(--pink)] hover:underline">
                      أنشئ حساباً
                    </button>
                  </div>
                  <div className="hidden items-center gap-3 min-[861px]:flex">
                    <button type="button" onClick={() => setLegalOpen("privacy")} className="hover:text-[var(--text)]">
                      الخصوصية
                    </button>
                    <button type="button" onClick={() => setLegalOpen("terms")} className="hover:text-[var(--text)]">
                      الشروط
                    </button>
                  </div>
                </div>
              </section>

              {/* LEFT PANE (RTL col 2): REGISTER */}
              <section className="vault-pane vault-pane-register" aria-hidden={mode !== "register"}>
                <div className="stagger-field flex items-start justify-between gap-3">
                  <div>
                    <span className="chip chip-pink mb-2.5">
                      <UserPlus size={12} /> حساب جديد
                    </span>
                    <h2 className="font-display text-2xl font-black tracking-tight">أنشئ هويتك</h2>
                    <p className="mt-1 text-xs leading-6 text-[var(--muted)]">
                      خطوة واحدة تفصلك عن بوابة Neon Cloud الآمنة.
                    </p>
                  </div>
                  <span className="hex-badge grid h-11 w-11 shrink-0 place-items-center bg-gradient-to-br from-[rgba(255,45,149,0.22)] to-[rgba(168,85,247,0.22)] text-[var(--pink)]">
                    <Sparkles size={18} />
                  </span>
                </div>

                <form onSubmit={handleRegister} className={cn("mt-4 space-y-3", registerShake && "animate-shake")} noValidate>
                  <div className="stagger-field">
                    <label className="field-label" htmlFor="signup-name">
                      اسم الحساب
                    </label>
                    <div className={cn("field field-pink h-11", registerError && !username && "invalid")}>
                      <span className="field-icon">
                        <UserRound size={15} />
                      </span>
                      <input
                        id="signup-name"
                        type="text"
                        value={username}
                        onChange={(e) => {
                          setUsername(e.target.value);
                          setRegisterError("");
                        }}
                        placeholder="اسمك الكامل"
                        autoComplete="name"
                        maxLength={48}
                        tabIndex={mode === "register" ? 0 : -1}
                      />
                    </div>
                  </div>

                  <div className="stagger-field">
                    <label className="field-label" htmlFor="signup-email">
                      البريد الإلكتروني
                    </label>
                    <div className={cn("field field-pink h-11", registerError && !registerEmail && "invalid")}>
                      <span className="field-icon">
                        <Mail size={15} />
                      </span>
                      <input
                        id="signup-email"
                        type="email"
                        dir="ltr"
                        value={registerEmail}
                        onChange={(e) => {
                          setRegisterEmail(e.target.value);
                          setRegisterError("");
                        }}
                        placeholder="name@example.com"
                        autoComplete="email"
                        maxLength={160}
                        className="text-left"
                        tabIndex={mode === "register" ? 0 : -1}
                      />
                    </div>
                  </div>

                  <div className="stagger-field">
                    <div className="field-label">
                      <label htmlFor="signup-password">كلمة المرور</label>
                      {pwLabel && (
                        <span className="text-[11px] font-bold" style={{ color: pwColor }}>
                          {pwLabel}
                        </span>
                      )}
                    </div>
                    <div className="field field-pink h-11">
                      <span className="field-icon">
                        <LockKeyhole size={15} />
                      </span>
                      <input
                        id="signup-password"
                        type={showRegisterPassword ? "text" : "password"}
                        value={registerPassword}
                        onChange={(e) => {
                          setRegisterPassword(e.target.value);
                          setRegisterError("");
                        }}
                        onKeyUp={handleKeyState}
                        onKeyDown={handleKeyState}
                        placeholder="8 أحرف على الأقل"
                        autoComplete="new-password"
                        maxLength={128}
                        className="pl-11"
                        tabIndex={mode === "register" ? 0 : -1}
                      />
                      <button
                        type="button"
                        className="field-action"
                        onClick={() => setShowRegisterPassword((v) => !v)}
                        aria-label={showRegisterPassword ? "إخفاء كلمة المرور" : "إظهار كلمة المرور"}
                        tabIndex={mode === "register" ? 0 : -1}
                      >
                        {showRegisterPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                      </button>
                    </div>
                    <div className="mt-2 grid grid-cols-4 gap-1.5">
                      {[1, 2, 3, 4].map((lvl) => {
                        const lit = Boolean(registerPassword) && pwScore >= lvl;
                        return (
                          <span
                            key={lvl}
                            className="block h-1.5 rounded-full transition-all duration-300"
                            style={{
                              backgroundColor: lit ? pwColor : "var(--track-bg)",
                              boxShadow: lit ? `0 0 8px ${pwColor}` : "none",
                            }}
                          />
                        );
                      })}
                    </div>
                    {registerPassword && (
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {pwChecks.map((item) => (
                          <span
                            key={item.label}
                            className={cn(
                              "inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[10px] font-medium transition-colors",
                              item.ok
                                ? "border-[rgba(34,230,160,.28)] bg-[rgba(34,230,160,.08)] text-[var(--green)]"
                                : "border-[var(--line)] text-[var(--faint)]"
                            )}
                          >
                            {item.ok && <Check size={9} strokeWidth={3} />}
                            {item.label}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="stagger-field">
                    <label className="field-label" htmlFor="signup-confirm">
                      تأكيد كلمة المرور
                    </label>
                    <div className="field field-pink h-11">
                      <span className="field-icon">
                        <KeyRound size={15} />
                      </span>
                      <input
                        id="signup-confirm"
                        type={showRegisterPassword ? "text" : "password"}
                        value={confirmPassword}
                        onChange={(e) => {
                          setConfirmPassword(e.target.value);
                          setRegisterError("");
                        }}
                        placeholder="أعد كتابة كلمة المرور"
                        autoComplete="new-password"
                        maxLength={128}
                        className="pl-10"
                        tabIndex={mode === "register" ? 0 : -1}
                      />
                      {confirmPassword && confirmPassword === registerPassword && (
                        <span className="absolute left-3 text-[var(--green)]">
                          <CheckCircle2 size={16} />
                        </span>
                      )}
                    </div>
                  </div>

                  <label className="stagger-field flex cursor-pointer items-start gap-2 pt-0.5 text-xs leading-5 text-[var(--muted)]">
                    <input
                      type="checkbox"
                      checked={accepted}
                      onChange={(e) => setAccepted(e.target.checked)}
                      className="mt-1 h-4 w-4 shrink-0 accent-[#ff2d95]"
                      tabIndex={mode === "register" ? 0 : -1}
                    />
                    <span>
                      أوافق على{" "}
                      <button type="button" onClick={() => setLegalOpen("terms")} className="font-semibold text-[var(--pink)] hover:underline">
                        شروط الاستخدام
                      </button>{" "}
                      و{" "}
                      <button type="button" onClick={() => setLegalOpen("privacy")} className="font-semibold text-[var(--pink)] hover:underline">
                        سياسة الخصوصية
                      </button>
                      .
                    </span>
                  </label>

                  {registerError && (
                    <div className="flex items-start gap-2 rounded-xl border border-[rgba(255,77,109,0.28)] bg-[rgba(255,77,109,0.08)] px-3 py-2 text-xs leading-5 text-[var(--danger)]">
                      <AlertCircle size={14} className="mt-0.5 shrink-0" />
                      <span>{registerError}</span>
                    </div>
                  )}

                  <div className="stagger-field pt-1">
                    <button
                      type="submit"
                      disabled={registerLoading}
                      className="btn btn-pink btn-lg w-full"
                      tabIndex={mode === "register" ? 0 : -1}
                    >
                      {registerLoading ? <Spinner size={17} /> : <Sparkles size={17} />}
                      <span>{registerLoading ? "جارٍ إنشاء الحساب..." : "إنشاء حسابي الآن"}</span>
                    </button>
                  </div>
                </form>

                <div className="stagger-field mt-4 flex items-center justify-between border-t border-[var(--line)] pt-3 text-xs text-[var(--faint)]">
                  <span className="inline-flex items-center gap-1.5">
                    <Fingerprint size={13} className="text-[var(--green)]" /> ربط تلقائي ببصمة الجهاز
                  </span>
                  <div className="flex items-center gap-1.5 min-[861px]:hidden">
                    <span>لديك حساب؟</span>
                    <button type="button" onClick={() => switchMode("login")} className="font-bold text-[var(--cyan)] hover:underline">
                      سجّل الدخول
                    </button>
                  </div>
                </div>
              </section>

              {/* SLIDING HOLOGRAPHIC CURTAIN (Desktop) */}
              <div className="vault-curtain">
                <div className="banner-mesh opacity-70" />
                <div className="curtain-track">
                  {/* Slide 1 (visible when mode === "login", sits on left side) */}
                  <div className="curtain-slide">
                    <VaultCore mode="login" pulsing={pulsing} />
                    <h3 className="font-display mt-5 text-2xl font-black text-white">
                      ليس لديك حساب بعد؟
                    </h3>
                    <p className="mt-2.5 max-w-[300px] text-xs leading-7 text-white/70">
                      أنشئ حسابك خلال ثوانٍ، وفعّل مفتاحك للوصول إلى جميع مستويات المنصة بجلسة مشفّرة بالكامل.
                    </p>
                    <div className="mt-5 grid w-full max-w-[290px] grid-cols-3 gap-2">
                      {[
                        { icon: ShieldCheck, label: "تشفير كامل", color: "#00f0ff" },
                        { icon: Fingerprint, label: "بصمة جهاز", color: "#a855f7" },
                        { icon: TimerReset, label: "قفل 5 د", color: "#ff2d95" },
                      ].map((item) => (
                        <div key={item.label} className="rounded-xl border border-white/10 bg-white/[0.04] px-2 py-2.5 backdrop-blur-md">
                          <item.icon size={15} className="mx-auto" style={{ color: item.color }} />
                          <div className="mt-1.5 text-[10px] font-semibold text-white/80">{item.label}</div>
                        </div>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => switchMode("register")}
                      className="group mt-7 inline-flex h-11 items-center gap-2 rounded-full border border-[#00f0ff]/50 bg-white/[0.06] px-7 text-xs font-bold text-white backdrop-blur-md transition-all hover:border-[#ff2d95] hover:bg-gradient-to-l hover:from-[#ff2d95] hover:to-[#a855f7] hover:shadow-[0_0_28px_rgba(255,45,149,0.5)]"
                    >
                      <UserPlus size={15} />
                      <span>إنشاء حساب جديد</span>
                      <ArrowLeft size={14} className="transition-transform group-hover:-translate-x-1" />
                    </button>
                  </div>

                  {/* Slide 2 (visible when mode === "register", sits on right side) */}
                  <div className="curtain-slide">
                    <VaultCore mode="register" pulsing={pulsing} />
                    <h3 className="font-display mt-5 text-2xl font-black text-white">
                      لديك حساب بالفعل؟
                    </h3>
                    <p className="mt-2.5 max-w-[300px] text-xs leading-7 text-white/70">
                      عُد إلى مساحتك الخاصة فوراً. جميع مفاتيحك وصلاحياتك ومستوياتك محفوظة ومحمية.
                    </p>
                    <div className="mt-5 grid w-full max-w-[290px] grid-cols-3 gap-2">
                      {[
                        { icon: Zap, label: "دخول فوري", color: "#ff2d95" },
                        { icon: LockKeyhole, label: "جلسة تبويب", color: "#a855f7" },
                        { icon: ShieldCheck, label: "Firebase", color: "#00f0ff" },
                      ].map((item) => (
                        <div key={item.label} className="rounded-xl border border-white/10 bg-white/[0.04] px-2 py-2.5 backdrop-blur-md">
                          <item.icon size={15} className="mx-auto" style={{ color: item.color }} />
                          <div className="mt-1.5 text-[10px] font-semibold text-white/80">{item.label}</div>
                        </div>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => switchMode("login")}
                      className="group mt-7 inline-flex h-11 items-center gap-2 rounded-full border border-[#ff2d95]/55 bg-white/[0.06] px-7 text-xs font-bold text-white backdrop-blur-md transition-all hover:border-[#00f0ff] hover:bg-gradient-to-l hover:from-[#00f0ff] hover:to-[#3b82f6] hover:text-[#05040a] hover:shadow-[0_0_28px_rgba(0,240,255,0.5)]"
                    >
                      <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                      <span>العودة لتسجيل الدخول</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Subtle bottom trust strip */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-[var(--faint)]">
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck size={13} className="text-[var(--cyan)]" /> مصادقة Firebase الآمنة
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Fingerprint size={13} className="text-[var(--purple)]" /> تحقق من بصمة الجهاز
          </span>
          <span className="inline-flex items-center gap-1.5">
            <TimerReset size={13} className="text-[var(--pink)]" /> خروج تلقائي بعد 5 دقائق
          </span>
        </div>
      </main>

      <footer className="relative z-10 mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-2 px-5 py-4 text-xs text-[var(--faint)] sm:px-8">
        <span>© 2026 Neon Cloud — جميع الحقوق محفوظة.</span>
        <div className="flex items-center gap-4">
          <button type="button" onClick={() => setLegalOpen("privacy")} className="hover:text-[var(--text)]">
            سياسة الخصوصية
          </button>
          <button type="button" onClick={() => setLegalOpen("terms")} className="hover:text-[var(--text)]">
            شروط الاستخدام
          </button>
        </div>
      </footer>

      {/* Password Reset Modal */}
      <Modal
        open={supportOpen}
        onClose={() => setSupportOpen(false)}
        title="استعادة الحساب والدعم الفني"
        description="لا نرسل روابط عبر البريد. تواصل مباشرة مع فريق الدعم وسنساعدك في استعادة حسابك."
        icon={LifeBuoy}
        tone="info"
        footer={
          <button type="button" className="btn btn-secondary btn-sm" onClick={() => setSupportOpen(false)}>
            إغلاق
          </button>
        }
      >
        <div className="space-y-3">
          <a href={whatsappUrl()} target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-2xl border border-[rgba(34,230,160,.28)] bg-[rgba(34,230,160,.07)] p-3.5 transition-colors hover:bg-[rgba(34,230,160,.12)]">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-[rgba(34,230,160,.16)] text-[var(--green)]"><MessageCircle size={19} /></span>
            <div className="min-w-0 flex-1">
              <div className="text-xs font-bold">الدعم عبر واتساب</div>
              <div className="mt-0.5 text-[11px] text-[var(--muted)]">رد سريع على استعادة الحساب وتفعيل المفاتيح</div>
            </div>
            <ArrowLeft size={15} className="text-[var(--green)]" />
          </a>
          <a href={telegramUrl()} target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-2xl border border-[rgba(0,240,255,.28)] bg-[rgba(0,240,255,.07)] p-3.5 transition-colors hover:bg-[rgba(0,240,255,.12)]">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-[rgba(0,240,255,.16)] text-[var(--cyan)]"><Send size={18} /></span>
            <div className="min-w-0 flex-1">
              <div className="text-xs font-bold" dir="ltr">Telegram · @{SUPPORT_TELEGRAM}</div>
              <div className="mt-0.5 text-[11px] text-[var(--muted)]">تواصل مباشر مع فريق الدعم الفني</div>
            </div>
            <ArrowLeft size={15} className="text-[var(--cyan)]" />
          </a>
          <div className="rounded-xl border border-[rgba(255,191,92,.24)] bg-[rgba(255,191,92,.06)] px-3 py-2.5 text-[11px] leading-6 text-[var(--amber)]">
            أرسل بريد حسابك واسمك ورقم المفتاح (إن وجد) في الرسالة لتسريع المساعدة. فريقنا لا يطلب كلمة المرور أبداً.
          </div>
        </div>
      </Modal>

      <ConnectionCheck open={diagnosticsOpen} onClose={() => setDiagnosticsOpen(false)} />

      {/* Legal Modal */}
      <Modal
        open={Boolean(legalOpen)}
        onClose={() => setLegalOpen(null)}
        title={legalOpen === "terms" ? "شروط الاستخدام" : "سياسة الخصوصية"}
        description="ملخص واضح لطريقة تعاملنا مع حسابك وبياناتك."
        icon={ShieldCheck}
        tone="info"
      >
        <div className="space-y-3 text-xs leading-7 text-[var(--muted)]">
          {legalOpen === "terms" ? (
            <>
              <p>باستخدامك Neon Cloud، أنت توافق على استخدام البوابة لأغراض شخصية مشروعة وعدم مشاركة مفاتيح الوصول مع الآخرين.</p>
              <p>المفاتيح مرتبطة بعدد محدّد من الأجهزة ومدّة صلاحية واضحة. إساءة الاستخدام قد تؤدي إلى حظر الحساب والجهاز.</p>
              <p>جميع عمليات الدخول وتفعيل المفاتيح تُسجَّل لأغراض الأمان. خدمة الدعم متاحة عبر قناة الواتساب الرسمية.</p>
            </>
          ) : (
            <>
              <p>نحفظ فقط بيانات الحساب اللازمة لتشغيل الخدمة: الاسم، البريد الإلكتروني، معرّف الجهاز التقريبي، وسجلّ الجلسات.</p>
              <p>لا نطّلع على كلمة مرورك ولا نخزّنها؛ تتم إدارة المصادقة مباشرة عبر Firebase Authentication.</p>
              <p>تنتهي جلستك تلقائياً بعد 5 دقائق من عدم النشاط، وتُمسح عند إغلاق التبويب.</p>
            </>
          )}
        </div>
      </Modal>
    </div>
  );
}
