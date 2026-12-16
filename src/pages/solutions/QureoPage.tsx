import { useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ClipboardCheck,
  Copy,
  ExternalLink,
  Gauge,
  KeyRound,
  Layers3,
  LockKeyhole,
  Search,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { useWorkspace } from "@/core/WorkspaceProvider";
import { EmptyState, PageHeading, SearchInput } from "@/components/shared/ui";
import { QUREO_LEVELS, QUREO_AVAILABLE_LEVELS } from "@/data/levels";
import { QUREO_LOGIN_URL } from "@/utils/constants";
import { formatAllowedLevels, levelIsAllowed } from "@/utils/formatters";
import { cn } from "@/utils/cn";
import { isKeyPageAllowed } from "@/features/access-control/guards";

const TIERS = [
  { id: 1, label: "أساسيات · 1–10", color: "var(--cyan)", from: 1, to: 10 },
  { id: 2, label: "متوسط · 11–20", color: "var(--blue)", from: 11, to: 20 },
  { id: 3, label: "متقدم · 21–30", color: "var(--purple)", from: 21, to: 30 },
  { id: 4, label: "احترافي · 31–42", color: "var(--pink)", from: 31, to: 42 },
];

export default function QureoPage() {
  const { activeKey, profile, now, actions } = useWorkspace();
  const [selectedLevel, setSelectedLevel] = useState<number | null>(null);
  const [search, setSearch] = useState("");
  const [tier, setTier] = useState<"all" | number>("all");
  const [showLocked, setShowLocked] = useState(true);
  const [openLessons, setOpenLessons] = useState<Record<string, boolean>>({});
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [viewHome, setViewHome] = useState(true);
  const topRef = useRef<HTMLDivElement>(null);

  const goTo = (nextHome: boolean, levelNum?: number) => {
    if (typeof levelNum === "number") setSelectedLevel(levelNum);
    setViewHome(nextHome);
    if (nextHome) setOpenLessons({});
    else setOpenLessons({});
    window.setTimeout(() => topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
  };

  const active = isKeyPageAllowed(activeKey, profile.email, "page-solve", now);

  const allowedLevels = QUREO_AVAILABLE_LEVELS.filter((lvl) => levelIsAllowed(lvl, activeKey?.allowedLevels));
  const unlockedCount = allowedLevels.length;

  const visible = useMemo(() => {
    let list = QUREO_AVAILABLE_LEVELS.slice();
    if (!showLocked) list = list.filter((lvl) => allowedLevels.includes(lvl));
    if (tier !== "all") {
      const t = TIERS.find((x) => x.id === tier);
      if (t) list = list.filter((lvl) => lvl >= t.from && lvl <= t.to);
    }
    if (search.trim()) {
      const q = search.trim();
      list = list.filter((lvl) => String(lvl).includes(q) || QUREO_LEVELS[lvl]?.title.includes(q));
    }
    return list;
  }, [allowedLevels, tier, search, showLocked]);

  const copyAnswer = async (text: string, id: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 1600);
    } catch {
      actions.toast("error", "تعذّر النسخ، حدّد النص وانسخه يدوياً.");
    }
  };

  if (!active) {
    return (
      <>
        <PageHeading
          eyebrow="منصة Qureo"
          title="حل المنصة"
          description="هذه الصفحة محمية بمفتاح وصول ساري المفعول."
        />
        <section className="prism-card mx-auto max-w-xl p-8 text-center">
          <span className="hex-badge mx-auto grid h-16 w-16 place-items-center bg-gradient-to-br from-[rgba(168,85,247,0.24)] to-[rgba(255,45,149,0.22)] text-[var(--purple)]">
            <LockKeyhole size={26} />
          </span>
          <h2 className="font-display mt-4 text-xl font-black">تحتاج مفتاح وصول نشطاً</h2>
          <p className="mx-auto mt-2 max-w-sm text-xs leading-7 text-[var(--muted)]">
            بعد تفعيل مفتاحك سيتم فتح المستويات المصرّح بها مباشرة هنا داخل البوابة، بدون أي ملف خارجي.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-2.5">
            <button type="button" className="btn btn-primary btn-sm h-10 px-5" onClick={() => actions.navigate("key-input")}>
              <KeyRound size={14} /> تفعيل مفتاحي
            </button>
            <a href={QUREO_LOGIN_URL} target="_blank" rel="noreferrer" className="btn btn-secondary btn-sm h-10 px-5">
              منصة Qureo <ExternalLink size={13} />
            </a>
          </div>
        </section>
      </>
    );
  }

  const level = selectedLevel ? QUREO_LEVELS[selectedLevel] : null;
  const levelAllowed = selectedLevel ? levelIsAllowed(selectedLevel, activeKey?.allowedLevels) : false;

  return (
    <div ref={topRef}>
      {/* علامة مائية بحساب العضو على المحتوى المحمي */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[38] select-none overflow-hidden opacity-[0.05]">
        {Array.from({ length: 12 }).map((_, i) => (
          <span
            key={i}
            dir="ltr"
            className="absolute whitespace-nowrap text-xs font-bold text-[var(--text)]"
            style={{ top: `${(i % 4) * 24 + 6}%`, right: `${Math.floor(i / 4) * 30 + 4}%`, transform: "rotate(-24deg)" }}
          >
            {profile.email} · Neon Cloud
          </span>
        ))}
      </div>

      <PageHeading
        eyebrow="Qureo · مدمجة"
        title={<>{viewHome ? "حلول JavaScript" : `المستوى ${selectedLevel}`}</>}
        description={viewHome ? "كل المستويات والحلول داخل البوابة — محمية بمفتاحك." : level?.title}
        actions={
          <>
            <span className="chip chip-green h-9 rounded-xl px-3">
              <ShieldCheck size={13} /> {unlockedCount} مستوى مفتوح
            </span>
            <a href={QUREO_LOGIN_URL} target="_blank" rel="noreferrer" className="btn btn-primary btn-sm h-9">
              فتح المنصة الرسمية <ExternalLink size={13} />
            </a>
          </>
        }
      />

      {viewHome ? (
        <>
          <section className="vault-banner hud-frame mb-5 p-5 sm:p-7">
            <div className="banner-mesh" />
            <div className="relative z-[1] grid gap-5 lg:grid-cols-[1.25fr_.75fr] lg:items-center">
              <div>
                <span className="chip chip-cyan mb-3"><Sparkles size={12} /> Qureo Workspace</span>
                <h2 className="font-display text-[clamp(1.35rem,2.4vw,1.95rem)] font-black leading-snug">
                  منصة الحلول جاهزة يا <span className="gradient-text-cyan">{profile.username}</span>
                </h2>
                <p className="mt-2 max-w-xl text-xs leading-7 text-[var(--muted)]">
                  نعرض المستويات ({formatAllowedLevels(activeKey?.allowedLevels)}) مع كل الأسئلة والحلول القابلة للنسخ بضغطة واحدة.
                </p>
                <div className="mt-4 flex flex-wrap gap-2.5">
                  <a href={QUREO_LOGIN_URL} target="_blank" rel="noreferrer" className="btn btn-primary h-10">
                    فتح منصة Qureo الرسمية <ExternalLink size={14} />
                  </a>
                  <span className="chip h-10 rounded-xl px-3">
                    <Gauge size={13} /> {QUREO_AVAILABLE_LEVELS.length} مستوى مدمج
                  </span>
                </div>
              </div>
              <div className="inner-well space-y-2.5 p-4 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-[var(--faint)]">المستويات المتاحة لك</span>
                  <span className="font-bold text-[var(--cyan)]">{unlockedCount}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[var(--faint)]">المستويات المدمجة</span>
                  <span className="font-bold">{QUREO_AVAILABLE_LEVELS.length}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[var(--faint)]">عدد الأجهزة</span>
                  <span className="key-code font-bold">{activeKey?.devicesUsed?.length || 0} / {activeKey?.deviceLimit}</span>
                </div>
                <div className="progress-track">
                  <div className="progress-fill" style={{ width: `${Math.round((unlockedCount / 42) * 100)}%` }} />
                </div>
              </div>
            </div>
          </section>

          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setTier("all")}
                className={cn("h-8 rounded-xl border px-3 text-xs font-semibold", tier === "all" ? "border-[rgba(0,240,255,0.35)] bg-[rgba(0,240,255,0.1)] text-[var(--cyan)]" : "border-transparent text-[var(--muted)]")}
              >
                كل المستويات
              </button>
              {TIERS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTier(t.id)}
                  className={cn("h-8 rounded-xl border px-3 text-xs font-semibold", tier === t.id ? "border-[rgba(168,85,247,0.4)] bg-[rgba(168,85,247,0.12)] text-[var(--purple)]" : "border-transparent text-[var(--muted)]")}
                >
                  {t.label}
                </button>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setShowLocked((v) => !v)}
                className={cn("h-10 rounded-xl border px-3 text-xs font-semibold", showLocked ? "border-[rgba(34,230,160,0.3)] bg-[rgba(34,230,160,0.08)] text-[var(--green)]" : "border-[var(--line)] bg-[var(--input-bg)] text-[var(--muted)]")}
              >
                {showLocked ? "إخفاء المقفلة" : "إظهار المقفلة"}
              </button>
              <SearchInput value={search} onChange={setSearch} placeholder="ابحث برقم أو اسم المستوى..." className="sm:w-[230px]" />
            </div>
          </div>

          {visible.length ? (
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-6 xl:grid-cols-7">
              {visible.map((num) => {
                const unlocked = allowedLevels.includes(num);
                const hasContent = Boolean(QUREO_LEVELS[num]);
                return (
                  <button
                    key={num}
                    type="button"
                    disabled={!unlocked || !hasContent}
                    onClick={() => goTo(false, num)}
                    className={cn(
                      "group relative overflow-hidden rounded-2xl border p-3.5 text-center transition-all",
                      unlocked && hasContent
                        ? "border-[var(--line)] bg-[var(--surface)] hover:-translate-y-1 hover:border-[rgba(0,240,255,0.45)] hover:shadow-[0_16px_34px_-18px_rgba(0,240,255,0.5)]"
                        : "border-[var(--line)] bg-black/20 opacity-50",
                      "prism-border-hover prism-border"
                    )}
                  >
                    <div className="text-[10px] font-black tracking-[0.2em] text-[var(--faint)]">LEVEL</div>
                    <div className="font-display tabular mt-1 text-2xl font-black">{String(num).padStart(2, "0")}</div>
                    <div className="mt-1.5 truncate text-[10px] text-[var(--faint)]">{QUREO_LEVELS[num]?.title.split("—")[1]?.trim() || ""}</div>
                    <div className={cn("mt-2 inline-flex items-center gap-1 text-[10px] font-bold", unlocked && hasContent ? "text-[var(--green)]" : "text-[var(--faint)]")}>
                      {unlocked && hasContent ? <><Check size={10} /> مفتوح</> : hasContent ? <><LockKeyhole size={9} /> مقفل</> : <><BookOpen size={9} /> قريباً</>}
                    </div>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="prism-card">
              <EmptyState icon={Search} title="لا نتائج" description="جرّب بحثاً آخر أو أظهر كل المستويات." />
            </div>
          )}

          <p className="mt-4 flex flex-wrap items-center gap-2 rounded-2xl border border-[rgba(34,230,160,0.22)] bg-[rgba(34,230,160,0.05)] px-4 py-3 text-[11px] leading-6 text-[var(--green)]">
            <CheckCircle2 size={14} /> كل المستويات مدمجة (1 – 42) — {QUREO_AVAILABLE_LEVELS.length} مستوى متاح داخل البوابة.
          </p>
        </>
      ) : (
        <>

          <button type="button" onClick={() => goTo(true)} className="btn btn-secondary btn-sm mb-4 h-9">
            <ArrowRight size={14} /> رجوع للمستويات
          </button>

          {!level || !levelAllowed ? (
            <div className="prism-card p-8 text-center">
              <LockKeyhole size={30} className="mx-auto text-[var(--purple)]" />
              <h2 className="font-display mt-3 text-lg font-black">هذا المستوى غير متاح في مفتاحك</h2>
              <p className="mt-1.5 text-xs text-[var(--muted)]">تواصل مع الدعم لرفع مستوى الوصول أو تجديد المفتاح.</p>
            </div>
          ) : (
            <>
              <section className="vault-banner mb-4 p-5">
                <div className="banner-mesh" />
                <div className="relative z-[1] flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <span className="chip chip-purple mb-2"><Layers3 size={12} /> {level.lessons.length} درس</span>
                    <h2 className="font-display text-lg font-black">{level.title}</h2>
                    <p className="mt-1 text-xs text-[var(--muted)]">
                      {level.lessons.reduce((sum, lesson) => sum + lesson.questions.length, 0)} سؤالاً وحلاً جاهزاً للنسخ.
                    </p>
                  </div>
                  <a href={QUREO_LOGIN_URL} target="_blank" rel="noreferrer" className="btn btn-secondary btn-sm h-9">
                    فتح المنصة الرسمية <ExternalLink size={12} />
                  </a>
                </div>
              </section>

              <div className="space-y-3">
                {level.lessons.map((lesson, li) => {
                  const key = `${selectedLevel}-${li}`;
                  const open = openLessons[key] !== false;
                  return (
                    <article key={key} className="prism-card overflow-hidden">
                      <button
                        type="button"
                        onClick={() => setOpenLessons((cur) => ({ ...cur, [key]: !open }))}
                        className="flex w-full items-center gap-3 p-4 text-right"
                        aria-expanded={open}
                      >
                        <span className="hex-badge grid h-9 w-9 shrink-0 place-items-center bg-gradient-to-br from-[rgba(0,240,255,0.22)] to-[rgba(168,85,247,0.22)] text-xs font-black text-[var(--cyan)]">
                          {li + 1}
                        </span>
                        <div className="min-w-0 flex-1">
                          <h3 className="font-display text-sm font-bold">{lesson.title}</h3>
                          <p className="mt-0.5 text-[11px] text-[var(--faint)]">{lesson.questions.length} سؤال</p>
                        </div>
                        <span className={cn("grid h-7 w-7 place-items-center rounded-lg border border-[var(--line)] text-[var(--faint)] transition-transform", open && "rotate-180 border-[rgba(0,240,255,0.3)] text-[var(--cyan)]")}>
                          <ChevronDown size={14} />
                        </span>
                      </button>

                      {open && (
                        <div className="space-y-3 border-t border-[var(--line)] p-4">
                          {lesson.questions.map((item, qi) => {
                            const qid = `${key}-${qi}`;
                            return (
                              <div key={qid} className="rounded-2xl border border-[var(--line)] bg-[var(--input-bg)] p-3.5">
                                <div className="mb-2 flex items-start gap-2">
                                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-lg border border-[rgba(168,85,247,0.3)] bg-[rgba(168,85,247,0.12)] text-[10px] font-black text-[var(--purple)]">
                                    {qi + 1}
                                  </span>
                                  <p className="text-xs font-semibold leading-6">{item.q}</p>
                                </div>
                                <div className={cn("relative rounded-xl border px-3.5 py-3", item.code ? "border-[rgba(0,240,255,0.24)] bg-black/30" : "border-[rgba(34,230,160,0.24)] bg-[rgba(34,230,160,0.05)]")}>
                                  <div className="mb-1.5 flex items-center gap-1.5 text-[10px] font-bold text-[var(--green)]">
                                    <CheckCircle2 size={11} /> الإجابة
                                  </div>
                                  {item.code ? (
                                    <pre className="key-code overflow-x-auto whitespace-pre-wrap text-[12px] leading-6 text-[#d7e5f8]" dir="ltr">{item.a}</pre>
                                  ) : (
                                    <p className="text-xs font-bold leading-6">{item.a}</p>
                                  )}
                                  <button
                                    type="button"
                                    onClick={() => void copyAnswer(item.a, qid)}
                                    className="mt-2 inline-flex h-8 items-center gap-1.5 rounded-lg border border-[rgba(0,240,255,0.3)] bg-[rgba(0,240,255,0.08)] px-2.5 text-[11px] font-bold text-[var(--cyan)] transition-colors hover:bg-[var(--cyan)] hover:text-[#05040a]"
                                  >
                                    {copiedId === qid ? <Check size={12} /> : <Copy size={12} />}
                                    {copiedId === qid ? "تم النسخ" : "نسخ الإجابة"}
                                  </button>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[rgba(34,230,160,0.2)] bg-[rgba(34,230,160,0.05)] px-4 py-3 text-xs">
                <span className="inline-flex items-center gap-2 text-[var(--muted)]"><ClipboardCheck size={14} className="text-[var(--green)]" /> كل الإجابات قابلة للنسخ بضغطة واحدة.</span>
                <div className="flex flex-wrap items-center gap-2">
                  {selectedLevel && selectedLevel > 1 && (
                    <button type="button" className="btn btn-secondary btn-sm" onClick={() => goTo(false, selectedLevel - 1)}>
                      <ChevronRightIcon /> السابق
                    </button>
                  )}
                  <select
                    aria-label="اختيار مستوى"
                    value={selectedLevel ?? ""}
                    onChange={(event) => goTo(false, Number(event.target.value))}
                    className="field h-9 cursor-pointer rounded-xl border border-[var(--line)] bg-[var(--input-bg)] px-3 text-xs font-semibold outline-none"
                  >
                    {allowedLevels.map((num) => (
                      <option key={num} value={num} className="bg-[#0c0d16] text-white">
                        المستوى {num}
                      </option>
                    ))}
                  </select>
                  <button type="button" className="btn btn-primary btn-sm" onClick={() => goTo(true)}>
                    كل المستويات <ChevronLeft size={13} />
                  </button>
                </div>
              </div>
            </>
          )}
        </>
      )}
    </div>
  );
}

function ChevronRightIcon() {
  return <ChevronLeft size={13} className="rotate-180" />;
}
