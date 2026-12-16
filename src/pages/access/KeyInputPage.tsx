import { useEffect, useState } from "react";
import {
  CheckCircle2,
  ClipboardPaste,
  Clock3,
  Fingerprint,
  Gauge,
  KeyRound,
  Laptop,
  Layers3,
  LockKeyhole,
  MessageCircle,
  MonitorPlay,
  ShieldCheck,
  Sparkles,
  TimerReset,
  TriangleAlert,
} from "lucide-react";
import { useWorkspace } from "@/core/WorkspaceProvider";
import { CopyButton, InlineAlert, PageHeading, ProgressRing, Spinner } from "@/components/shared/ui";
import {
  formatAllowedLevels,
  formatDate,
  formatDuration,
  formatRelative,
  formatShortDuration,
  getKeyStatus,
  progressPercent,
} from "@/utils/formatters";
import { QUREO_LOGIN_URL } from "@/utils/constants";
import { cn } from "@/utils/cn";
import { formatKeyInput as formatInput } from "@/utils/validators";

export default function KeyInputPage() {
  const { activeKey, profile, now, actions } = useWorkspace();
  const [value, setValue] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ tone: "success" | "danger" | "info"; text: string } | null>(null);
  const [attempts, setAttempts] = useState(0);
  const [cooldown, setCooldown] = useState(0);
  const [shake, setShake] = useState(false);

  useEffect(() => {
    if (cooldown <= 0) return undefined;
    const id = window.setInterval(() => setCooldown((c) => Math.max(0, c - 1)), 1000);
    return () => window.clearInterval(id);
  }, [cooldown]);

  const status = activeKey ? getKeyStatus(activeKey, now) : null;
  const remaining = activeKey?.expiry ? Math.max(0, activeKey.expiry - now) : 0;
  const progress = activeKey ? progressPercent(activeKey.expiry, activeKey.durationMs, now) : 0;
  const isActiveMember = Boolean(
    activeKey?.devicesUsed?.some((d) => d.email.toLowerCase() === profile.email.toLowerCase())
  );
  const rawLen = value.replace(/-/g, "").length;
  const segments = [0, 1, 2, 3].map((i) => value.replace(/-/g, "").slice(i * 5, i * 5 + 5));

  const pasteFromClipboard = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) {
        setValue(formatInput(text));
        setMessage(null);
      }
    } catch {
      actions.toast("info", "الصق الكود يدوياً داخل الحقل (Ctrl+V).");
    }
  };

  const submit = async () => {
    if (cooldown > 0 || loading) return;
    if (rawLen < 12) {
      setMessage({ tone: "danger", text: "أدخل كود مفتاح صحيح (20 حرفاً ورقماً)." });
      setShake(false);
      window.setTimeout(() => setShake(true), 10);
      return;
    }
    setLoading(true);
    setMessage(null);
    const ok = await actions.redeemKey(value);
    setLoading(false);
    if (ok) {
      setMessage({ tone: "success", text: "تم التحقق من المفتاح وفتح الوصول بنجاح! جارٍ تحويلك..." });
      setAttempts(0);
      setValue("");
    } else {
      setShake(false);
      window.setTimeout(() => setShake(true), 10);
      const next = attempts + 1;
      setAttempts(next);
      if (next >= 4) {
        setCooldown(30);
        setAttempts(0);
        setMessage({ tone: "danger", text: "محاولات خاطئة متكررة. انتظر 30 ثانية لحماية حسابك." });
      } else {
        setMessage({ tone: "danger", text: "تعذّر تفعيل المفتاح. تأكد من صحة الكود أو تواصل مع الدعم." });
      }
    }
  };

  return (
    <>
      <PageHeading
        eyebrow="بوابة التفعيل"
        title="تفعيل مفتاح الوصول"
        description="أدخل الكود المخصص لك لفتح الصفحات والمستويات فوراً."
        actions={
          <span className="chip chip-green h-9 rounded-xl px-3">
            <LockKeyhole size={13} /> تحقق ذرّي آمن
          </span>
        }
      />

      {status === "active" && activeKey && isActiveMember ? (
        <section className="holo-pass p-6 sm:p-8">
          <div className="relative z-[1] flex flex-wrap items-start justify-between gap-4 border-b border-[var(--line)] pb-5">
            <div className="flex items-center gap-3.5">
              <span className="hex-badge grid h-13 w-13 place-items-center bg-gradient-to-br from-[rgba(34,230,160,0.28)] to-[rgba(0,240,255,0.22)] text-[var(--green)]">
                <CheckCircle2 size={24} />
              </span>
              <div>
                <h2 className="font-display text-lg font-black">مفتاحك مفعّل ونشط</h2>
                <p className="mt-0.5 text-xs text-[var(--muted)]">مرتبط بحسابك وجهازك — جميع الصلاحيات جاهزة.</p>
              </div>
            </div>
            <span className="chip chip-green">
              <span className="status-dot online pulse" /> ساري المفعول
            </span>
          </div>

          <div className="relative z-[1] mt-6 grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-dashed border-[rgba(0,240,255,0.38)] bg-black/25 px-4 py-3.5">
                <div>
                  <div className="text-[11px] text-[var(--faint)]">كود المفتاح</div>
                  <div className="key-code mt-1 text-base font-bold text-[var(--cyan)] sm:text-lg">{activeKey.code}</div>
                </div>
                <CopyButton value={activeKey.code} onCopied={() => actions.toast("success", "تم نسخ كود المفتاح.")} />
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  { label: "المستويات", value: formatAllowedLevels(activeKey.allowedLevels), icon: Gauge },
                  { label: "الأجهزة", value: `${activeKey.devicesUsed?.length || 0} / ${activeKey.deviceLimit}`, icon: Laptop, ltr: true },
                  { label: "المدة الكلية", value: formatShortDuration(activeKey.durationMs), icon: TimerReset },
                  { label: "ينتهي في", value: formatDate(activeKey.expiry, true), icon: Clock3 },
                ].map((item) => (
                  <div key={item.label} className="inner-well p-3">
                    <div className="flex items-center gap-1 text-[11px] text-[var(--faint)]">
                      <item.icon size={11} /> {item.label}
                    </div>
                    <div className="tabular mt-1 truncate text-xs font-bold">
                      {"ltr" in item && item.ltr ? <bdi dir="ltr">{item.value}</bdi> : item.value}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  className="btn btn-primary h-11"
                  onClick={() => actions.navigate((activeKey.pages[0] as "page-solve") || "page-solve")}
                >
                  <MonitorPlay size={16} /> الحلول المدمجة
                </button>
                <a href={QUREO_LOGIN_URL} target="_blank" rel="noreferrer" className="btn btn-secondary h-11">
                  <MonitorPlay size={15} /> فتح منصة Qureo
                </a>
                <a href="https://wa.me/201148553564" target="_blank" rel="noreferrer" className="btn btn-secondary h-11">
                  <MessageCircle size={15} /> تجديد أو دعم
                </a>
              </div>
            </div>

            <div className="inner-well flex flex-col items-center gap-2.5 px-6 py-5">
              <ProgressRing value={progress} size={116} stroke={8} label={`${Math.round(progress)}%`} sublabel="متبقي" />
              <div className="key-code text-sm font-bold text-[var(--green)]">{formatDuration(remaining)}</div>
              <div className="text-[11px] text-[var(--faint)]">ينتهي {formatRelative(activeKey.expiry)}</div>
            </div>
          </div>
        </section>
      ) : (
        <div className="grid gap-5 lg:grid-cols-[1.1fr_.9fr]">
          <section className={cn("prism-card prism-border relative overflow-hidden p-6 sm:p-8", shake && "animate-shake")}>
            {loading && (
              <div className="animate-scan pointer-events-none absolute inset-x-0 z-20 h-[2px] bg-gradient-to-r from-transparent via-[var(--cyan)] to-transparent shadow-[0_0_20px_var(--cyan)]" />
            )}
            <div className="relative z-[1]">
              <div className="flex items-center gap-3.5">
                <span className="hex-badge grid h-13 w-13 place-items-center bg-gradient-to-br from-[rgba(0,240,255,0.24)] to-[rgba(168,85,247,0.24)] text-[var(--cyan)]">
                  <KeyRound size={22} />
                </span>
                <div>
                  <h2 className="font-display text-lg font-black">أدخل كود الوصول</h2>
                  <p className="mt-0.5 text-xs text-[var(--muted)]">المفتاح مكوّن من 20 حرفاً ورقماً (4 مجموعات).</p>
                </div>
              </div>

              {status === "expired" && (
                <div className="mt-4">
                  <InlineAlert tone="warning">انتهت صلاحية مفتاحك السابق. أدخل مفتاحاً جديداً للمتابعة أو تواصل مع الدعم للتجديد.</InlineAlert>
                </div>
              )}

              {/* 4-segment visual mirror */}
              <div className="mt-6 grid grid-cols-4 gap-2" dir="ltr" aria-hidden="true">
                {segments.map((seg, i) => (
                  <div
                    key={i}
                    className={cn(
                      "key-code flex h-11 items-center justify-center rounded-xl border text-xs font-bold tracking-[0.18em] transition-all sm:text-sm",
                      seg.length === 5
                        ? "border-[rgba(0,240,255,0.45)] bg-[rgba(0,240,255,0.08)] text-[var(--cyan)]"
                        : seg.length > 0
                          ? "border-[rgba(168,85,247,0.4)] bg-[rgba(168,85,247,0.08)] text-[var(--text)]"
                          : "border-[var(--line)] bg-[var(--input-bg)] text-[var(--faint)]"
                    )}
                  >
                    {seg.padEnd(5, "·")}
                  </div>
                ))}
              </div>

              <div className="mt-4">
                <div className="field-label">
                  <label htmlFor="access-key">الكود الكامل</label>
                  <button
                    type="button"
                    onClick={() => void pasteFromClipboard()}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--cyan)] hover:underline"
                  >
                    <ClipboardPaste size={12} /> لصق من الحافظة
                  </button>
                </div>
                <div className={cn("field h-14 rounded-2xl", message?.tone === "danger" && "invalid")}>
                  <span className="field-icon">
                    <LockKeyhole size={18} />
                  </span>
                  <input
                    id="access-key"
                    value={value}
                    onChange={(e) => {
                      setValue(formatInput(e.target.value));
                      setMessage(null);
                    }}
                    onKeyDown={(e) => e.key === "Enter" && void submit()}
                    placeholder="XXXXX-XXXXX-XXXXX-XXXXX"
                    className="key-code pl-4 pr-11 text-center text-base font-bold tracking-[0.14em]"
                    autoComplete="off"
                    spellCheck={false}
                    maxLength={24}
                    disabled={loading}
                  />
                </div>
                <div className="mt-2 flex items-center justify-between text-[11px] text-[var(--faint)]">
                  <span>يدعم المفاتيح الجديدة والقديمة تلقائياً.</span>
                  <span className="key-code">{rawLen} / 20</span>
                </div>
              </div>

              {message && (
                <div className="mt-4">
                  <InlineAlert tone={message.tone}>{message.text}</InlineAlert>
                </div>
              )}

              <button
                type="button"
                disabled={loading || cooldown > 0 || rawLen < 12}
                onClick={() => void submit()}
                className="btn btn-primary btn-lg mt-5 w-full"
              >
                {loading ? <Spinner size={17} /> : <Sparkles size={17} />}
                {loading ? "جارٍ فحص المفتاح..." : cooldown > 0 ? `انتظر ${cooldown} ثانية` : "تفعيل المفتاح والدخول"}
              </button>

              <div className="mt-4 flex items-center justify-center gap-2 text-xs text-[var(--faint)]">
                <Fingerprint size={14} className="text-[var(--green)]" />
                يُربط المفتاح بحسابك ويُمنع تجاوز حد الأجهزة تلقائياً.
              </div>
            </div>
          </section>

          <aside className="space-y-4">
            <section className="prism-card p-5">
              <h3 className="font-display flex items-center gap-2 text-sm font-bold">
                <Layers3 size={16} className="text-[var(--cyan)]" /> كيف يعمل التفعيل؟
              </h3>
              <div className="mt-4 space-y-3.5">
                {[
                  { n: "01", title: "الصق كود المفتاح", desc: "أدخل الكود كما وصلك من الدعم." },
                  { n: "02", title: "تحقق وربط فوري", desc: "نتحقق من الصلاحية وعدد الأجهزة في لحظة." },
                  { n: "03", title: "انطلق للمنصة", desc: "تظهر الصفحات والمستويات المخصصة لك مباشرة." },
                ].map((s) => (
                  <div key={s.n} className="flex items-start gap-3">
                    <span className="key-code grid h-8 w-8 shrink-0 place-items-center rounded-xl border border-[rgba(168,85,247,0.28)] bg-[rgba(168,85,247,0.1)] text-xs font-bold text-[var(--purple)]">
                      {s.n}
                    </span>
                    <div>
                      <div className="text-xs font-bold">{s.title}</div>
                      <p className="mt-0.5 text-xs leading-5 text-[var(--faint)]">{s.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-2xl border border-[rgba(255,191,92,0.25)] bg-[rgba(255,191,92,0.06)] p-4">
              <div className="flex items-center gap-2 text-xs font-bold text-[var(--amber)]">
                <TriangleAlert size={15} /> تنبيه أمني
              </div>
              <p className="mt-1.5 text-xs leading-6 text-[var(--muted)]">
                لا تشارك مفتاحك مع أي شخص. مشاركة الكود مع أجهزة غير مسموحة قد تؤدي إلى حظر الحساب والجهاز.
              </p>
            </section>

            <section className="prism-card flex items-center justify-between gap-3 p-4">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-[rgba(34,230,160,0.1)] text-[var(--green)]">
                  <ShieldCheck size={18} />
                </span>
                <div>
                  <div className="text-xs font-bold">ليس لديك مفتاح؟</div>
                  <div className="text-[11px] text-[var(--faint)]">اطلبه الآن من الدعم الرسمي</div>
                </div>
              </div>
              <a href="https://wa.me/201148553564" target="_blank" rel="noreferrer" className="btn btn-secondary btn-sm">
                واتساب
              </a>
            </section>
          </aside>
        </div>
      )}
    </>
  );
}
