import { useMemo, useState } from "react";
import {
  ArrowLeft,
  CalendarClock,
  Check,
  Copy,
  Download,
  FlaskConical,
  Gauge,
  KeyRound,
  Laptop,
  Layers3,
  Minus,
  MonitorPlay,
  Plus,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  TimerReset,
  UsersRound,
  WandSparkles,
} from "lucide-react";
import { useWorkspace } from "@/core/WorkspaceProvider";
import { CopyButton, InlineAlert, Modal, PageHeading, Spinner } from "@/components/shared/ui";
import { compressLevels, durationToMs, formatShortDuration, levelIsAllowed } from "@/utils/formatters";
import { cn } from "@/utils/cn";
import { downloadText } from "@/services/export";
import { parseLevels } from "@/utils/validators";

interface TimeParts {
  years: number;
  months: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const initialTime: TimeParts = { years: 0, months: 0, days: 1, hours: 0, minutes: 0, seconds: 0 };

const presets = [
  { id: "1h", label: "ساعة", time: { ...initialTime, days: 0, hours: 1 } },
  { id: "1d", label: "يوم", time: { ...initialTime, days: 1 } },
  { id: "7d", label: "7 أيام", time: { ...initialTime, days: 7 } },
  { id: "30d", label: "30 يوماً", time: { ...initialTime, days: 30 } },
  { id: "90d", label: "3 أشهر", time: { ...initialTime, days: 0, months: 3 } },
  { id: "1y", label: "سنة", time: { ...initialTime, days: 0, years: 1 } },
];

export default function GenerateKeyPage() {
  const { keys, actions } = useWorkspace();
  const [time, setTime] = useState<TimeParts>(initialTime);
  const [activePreset, setActivePreset] = useState("1d");
  const [pages, setPages] = useState<string[]>(["page-solve"]);
  const [levels, setLevels] = useState("all");
  const [showLevelGrid, setShowLevelGrid] = useState(false);
  const [devices, setDevices] = useState(1);
  const [batchCount, setBatchCount] = useState(1);
  const [generating, setGenerating] = useState(false);
  const [generatedCodes, setGeneratedCodes] = useState<string[]>([]);
  const [copiedAll, setCopiedAll] = useState(false);
  const [validationError, setValidationError] = useState("");

  const durationMs = durationToMs(time);
  const parsedLevels = parseLevels(levels);
  const recentKeys = useMemo(() => [...keys].sort((a, b) => b.createdAt - a.createdAt).slice(0, 4), [keys]);

  const updateTime = (field: keyof TimeParts, value: number) => {
    setActivePreset("custom");
    setTime((cur) => ({ ...cur, [field]: Number.isFinite(value) ? Math.max(0, Math.floor(value)) : 0 }));
  };

  const togglePage = (pageId: string) => {
    setPages((cur) => (cur.includes(pageId) ? cur.filter((id) => id !== pageId) : [...cur, pageId]));
  };

  const toggleSingleLevel = (lvl: number) => {
    const currentSet = new Set<number>();
    for (let i = 1; i <= 42; i += 1) {
      if (levelIsAllowed(i, parsedLevels.valid ? parsedLevels.normalized : "all")) currentSet.add(i);
    }
    if (currentSet.has(lvl)) currentSet.delete(lvl);
    else currentSet.add(lvl);
    setLevels(compressLevels(Array.from(currentSet)));
  };

  const generate = async () => {
    setValidationError("");
    if (!durationMs || durationMs < 10_000) return setValidationError("اختر مدة صلاحية لا تقل عن 10 ثوانٍ.");
    if (durationMs > 31536000000 * 5) return setValidationError("الحد الأقصى للمدة هو 5 سنوات.");
    if (!pages.length) return setValidationError("اختر صفحة واحدة على الأقل.");
    if (pages.includes("page-solve") && !parsedLevels.valid) {
      return setValidationError(parsedLevels.error || "مدى المستويات غير صالح.");
    }
    setGenerating(true);
    const input = {
      durationMs,
      pages,
      allowedLevels: pages.includes("page-solve") ? parsedLevels.normalized : "all",
      deviceLimit: devices,
    };
    const codes =
      batchCount === 1
        ? await actions.generateKey(input).then((c) => (c ? [c] : []))
        : await actions.generateKeysBatch(input, batchCount);
    setGenerating(false);
    if (codes.length) {
      setGeneratedCodes(codes);
      setCopiedAll(false);
    }
  };

  const copyAll = async () => {
    if (!generatedCodes.length) return;
    try {
      await navigator.clipboard.writeText(generatedCodes.join("\n"));
      setCopiedAll(true);
      actions.toast("success", generatedCodes.length > 1 ? `تم نسخ ${generatedCodes.length} مفاتيح.` : "تم نسخ المفتاح.");
      window.setTimeout(() => setCopiedAll(false), 1800);
    } catch {
      actions.toast("error", "تعذّر النسخ التلقائي.");
    }
  };

  const downloadTxt = () => {
    const content = [
      `Neon Cloud — مفاتيح الوصول (${generatedCodes.length})`,
      `المدة: ${formatShortDuration(durationMs)} | الأجهزة: ${devices}`,
      `التاريخ: ${new Date().toLocaleString("ar-EG-u-nu-latn")}`,
      "----------------------------------------",
      ...generatedCodes,
    ].join("\n");
    downloadText(`neon-keys-${Date.now()}.txt`, content);
  };

  return (
    <>
      <PageHeading
        eyebrow="مصنع المفاتيح"
        title="توليد مفتاح وصول"
        description="أنشئ مفتاحاً فردياً أو دفعة مفاتيح بتشفير عشوائي آمن (crypto)."
        actions={
          <span className="chip chip-purple h-9 rounded-xl px-3">
            <WandSparkles size={13} /> يبدأ العدّاد عند أول تفعيل
          </span>
        }
      />

      <div className="grid gap-5 xl:grid-cols-[1fr_340px]">
        <div className="space-y-4">
          {/* Duration */}
          <section className="prism-card p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="font-display flex items-center gap-2 text-sm font-bold">
                  <CalendarClock size={16} className="text-[var(--cyan)]" /> مدة الصلاحية
                </h2>
                <p className="mt-0.5 text-xs text-[var(--faint)]">اختر مدة جاهزة أو خصّصها بدقة.</p>
              </div>
              <span className="chip chip-cyan">{formatShortDuration(durationMs)}</span>
            </div>

            <div className="mt-3.5 flex flex-wrap gap-2">
              {presets.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => {
                    setTime(preset.time);
                    setActivePreset(preset.id);
                  }}
                  className={cn(
                    "h-9 rounded-xl border px-3.5 text-xs font-semibold transition-all",
                    activePreset === preset.id
                      ? "border-[rgba(0,240,255,0.4)] bg-[rgba(0,240,255,0.12)] text-[var(--cyan)]"
                      : "border-[var(--line)] bg-[var(--input-bg)] text-[var(--muted)] hover:border-[var(--line-strong)] hover:text-[var(--text)]"
                  )}
                >
                  {preset.label}
                </button>
              ))}
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2.5 sm:grid-cols-6">
              {(
                [
                  ["years", "سنة", 5],
                  ["months", "شهر", 12],
                  ["days", "يوم", 365],
                  ["hours", "ساعة", 23],
                  ["minutes", "دقيقة", 59],
                  ["seconds", "ثانية", 59],
                ] as const
              ).map(([field, label, max]) => (
                <div key={field}>
                  <label className="mb-1.5 block text-[11px] font-medium text-[var(--faint)]" htmlFor={`dur-${field}`}>
                    {label}
                  </label>
                  <input
                    id={`dur-${field}`}
                    type="number"
                    min={0}
                    max={max}
                    value={time[field]}
                    onChange={(e) => updateTime(field, Number(e.target.value))}
                    className="tabular h-10 w-full rounded-xl border border-[var(--line)] bg-[var(--input-bg)] px-2 text-center text-sm font-bold outline-none transition-colors focus:border-[rgba(0,240,255,0.5)]"
                    dir="ltr"
                  />
                </div>
              ))}
            </div>
          </section>

          {/* Target pages + Interactive level picker */}
          <section className="prism-card p-5">
            <h2 className="font-display flex items-center gap-2 text-sm font-bold">
              <Layers3 size={16} className="text-[var(--purple)]" /> الصفحات والمستويات
            </h2>
            <p className="mt-0.5 text-xs text-[var(--faint)]">حدّد الصفحات التي سيفتحها هذا المفتاح.</p>

            <div className="mt-3.5 grid gap-3 sm:grid-cols-2">
              {[
                { id: "page-solve", title: "حل المنصة", desc: "منصة Qureo وحلول المستويات", icon: MonitorPlay, cls: "text-[var(--pink)] bg-[rgba(255,45,149,0.12)]" },
                { id: "page-test", title: "مساحة الاختبار (Test)", desc: "بيئة فحص الجلسة المستقلة", icon: FlaskConical, cls: "text-[var(--cyan)] bg-[rgba(0,240,255,0.1)]" },
              ].map((item) => {
                const selected = pages.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => togglePage(item.id)}
                    className={cn(
                      "flex items-center gap-3 rounded-2xl border p-3.5 text-right transition-all",
                      selected
                        ? "border-[rgba(168,85,247,0.42)] bg-[rgba(168,85,247,0.1)]"
                        : "border-[var(--line)] bg-[var(--input-bg)] hover:border-[var(--line-strong)]"
                    )}
                  >
                    <span className={cn("grid h-10 w-10 shrink-0 place-items-center rounded-xl", item.cls)}>
                      <item.icon size={18} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-bold">{item.title}</div>
                      <div className="mt-0.5 text-[11px] text-[var(--faint)]">{item.desc}</div>
                    </div>
                    <span className={cn("grid h-5 w-5 shrink-0 place-items-center rounded-md border transition-colors", selected ? "border-[var(--purple)] bg-[var(--purple)] text-white" : "border-[var(--line-strong)]")}>
                      {selected && <Check size={12} strokeWidth={3} />}
                    </span>
                  </button>
                );
              })}
            </div>

            {pages.includes("page-solve") && (
              <div className="inner-well mt-4 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="text-xs font-bold">المستويات المسموحة (1 – 42)</div>
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      { label: "1 - 20", value: "1-20" },
                      { label: "21 - 42", value: "21-42" },
                      { label: "الكل", value: "all" },
                    ].map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => setLevels(opt.value)}
                        className={cn(
                          "rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition-colors",
                          levels === opt.value
                            ? "border-[rgba(0,240,255,0.38)] bg-[rgba(0,240,255,0.12)] text-[var(--cyan)]"
                            : "border-[var(--line)] text-[var(--muted)] hover:text-[var(--text)]"
                        )}
                      >
                        {opt.label}
                      </button>
                    ))}
                    <button
                      type="button"
                      onClick={() => setShowLevelGrid((v) => !v)}
                      className="rounded-lg border border-[rgba(168,85,247,0.3)] bg-[rgba(168,85,247,0.1)] px-2.5 py-1 text-[11px] font-semibold text-[var(--purple)]"
                    >
                      {showLevelGrid ? "إخفاء الشبكة" : "اختيار يدوي"}
                    </button>
                  </div>
                </div>

                <div className="field mt-3 h-10">
                  <span className="field-icon">
                    <Gauge size={15} />
                  </span>
                  <input
                    value={levels}
                    onChange={(e) => setLevels(e.target.value)}
                    placeholder="all أو 1-20 أو 1,3,5"
                    className="text-left text-xs"
                    dir="ltr"
                  />
                </div>
                {!parsedLevels.valid && <p className="mt-1.5 text-xs text-[var(--danger)]">{parsedLevels.error}</p>}

                {showLevelGrid && (
                  <div className="mt-3 grid grid-cols-7 gap-1.5 sm:grid-cols-7 sm:grid-cols-14" dir="ltr">
                    {Array.from({ length: 42 }, (_, i) => i + 1).map((lvl) => {
                      const active = levelIsAllowed(lvl, parsedLevels.valid ? parsedLevels.normalized : "all");
                      return (
                        <button
                          key={lvl}
                          type="button"
                          onClick={() => toggleSingleLevel(lvl)}
                          className={cn(
                            "tabular h-8 rounded-lg border text-[11px] font-bold transition-all",
                            active
                              ? "border-[rgba(0,240,255,0.45)] bg-[rgba(0,240,255,0.14)] text-[var(--cyan)]"
                              : "border-[var(--line)] bg-transparent text-[var(--faint)] hover:border-[var(--line-strong)]"
                          )}
                        >
                          {lvl}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
          </section>

          {/* Devices & Batch count */}
          <section className="prism-card p-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <h2 className="font-display flex items-center gap-2 text-sm font-bold">
                  <Laptop size={16} className="text-[var(--green)]" /> عدد الأجهزة لكل مفتاح
                </h2>
                <p className="mt-0.5 text-xs text-[var(--faint)]">الحد الأقصى للحسابات المرتبطة.</p>
                <div className="mt-3 flex items-center gap-2">
                  <div className="inline-flex items-center gap-2 rounded-2xl border border-[var(--line)] bg-[var(--input-bg)] p-1">
                    <button type="button" onClick={() => setDevices((v) => Math.max(1, v - 1))} className="btn-icon h-9 w-9 border-0" aria-label="تقليل">
                      <Minus size={14} />
                    </button>
                    <span className="font-display tabular w-10 text-center text-lg font-black">{devices}</span>
                    <button type="button" onClick={() => setDevices((v) => Math.min(50, v + 1))} className="btn-icon h-9 w-9 border-0" aria-label="زيادة">
                      <Plus size={14} />
                    </button>
                  </div>
                  {[1, 2, 3, 5].map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setDevices(n)}
                      className={cn(
                        "tabular h-9 w-9 rounded-xl border text-xs font-bold transition-colors",
                        devices === n ? "border-[rgba(34,230,160,0.4)] bg-[rgba(34,230,160,0.12)] text-[var(--green)]" : "border-[var(--line)] text-[var(--muted)]"
                      )}
                    >
                      {n}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="font-display flex items-center gap-2 text-sm font-bold">
                  <Sparkles size={16} className="text-[var(--pink)]" /> عدد المفاتيح (دفعة)
                </h2>
                <p className="mt-0.5 text-xs text-[var(--faint)]">ولّد حتى 10 مفاتيح بنفس الإعدادات دفعة واحدة.</p>
                <div className="mt-3 flex items-center gap-2">
                  <div className="inline-flex items-center gap-2 rounded-2xl border border-[var(--line)] bg-[var(--input-bg)] p-1">
                    <button type="button" onClick={() => setBatchCount((v) => Math.max(1, v - 1))} className="btn-icon h-9 w-9 border-0" aria-label="تقليل الدفعة">
                      <Minus size={14} />
                    </button>
                    <span className="font-display tabular w-10 text-center text-lg font-black">{batchCount}</span>
                    <button type="button" onClick={() => setBatchCount((v) => Math.min(10, v + 1))} className="btn-icon h-9 w-9 border-0" aria-label="زيادة الدفعة">
                      <Plus size={14} />
                    </button>
                  </div>
                  {[1, 3, 5, 10].map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setBatchCount(n)}
                      className={cn(
                        "tabular h-9 w-9 rounded-xl border text-xs font-bold transition-colors",
                        batchCount === n ? "border-[rgba(255,45,149,0.4)] bg-[rgba(255,45,149,0.12)] text-[var(--pink)]" : "border-[var(--line)] text-[var(--muted)]"
                      )}
                    >
                      {n}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {validationError && <InlineAlert tone="danger">{validationError}</InlineAlert>}

          <div className="flex flex-wrap items-center gap-3">
            <button type="button" disabled={generating} onClick={() => void generate()} className="btn btn-primary btn-lg px-7">
              {generating ? <Spinner size={16} /> : <KeyRound size={16} />}
              {generating ? "جارٍ التوليد..." : batchCount > 1 ? `توليد ${batchCount} مفاتيح` : "توليد المفتاح الآن"}
            </button>
            <button
              type="button"
              onClick={() => {
                setTime(initialTime);
                setActivePreset("1d");
                setPages(["page-solve"]);
                setLevels("all");
                setDevices(1);
                setBatchCount(1);
                setValidationError("");
              }}
              className="btn btn-secondary btn-lg"
            >
              <RefreshCw size={15} /> إعادة الضبط
            </button>
          </div>
        </div>

        {/* Sticky Holographic Ticket Preview */}
        <aside className="space-y-4">
          <div className="sticky top-24 space-y-4">
            <div className="holo-pass p-5">
              <div className="relative z-[1]">
                <div className="flex items-center justify-between">
                  <span className="chip chip-cyan">
                    <Sparkles size={11} /> بطاقة المفتاح
                  </span>
                  <ShieldCheck size={16} className="text-[var(--green)]" />
                </div>
                <div className="mt-4 rounded-2xl border border-dashed border-[rgba(0,240,255,0.35)] bg-black/25 px-3 py-4 text-center">
                  <div className="text-[10px] text-[var(--faint)]">كود الوصول</div>
                  <div className="key-code mt-1.5 text-sm font-bold text-[var(--cyan)]">
                    {generatedCodes[0] || "XXXXX-XXXXX-XXXXX-XXXXX"}
                  </div>
                </div>
                <div className="mt-4 space-y-2.5 text-xs">
                  {[
                    { label: "المدة", value: formatShortDuration(durationMs), icon: TimerReset },
                    { label: "الصفحات", value: pages.length ? pages.map((id) => (id === "page-solve" ? "حل المنصة" : "Test")).join(" + ") : "—", icon: Layers3 },
                    { label: "المستويات", value: pages.includes("page-solve") ? (parsedLevels.normalized === "all" ? "الكل (1–42)" : parsedLevels.normalized || "—") : "—", icon: Gauge },
                    { label: "الأجهزة", value: `${devices} جهاز`, icon: UsersRound },
                    { label: "الكمية", value: `${batchCount} مفتاح`, icon: KeyRound },
                  ].map((row) => (
                    <div key={row.label} className="flex items-center gap-2 border-b border-[var(--line)] pb-2 last:border-0 last:pb-0">
                      <row.icon size={13} className="shrink-0 text-[var(--faint)]" />
                      <span className="text-[var(--faint)]">{row.label}</span>
                      <span className="mr-auto max-w-[150px] truncate font-bold">{row.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {recentKeys.length > 0 && (
              <div className="prism-card p-4">
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="text-xs font-bold">آخر المفاتيح المُنشأة</h3>
                  <button type="button" onClick={() => actions.navigate("keys-list")} className="text-[11px] font-semibold text-[var(--cyan)] hover:underline">
                    الكل
                  </button>
                </div>
                <div className="space-y-2">
                  {recentKeys.map((k) => (
                    <div key={k.code} className="flex items-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--input-bg)] px-2.5 py-2">
                      <KeyRound size={12} className="shrink-0 text-[var(--purple)]" />
                      <span className="key-code min-w-0 flex-1 truncate text-[11px] text-[var(--muted)]">{k.code}</span>
                      <CopyButton value={k.code} label="" className="h-7 w-7 px-0" onCopied={() => actions.toast("success", "تم النسخ.")} />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </aside>
      </div>

      {/* Generated Keys Modal */}
      <Modal
        open={generatedCodes.length > 0}
        onClose={() => setGeneratedCodes([])}
        title={generatedCodes.length > 1 ? `تم توليد ${generatedCodes.length} مفاتيح بنجاح` : "تم توليد المفتاح بنجاح"}
        description="انسخ المفاتيح الآن. تبدأ المدة عند أول تفعيل من العميل."
        icon={KeyRound}
        tone="success"
        size={generatedCodes.length > 1 ? "lg" : "md"}
        footer={
          <>
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => { setGeneratedCodes([]); actions.navigate("keys-list"); }}>
              إدارة المفاتيح <ArrowLeft size={13} />
            </button>
            {generatedCodes.length > 1 && (
              <button type="button" className="btn btn-secondary btn-sm" onClick={downloadTxt}>
                <Download size={13} /> تحميل TXT
              </button>
            )}
            <button type="button" className="btn btn-primary btn-sm" onClick={() => void copyAll()}>
              {copiedAll ? <Check size={14} /> : <Copy size={14} />}
              {copiedAll ? "تم النسخ" : generatedCodes.length > 1 ? "نسخ الكل" : "نسخ المفتاح"}
            </button>
          </>
        }
      >
        <div className="max-h-[260px] space-y-2 overflow-y-auto">
          {generatedCodes.map((code, idx) => (
            <div key={code} className="flex items-center justify-between gap-2 rounded-2xl border border-[rgba(34,230,160,0.28)] bg-[rgba(34,230,160,0.06)] px-3.5 py-3">
              <span className="tabular text-[11px] text-[var(--faint)]">#{idx + 1}</span>
              <span className="key-code select-all text-sm font-bold text-[var(--green)]">{code}</span>
              <CopyButton value={code} label="" className="h-7 w-7 px-0" onCopied={() => actions.toast("success", "تم نسخ المفتاح.")} />
            </div>
          ))}
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {[
            { label: "المدة", value: formatShortDuration(durationMs) },
            { label: "الأجهزة", value: `${devices}` },
            { label: "الصفحات", value: `${pages.length}` },
          ].map((r) => (
            <div key={r.label} className="inner-well p-2.5 text-center">
              <div className="text-[11px] text-[var(--faint)]">{r.label}</div>
              <div className="mt-0.5 text-xs font-bold">{r.value}</div>
            </div>
          ))}
        </div>
      </Modal>
    </>
  );
}
