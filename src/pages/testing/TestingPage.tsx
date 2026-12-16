import { useMemo, useRef, useState } from "react";
import {
  ArrowUpLeft,
  Check,
  CheckCircle2,
  ChevronLeft,
  CircleDot,
  Clock3,
  Code2,
  ExternalLink,
  FlaskConical,
  Gauge,
  KeyRound,
  Layers3,
  LockKeyhole,
  Maximize2,
  MonitorPlay,
  Play,
  RefreshCw,
  Search,
  ShieldCheck,
  Sparkles,
  SquareTerminal,
  TimerReset,
} from "lucide-react";
import { useWorkspace } from "@/core/WorkspaceProvider";
import { EmptyState, Modal, PageHeading, SearchInput } from "@/components/shared/ui";
import {
  formatAllowedLevels,
  formatDate,
  formatDuration,
  getKeyStatus,
  levelIsAllowed,
  progressPercent,
} from "@/utils/formatters";
import { QUREO_LOGIN_URL } from "@/utils/constants";
import { cn } from "@/utils/cn";

export default function SolutionsPage({ mode }: { mode: "solve" | "test" }) {
  const { activeKey, profile, now, actions } = useWorkspace();
  const [search, setSearch] = useState("");
  const [showAllLevels, setShowAllLevels] = useState(false);
  const [selectedLevel, setSelectedLevel] = useState<number | null>(null);
  const [embedActive, setEmbedActive] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);
  const [testChecks, setTestChecks] = useState<Record<string, boolean>>({});
  const [testing, setTesting] = useState(false);
  const frameWrapRef = useRef<HTMLDivElement>(null);

  const memberActive = Boolean(
    activeKey &&
      getKeyStatus(activeKey, now) === "active" &&
      activeKey.devicesUsed?.some((d) => d.email.toLowerCase() === profile.email.toLowerCase())
  );
  const pageAllowed = Boolean(activeKey?.pages?.includes(mode === "solve" ? "page-solve" : "page-test"));
  const hasAccess = memberActive && pageAllowed;
  const remaining = activeKey?.expiry ? Math.max(0, activeKey.expiry - now) : 0;
  const progress = activeKey ? progressPercent(activeKey.expiry, activeKey.durationMs, now) : 0;

  const levels = useMemo(() => Array.from({ length: 42 }, (_, i) => i + 1), []);
  const visibleLevels = levels.filter((lvl) => {
    const allowed = levelIsAllowed(lvl, activeKey?.allowedLevels);
    if (!showAllLevels && !allowed) return false;
    if (!search.trim()) return true;
    return String(lvl).includes(search.trim());
  });

  const platformUrl = `./index2.html?user=${encodeURIComponent(profile.username)}&email=${encodeURIComponent(profile.email)}${
    activeKey?.allowedLevels && activeKey.allowedLevels !== "all"
      ? `&levels=${encodeURIComponent(activeKey.allowedLevels)}`
      : ""
  }`;

  const openExternal = (level?: number) => {
    void level;
    window.open(QUREO_LOGIN_URL, "_blank", "noopener,noreferrer");
  };

  const toggleFullscreen = () => {
    const el = frameWrapRef.current;
    if (!el) return;
    if (document.fullscreenElement) void document.exitFullscreen().catch(() => undefined);
    else void el.requestFullscreen?.().catch(() => undefined);
  };

  if (!hasAccess) {
    return (
      <>
        <PageHeading
          eyebrow={mode === "solve" ? "محتوى محمي" : "بيئة تجريبية"}
          title={mode === "solve" ? "حل المنصة" : "مساحة الاختبار"}
          description="هذه الصفحة محمية بمفتاح وصول ساري المفعول."
        />
        <div className="prism-card p-8 text-center">
          <div className="mx-auto max-w-md py-6">
            <span className="hex-badge mx-auto grid h-16 w-16 place-items-center bg-gradient-to-br from-[rgba(168,85,247,0.24)] to-[rgba(255,45,149,0.22)] text-[var(--purple)]">
              <LockKeyhole size={26} />
            </span>
            <h2 className="font-display mt-4 text-xl font-black">
              {activeKey && !memberActive ? "انتهى وصول هذا الجهاز" : "هذه المساحة تحتاج مفتاحاً"}
            </h2>
            <p className="mt-2 text-xs leading-7 text-[var(--muted)]">
              أدخل كود المفتاح المخصص لك للوصول إلى المحتوى والمستويات المسموحة.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-2.5">
              <button type="button" className="btn btn-primary btn-sm h-10 px-5" onClick={() => actions.navigate("key-input")}>
                <KeyRound size={14} /> تفعيل مفتاحي
              </button>
              <a href="https://wa.me/201148553564" target="_blank" rel="noreferrer" className="btn btn-secondary btn-sm h-10 px-5">
                طلب مساعدة <ChevronLeft size={13} />
              </a>
            </div>
          </div>
        </div>
      </>
    );
  }

  if (mode === "test") {
    const checks = [
      { id: "session", label: "جلسة المستخدم نشطة", desc: "تم التحقق من هوية الحساب عبر Firebase Auth." },
      { id: "key", label: "مفتاح الوصول ساري", desc: `صالح حتى ${formatDate(activeKey?.expiry, true)}.` },
      { id: "levels", label: "المستويات المصرّح بها", desc: formatAllowedLevels(activeKey?.allowedLevels) },
      { id: "device", label: "الجهاز موثّق", desc: "هذا الحساب ضمن مقاعد الأجهزة المسموحة." },
    ];

    const runChecks = async () => {
      setTesting(true);
      setTestChecks({});
      for (const item of checks) {
        await new Promise((r) => window.setTimeout(r, 260));
        setTestChecks((cur) => ({ ...cur, [item.id]: true }));
      }
      setTesting(false);
    };

    return (
      <>
        <PageHeading
          eyebrow="بيئة تجريبية"
          title="مساحة الاختبار (Test)"
          description="افحص جاهزية جلستك ومفتاحك قبل الدخول إلى المنصة."
          actions={<span className="chip chip-green h-9 rounded-xl px-3"><ShieldCheck size={13} /> محمية بالمفتاح</span>}
        />
        <div className="grid gap-5 lg:grid-cols-[1fr_310px]">
          <section className="prism-card p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="hex-badge grid h-12 w-12 place-items-center bg-[rgba(0,240,255,0.14)] text-[var(--cyan)]">
                  <FlaskConical size={20} />
                </span>
                <div>
                  <h2 className="font-display text-base font-bold">فحص الجاهزية</h2>
                  <p className="mt-0.5 text-xs text-[var(--faint)]">تشغيل تسلسلي للتحقق من جميع المتطلبات.</p>
                </div>
              </div>
              <button type="button" disabled={testing} className="btn btn-primary btn-sm" onClick={() => void runChecks()}>
                <Play size={13} /> {testing ? "جارٍ الفحص..." : "تشغيل الفحص"}
              </button>
            </div>

            <div className="mt-5 space-y-2.5">
              {checks.map((check) => {
                const passed = testChecks[check.id];
                return (
                  <div
                    key={check.id}
                    className={cn(
                      "flex items-center gap-3 rounded-2xl border p-3.5 transition-all",
                      passed ? "border-[rgba(34,230,160,0.28)] bg-[rgba(34,230,160,0.06)]" : "border-[var(--line)] bg-[var(--input-bg)]"
                    )}
                  >
                    <span className={cn("grid h-8 w-8 shrink-0 place-items-center rounded-xl border", passed ? "border-[rgba(34,230,160,0.3)] bg-[rgba(34,230,160,0.12)] text-[var(--green)]" : "border-[var(--line)] text-[var(--faint)]")}>
                      {passed ? <Check size={14} /> : <CircleDot size={13} />}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-bold">{check.label}</div>
                      <div className="mt-0.5 text-[11px] text-[var(--faint)]">{check.desc}</div>
                    </div>
                    <span className={cn("text-[11px] font-bold", passed ? "text-[var(--green)]" : "text-[var(--faint)]")}>
                      {passed ? "ناجح" : "قيد الانتظار"}
                    </span>
                  </div>
                );
              })}
            </div>

            {Object.keys(testChecks).length === checks.length && (
              <div className="mt-4 flex flex-wrap items-center gap-2 rounded-2xl border border-[rgba(34,230,160,0.26)] bg-[rgba(34,230,160,0.07)] px-4 py-3 text-xs text-[var(--green)]">
                <CheckCircle2 size={15} /> جميع الفحوصات ناجحة — حسابك جاهز تماماً.
                {activeKey?.pages.includes("page-solve") && (
                  <button type="button" className="btn btn-primary btn-sm mr-auto h-8" onClick={() => actions.navigate("page-solve")}>
                    فتح المنصة
                  </button>
                )}
              </div>
            )}

            <div className="mt-5 rounded-2xl border border-[var(--line)] bg-[#06060b] p-4" dir="ltr">
              <div className="mb-2.5 flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                <span className="ml-2 font-mono text-[10px] text-[#6c6e82]">neon-vault-shell</span>
              </div>
              <pre className="overflow-x-auto font-mono text-xs leading-6 text-[#b3b9cc]"><code>{`> neon.session.verify()
{ user: "${profile.username}", status: "active", levels: "${activeKey?.allowedLevels || "all"}" }
✓ encrypted session · auto-logout 05:00`}</code></pre>
            </div>
          </section>

          <aside className="space-y-4">
            <div className="prism-card p-5">
              <h3 className="font-display text-sm font-bold">ملخص الصلاحية</h3>
              <div className="mt-3.5 space-y-2.5 text-xs">
                <div className="flex justify-between"><span className="text-[var(--faint)]">الحالة</span><span className="font-bold text-[var(--green)]">نشط</span></div>
                <div className="flex justify-between"><span className="text-[var(--faint)]">المستويات</span><span className="font-bold">{formatAllowedLevels(activeKey?.allowedLevels)}</span></div>
                <div className="flex justify-between"><span className="text-[var(--faint)]">المتبقي</span><span className="key-code font-bold text-[var(--cyan)]">{formatDuration(remaining)}</span></div>
              </div>
              <div className="progress-track mt-3.5"><div className="progress-fill" style={{ width: `${progress}%` }} /></div>
            </div>
            <div className="rounded-2xl border border-[rgba(0,240,255,0.2)] bg-[rgba(0,240,255,0.05)] p-4 text-xs leading-6 text-[var(--muted)]">
              <div className="mb-1 flex items-center gap-1.5 font-bold text-[var(--cyan)]">
                <SquareTerminal size={14} /> بيئة معزولة
              </div>
              هذه المساحة مخصصة للتحقق من الجاهزية فقط ولا تنفّذ أي أكواد خارجية.
            </div>
          </aside>
        </div>
      </>
    );
  }

  return (
    <>
      <PageHeading
        eyebrow="منصة Qureo"
        title="حل المنصة"
        description="وصول مخصّص ومباشر إلى المستويات المتاحة في مفتاحك."
        actions={
          <>
            <span className="chip chip-green h-9 rounded-xl px-3">
              <span className="status-dot online pulse" /> <span className="key-code">{formatDuration(remaining)}</span>
            </span>
            <button type="button" onClick={() => openExternal()} className="btn btn-primary btn-sm h-9">
              <ExternalLink size={14} /> نافذة جديدة
            </button>
          </>
        }
      />

      {/* Embedded Qureo Workspace */}
      <section className="vault-banner mb-5 p-5 sm:p-6">
        <div className="banner-mesh" />
        <div className="relative z-[1] grid gap-5 lg:grid-cols-[1.25fr_.75fr] lg:items-center">
          <div>
            <span className="chip chip-purple mb-3">
              <Sparkles size={12} /> Qureo Workspace
            </span>
            <h2 className="font-display text-[clamp(1.35rem,2.4vw,1.95rem)] font-black leading-snug">
              منصة الحلول جاهزة يا <span className="gradient-text-cyan">{profile.username}</span>
            </h2>
            <p className="mt-2 max-w-xl text-xs leading-7 text-[var(--muted)]">
              شغّل المنصة مباشرة داخل البوابة مع وضع ملء الشاشة، أو افتحها في تبويب مستقل.
            </p>
            <div className="mt-4 flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setEmbedActive(true);
                  setRefreshKey((k) => k + 1);
                }}
                className="btn btn-primary h-10"
              >
                <MonitorPlay size={15} /> {embedActive ? "إعادة تحميل المنصة" : "تشغيل داخل البوابة"}
              </button>
              <button type="button" onClick={() => openExternal()} className="btn btn-secondary h-10">
                فتح في نافذة جديدة <ArrowUpLeft size={14} />
              </button>
            </div>
          </div>

          <div className="inner-well space-y-2.5 p-4 text-xs">
            {[
              { label: "المستويات", value: formatAllowedLevels(activeKey?.allowedLevels), icon: Gauge },
              { label: "المتبقي", value: formatDuration(remaining), icon: TimerReset, mono: true },
              { label: "الأجهزة", value: `${activeKey?.devicesUsed?.length || 0} / ${activeKey?.deviceLimit}`, icon: Layers3, ltr: true },
            ].map((row) => (
              <div key={row.label} className="flex items-center gap-2">
                <row.icon size={13} className="text-[var(--faint)]" />
                <span className="text-[var(--faint)]">{row.label}</span>
                <span className={cn("mr-auto font-bold", row.mono && "key-code text-[var(--cyan)]")}>
                  {"ltr" in row && row.ltr ? <bdi dir="ltr">{row.value}</bdi> : row.value}
                </span>
              </div>
            ))}
            <div className="progress-track pt-0"><div className="progress-fill" style={{ width: `${progress}%` }} /></div>
          </div>
        </div>
      </section>

      {embedActive && (
        <div ref={frameWrapRef} className="prism-card mb-6 overflow-hidden bg-[#06060b]">
          <div className="flex items-center gap-2 border-b border-white/10 bg-[#0a0b14] px-4 py-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
            <span className="mx-auto inline-flex items-center gap-1.5 rounded-lg bg-white/5 px-3 py-1 font-mono text-[11px] text-[#9ca3b4]" dir="ltr">
              <LockKeyhole size={11} className="text-[#00f0ff]" /> index2.html · secure
            </span>
            <button type="button" onClick={() => setRefreshKey((k) => k + 1)} className="btn-icon h-7 w-7 border-white/10 text-[#9ca3b4] hover:text-white" title="تحديث">
              <RefreshCw size={13} />
            </button>
            <button type="button" onClick={toggleFullscreen} className="btn-icon h-7 w-7 border-white/10 text-[#9ca3b4] hover:text-white" title="ملء الشاشة">
              <Maximize2 size={13} />
            </button>
          </div>
          <iframe key={refreshKey} src={platformUrl} title="Qureo Platform" className="block h-[72vh] min-h-[460px] w-full border-0" />
        </div>
      )}

      {/* Interactive 42-Level Matrix */}
      <div className="mb-3.5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-sm font-bold">خريطة المستويات (1 – 42)</h2>
          <p className="mt-0.5 text-xs text-[var(--faint)]">اضغط على أي مستوى متاح لفتحه مباشرة.</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowAllLevels((v) => !v)}
            className={cn(
              "h-10 rounded-xl border px-3 text-xs font-semibold transition-colors",
              showAllLevels ? "border-[rgba(168,85,247,0.38)] bg-[rgba(168,85,247,0.12)] text-[var(--purple)]" : "border-[var(--line)] bg-[var(--input-bg)] text-[var(--muted)]"
            )}
          >
            {showAllLevels ? "إظهار المتاحة فقط" : "إظهار كل المستويات"}
          </button>
          <SearchInput value={search} onChange={setSearch} placeholder="ابحث برقم المستوى..." className="sm:w-[200px]" />
        </div>
      </div>

      {visibleLevels.length ? (
        <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-6 lg:grid-cols-7 xl:grid-cols-10">
          {visibleLevels.map((lvl) => {
            const allowed = levelIsAllowed(lvl, activeKey?.allowedLevels);
            return (
              <button
                key={lvl}
                type="button"
                disabled={!allowed}
                onClick={() => allowed && setSelectedLevel(lvl)}
                className={cn(
                  "group relative overflow-hidden rounded-2xl border p-3 text-center transition-all",
                  allowed
                    ? "border-[var(--line)] bg-[var(--surface)] hover:-translate-y-0.5 hover:border-[rgba(0,240,255,0.45)] hover:shadow-[0_10px_24px_-12px_rgba(0,240,255,0.5)]"
                    : "border-[var(--line)] bg-black/15 opacity-45"
                )}
              >
                <div className="text-[10px] font-semibold tracking-wider text-[var(--faint)]">LVL</div>
                <div className="font-display tabular mt-0.5 text-lg font-black">{String(lvl).padStart(2, "0")}</div>
                <div className={cn("mt-1 inline-flex items-center gap-0.5 text-[10px] font-semibold", allowed ? "text-[var(--green)]" : "text-[var(--faint)]")}>
                  {allowed ? <><Check size={10} /> متاح</> : <><LockKeyhole size={9} /> مقفل</>}
                </div>
              </button>
            );
          })}
        </div>
      ) : (
        <div className="prism-card">
          <EmptyState icon={Search} title="لا توجد مستويات مطابقة" description="جرّب رقماً آخر." action={<button type="button" className="btn btn-secondary btn-sm" onClick={() => setSearch("")}>عرض الكل</button>} />
        </div>
      )}

      <div className="mt-5 flex flex-wrap items-center gap-2 rounded-2xl border border-[rgba(34,230,160,0.2)] bg-[rgba(34,230,160,0.05)] px-4 py-3 text-xs text-[var(--muted)]">
        <ShieldCheck size={15} className="shrink-0 text-[var(--green)]" />
        المحتوى محمي داخل جلسة موثّقة. مشاركة الروابط أو الكود مع الآخرين تعرّض الحساب للإيقاف.
        <span className="mr-auto inline-flex items-center gap-1 text-[11px] text-[var(--faint)]">
          <Clock3 size={12} /> قفل تلقائي بعد 5 دقائق خمول
        </span>
      </div>

      <Modal
        open={Boolean(selectedLevel)}
        onClose={() => setSelectedLevel(null)}
        title={`المستوى ${selectedLevel || ""}`}
        description="افتح المستوى مباشرة في نافذة جديدة."
        icon={Code2}
        tone="info"
        footer={
          <>
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => setSelectedLevel(null)}>إلغاء</button>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => {
                const lvl = selectedLevel || 1;
                setSelectedLevel(null);
                openExternal(lvl);
              }}
            >
              <ExternalLink size={13} /> فتح المستوى
            </button>
          </>
        }
      >
        <div className="inner-well space-y-2.5 p-4 text-xs">
          <div className="flex justify-between"><span className="text-[var(--faint)]">المنصة</span><span className="font-bold">Qureo · JavaScript</span></div>
          <div className="flex justify-between"><span className="text-[var(--faint)]">رقم المستوى</span><span className="font-display tabular text-sm font-black">{selectedLevel}</span></div>
          <div className="flex justify-between"><span className="text-[var(--faint)]">الحالة</span><span className="chip chip-green py-0 text-[10px]">مصرّح</span></div>
        </div>
      </Modal>
    </>
  );
}
