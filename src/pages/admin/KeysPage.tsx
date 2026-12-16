import { useEffect, useMemo, useState } from "react";
import {
  ArrowUpDown,
  CalendarDays,
  Check,
  Clock3,
  Copy,
  Edit3,
  Gauge,
  KeyRound,
  Layers3,
  MessageCircle,
  Minus,
  Plus,
  ShieldCheck,
  Trash2,
  UsersRound,
  X,
} from "lucide-react";
import { useWorkspace } from "@/core/WorkspaceProvider";
import { CountUp, EmptyState, Modal, PageHeading, SearchInput, Spinner, SpotlightCard, StatusPill } from "@/components/shared/ui";
import {
  durationToMs,
  formatAllowedLevels,
  formatDate,
  formatDuration,
  formatRelative,
  formatShortDuration,
  getKeyStatus,
  msToDurationParts,
  progressPercent,
} from "@/utils/formatters";
import { cn } from "@/utils/cn";
import type { AccessKey, DeviceEntry, KeyStatus } from "@/core/types";

type Filter = "all" | KeyStatus;
type SortBy = "newest" | "expiry" | "devices";

interface EditForm {
  pages: string[];
  levels: string;
  deviceLimit: number;
  devices: DeviceEntry[];
  time: { years: number; months: number; days: number; hours: number; minutes: number; seconds: number };
}

function EditKeyModal({
  keyItem,
  open,
  onClose,
  onSave,
}: {
  keyItem: AccessKey | null;
  open: boolean;
  onClose: () => void;
  onSave: (updates: Partial<AccessKey>, removedEmails: string[]) => Promise<boolean>;
}) {
  const [form, setForm] = useState<EditForm | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!open || !keyItem) return;
    setForm({
      pages: [...(keyItem.pages || [])],
      levels: keyItem.allowedLevels || "all",
      deviceLimit: keyItem.deviceLimit,
      devices: [...(keyItem.devicesUsed || [])],
      time: msToDurationParts(keyItem.durationMs),
    });
    setError("");
    setLoading(false);
  }, [open, keyItem]);

  if (!open || !keyItem || !form) return null;
  const durationMs = durationToMs(form.time);

  const extendBy = (extraMs: number) => {
    setForm({ ...form, time: msToDurationParts(durationMs + extraMs) });
  };

  const save = async () => {
    setError("");
    if (!form.pages.length) return setError("اختر صفحة واحدة على الأقل.");
    if (durationMs < 10_000) return setError("المدة يجب ألا تقل عن 10 ثوانٍ.");
    if (form.deviceLimit < form.devices.length) return setError("لا يمكن تقليل الحد عن عدد الأجهزة المسجّلة حالياً.");
    setLoading(true);
    const updates: Partial<AccessKey> = {
      pages: form.pages,
      allowedLevels: form.levels.trim() || "all",
      deviceLimit: form.deviceLimit,
      devicesUsed: form.devices,
      durationMs,
    };
    if (keyItem.claimedAt) updates.expiry = keyItem.claimedAt + durationMs;
    const removed = (keyItem.devicesUsed || [])
      .filter((d) => !form.devices.some((e) => e.email === d.email))
      .map((d) => d.email);
    const ok = await onSave(updates, removed);
    setLoading(false);
    if (ok) onClose();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="تعديل المفتاح"
      description={keyItem.code}
      icon={Edit3}
      tone="info"
      size="lg"
      footer={
        <>
          <button type="button" className="btn btn-secondary btn-sm" onClick={onClose}>إلغاء</button>
          <button type="button" disabled={loading} className="btn btn-primary btn-sm" onClick={() => void save()}>
            {loading ? <Spinner size={14} /> : <Check size={14} />} حفظ التعديلات
          </button>
        </>
      }
    >
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-xs font-bold">عدد الأجهزة المسموحة</div>
            <div className="text-[11px] text-[var(--faint)]">{form.devices.length} مستخدم متصل حالياً</div>
          </div>
          <div className="inline-flex items-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--input-bg)] p-1">
            <button
              type="button"
              className="btn-icon h-8 w-8 border-0"
              onClick={() => setForm({ ...form, deviceLimit: Math.max(Math.max(1, form.devices.length), form.deviceLimit - 1) })}
              aria-label="تقليل"
            >
              <Minus size={13} />
            </button>
            <span className="font-display tabular w-9 text-center text-base font-black">{form.deviceLimit}</span>
            <button
              type="button"
              className="btn-icon h-8 w-8 border-0"
              onClick={() => setForm({ ...form, deviceLimit: Math.min(50, form.deviceLimit + 1) })}
              aria-label="زيادة"
            >
              <Plus size={13} />
            </button>
          </div>
        </div>

        <div>
          <label className="field-label">
            الأجهزة المتصلة
            <span className="text-[10px] font-normal text-[var(--faint)]">حذف جهاز يسحب وصوله فوراً</span>
          </label>
          <div className="inner-well max-h-36 space-y-1.5 overflow-y-auto p-2">
            {form.devices.length ? (
              form.devices.map((device) => (
                <div key={device.email} className="flex items-center gap-2.5 rounded-xl bg-[var(--surface-hover)] px-3 py-2">
                  <span className="avatar-prism h-7 w-7 rounded-lg text-[10px]">{device.username.slice(0, 1)}</span>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-xs font-semibold">{device.username}</div>
                    <div className="truncate text-[10px] text-[var(--faint)]" dir="ltr">{device.email}</div>
                  </div>
                  <button
                    type="button"
                    className="btn-icon h-7 w-7 border-0 text-[var(--danger)] hover:bg-[rgba(255,77,109,0.12)]"
                    onClick={() => setForm({ ...form, devices: form.devices.filter((e) => e.email !== device.email) })}
                    aria-label={`طرد ${device.username}`}
                  >
                    <X size={13} />
                  </button>
                </div>
              ))
            ) : (
              <div className="py-4 text-center text-xs text-[var(--faint)]">لا توجد أجهزة مسجّلة بعد.</div>
            )}
          </div>
        </div>

        <div>
          <label className="field-label">الصفحات المستهدفة</label>
          <div className="grid grid-cols-2 gap-2">
            {[
              { id: "page-solve", label: "حل المنصة" },
              { id: "page-test", label: "مساحة الاختبار (Test)" },
            ].map((pg) => {
              const selected = form.pages.includes(pg.id);
              return (
                <button
                  key={pg.id}
                  type="button"
                  onClick={() => setForm({ ...form, pages: selected ? form.pages.filter((i) => i !== pg.id) : [...form.pages, pg.id] })}
                  className={cn(
                    "flex items-center justify-between rounded-xl border px-3 py-2.5 text-xs font-semibold transition-colors",
                    selected ? "border-[rgba(168,85,247,0.4)] bg-[rgba(168,85,247,0.1)]" : "border-[var(--line)] text-[var(--muted)]"
                  )}
                >
                  {pg.label}
                  <span className={cn("grid h-4 w-4 place-items-center rounded border", selected ? "border-[var(--purple)] bg-[var(--purple)] text-white" : "border-[var(--line-strong)]")}>
                    {selected && <Check size={10} />}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <label className="field-label">المستويات المتاحة</label>
          <div className="field h-10">
            <span className="field-icon"><Gauge size={14} /></span>
            <input value={form.levels} onChange={(e) => setForm({ ...form, levels: e.target.value })} placeholder="all أو 1-20" className="text-left text-xs" dir="ltr" />
          </div>
          <div className="mt-2 flex gap-1.5">
            {["1-20", "21-42", "all"].map((v) => (
              <button key={v} type="button" onClick={() => setForm({ ...form, levels: v })} className="rounded-lg border border-[var(--line)] px-2.5 py-1 text-[11px] font-semibold text-[var(--muted)] hover:border-[var(--line-strong)] hover:text-[var(--text)]">
                {v === "all" ? "الكل" : v}
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="field-label">
            <span>مدة الصلاحية (من لحظة التفعيل)</span>
            <div className="flex gap-1">
              {[
                { label: "+1 يوم", ms: 86400000 },
                { label: "+7 أيام", ms: 7 * 86400000 },
                { label: "+30 يوم", ms: 30 * 86400000 },
              ].map((ext) => (
                <button
                  key={ext.label}
                  type="button"
                  onClick={() => extendBy(ext.ms)}
                  className="rounded-md border border-[rgba(0,240,255,0.3)] bg-[rgba(0,240,255,0.08)] px-2 py-0.5 text-[10px] font-bold text-[var(--cyan)] hover:bg-[rgba(0,240,255,0.16)]"
                >
                  {ext.label}
                </button>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
            {(
              [
                ["years", "سنة"],
                ["months", "شهر"],
                ["days", "يوم"],
                ["hours", "ساعة"],
                ["minutes", "دقيقة"],
                ["seconds", "ثانية"],
              ] as const
            ).map(([field, label]) => (
              <div key={field}>
                <label className="mb-1 block text-[10px] text-[var(--faint)]">{label}</label>
                <input
                  type="number"
                  min={0}
                  value={form.time[field]}
                  onChange={(e) => setForm({ ...form, time: { ...form.time, [field]: Math.max(0, Math.floor(Number(e.target.value) || 0)) } })}
                  className="tabular h-9 w-full rounded-lg border border-[var(--line)] bg-[var(--input-bg)] px-1 text-center text-xs font-bold outline-none focus:border-[rgba(0,240,255,0.45)]"
                  dir="ltr"
                />
              </div>
            ))}
          </div>
          <div className="mt-2 text-[11px] text-[var(--faint)]">
            المدة: <strong className="text-[var(--text)]">{formatShortDuration(durationMs)}</strong>
            {keyItem.claimedAt ? ` · ينتهي ${formatDate(keyItem.claimedAt + durationMs, true)}` : " · يبدأ عند أول تفعيل"}
          </div>
        </div>

        {error && <div className="rounded-xl border border-[rgba(255,77,109,0.28)] bg-[rgba(255,77,109,0.08)] px-3 py-2 text-xs text-[var(--danger)]">{error}</div>}
      </div>
    </Modal>
  );
}

export default function KeysPage() {
  const { keys, now, actions } = useWorkspace();
  const [filter, setFilter] = useState<Filter>("all");
  const [sortBy, setSortBy] = useState<SortBy>("newest");
  const [search, setSearch] = useState("");
  const [editKey, setEditKey] = useState<AccessKey | null>(null);
  const [deleteKey, setDeleteKey] = useState<AccessKey | null>(null);
  const [cleanOpen, setCleanOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const counts = useMemo(
    () => ({
      all: keys.length,
      active: keys.filter((k) => getKeyStatus(k, now) === "active").length,
      pending: keys.filter((k) => getKeyStatus(k, now) === "pending").length,
      expired: keys.filter((k) => getKeyStatus(k, now) === "expired").length,
    }),
    [keys, now]
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return [...keys]
      .filter((k) => filter === "all" || getKeyStatus(k, now) === filter)
      .filter((k) => {
        if (!q) return true;
        if (k.code.toLowerCase().includes(q)) return true;
        return (k.devicesUsed || []).some((d) => d.username.toLowerCase().includes(q) || d.email.toLowerCase().includes(q));
      })
      .sort((a, b) => {
        if (sortBy === "expiry") return (a.expiry ?? Number.MAX_SAFE_INTEGER) - (b.expiry ?? Number.MAX_SAFE_INTEGER);
        if (sortBy === "devices") return (b.devicesUsed?.length || 0) - (a.devicesUsed?.length || 0);
        return b.createdAt - a.createdAt;
      });
  }, [keys, filter, search, sortBy, now]);

  const copyCode = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(code);
      actions.toast("success", "تم نسخ كود المفتاح.");
      window.setTimeout(() => setCopiedCode(null), 1500);
    } catch {
      actions.toast("error", "تعذّر النسخ.");
    }
  };

  const copyShareMessage = async (key: AccessKey) => {
    const text = [
      "مرحباً بك في Neon Cloud ⚡",
      `مفتاح الوصول الخاص بك: ${key.code}`,
      `المدة: ${formatShortDuration(key.durationMs)} (تبدأ من لحظة التفعيل)`,
      `عدد الأجهزة: ${key.deviceLimit}`,
      `المستويات: ${formatAllowedLevels(key.allowedLevels)}`,
      "سجّل الدخول ثم افتح صفحة «تفعيل المفتاح» والصق الكود.",
    ].join("\n");
    try {
      await navigator.clipboard.writeText(text);
      actions.toast("success", "تم نسخ رسالة تسليم المفتاح للعميل.");
    } catch {
      actions.toast("error", "تعذّر النسخ.");
    }
  };

  return (
    <>
      <PageHeading
        eyebrow="إدارة المنصة"
        title="المفاتيح والصلاحيات"
        description="راقب المفاتيح النشطة، المعلّقة، والمنتهية مع عدّاد مباشر."
        actions={
          <>
            {counts.expired > 0 && (
              <button type="button" className="btn btn-danger btn-sm h-9" onClick={() => setCleanOpen(true)}>
                <Trash2 size={13} /> تنظيف المنتهية ({counts.expired})
              </button>
            )}
            <button type="button" onClick={() => actions.navigate("generate-key")} className="btn btn-primary btn-sm h-9">
              <Plus size={14} /> مفتاح جديد
            </button>
          </>
        }
      />

      <div className="stagger-grid mb-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { label: "إجمالي المفاتيح", value: counts.all, icon: KeyRound, accent: "cyan" as const, cls: "text-[var(--cyan)] bg-[rgba(0,240,255,0.1)]" },
          { label: "نشطة الآن", value: counts.active, icon: ShieldCheck, accent: "green" as const, cls: "text-[var(--green)] bg-[rgba(34,230,160,0.1)]" },
          { label: "بانتظار التفعيل", value: counts.pending, icon: Clock3, accent: "purple" as const, cls: "text-[var(--purple)] bg-[rgba(168,85,247,0.12)]" },
          { label: "منتهية", value: counts.expired, icon: CalendarDays, accent: "pink" as const, cls: "text-[var(--pink)] bg-[rgba(255,45,149,0.11)]" },
        ].map((stat) => (
          <SpotlightCard key={stat.label} accent={stat.accent} className="p-4">
            <div className="flex items-center gap-3">
              <span className={cn("grid h-10 w-10 place-items-center rounded-xl", stat.cls)}>
                <stat.icon size={17} />
              </span>
              <div>
                <div className="font-display text-xl font-black leading-none"><CountUp value={stat.value} /></div>
                <div className="mt-1 text-xs text-[var(--faint)]">{stat.label}</div>
              </div>
            </div>
          </SpotlightCard>
        ))}
      </div>

      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {(
            [
              { id: "all", label: "الكل", count: counts.all },
              { id: "active", label: "نشطة", count: counts.active },
              { id: "pending", label: "معلّقة", count: counts.pending },
              { id: "expired", label: "منتهية", count: counts.expired },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={cn(
                "inline-flex h-9 items-center gap-1.5 rounded-xl border px-3 text-xs font-semibold transition-all",
                filter === tab.id
                  ? "border-[rgba(168,85,247,0.4)] bg-[rgba(168,85,247,0.12)] text-[var(--text)]"
                  : "border-transparent text-[var(--muted)] hover:bg-[var(--surface-hover)] hover:text-[var(--text)]"
              )}
            >
              {tab.label}
              <span className="tabular rounded-full bg-white/10 px-1.5 py-0.5 text-[10px]">{tab.count}</span>
            </button>
          ))}
        </div>

        <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto">
          <div className="field h-10 w-auto min-w-[148px]">
            <span className="field-icon"><ArrowUpDown size={13} /></span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortBy)}
              aria-label="ترتيب المفاتيح"
              className="cursor-pointer appearance-none pl-4 pr-9 text-xs font-semibold"
            >
              <option value="newest" className="bg-[#0c0d16] text-white">الأحدث أولاً</option>
              <option value="expiry" className="bg-[#0c0d16] text-white">الأقرب انتهاءً</option>
              <option value="devices" className="bg-[#0c0d16] text-white">الأكثر أجهزة</option>
            </select>
          </div>
          <SearchInput value={search} onChange={setSearch} placeholder="ابحث بالكود أو العضو..." className="flex-1 sm:w-[240px]" />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="prism-card">
          <EmptyState
            icon={KeyRound}
            title={search ? "لا توجد مفاتيح مطابقة" : "لا توجد مفاتيح هنا"}
            description={search ? "جرّب البحث بكود أو اسم آخر." : "ابدأ بتوليد أول مفتاح وصول وحدّد صلاحياته."}
            action={<button type="button" className="btn btn-primary btn-sm" onClick={() => actions.navigate("generate-key")}><Plus size={14} /> توليد مفتاح</button>}
          />
        </div>
      ) : (
        <div className="stagger-grid grid gap-3.5 xl:grid-cols-2">
          {filtered.map((key) => {
            const status = getKeyStatus(key, now);
            const remaining = key.expiry ? Math.max(0, key.expiry - now) : 0;
            const progress = progressPercent(key.expiry, key.durationMs, now);
            return (
              <article key={key.code} className="prism-card prism-card-interactive overflow-hidden p-5">
                <div
                  className="absolute inset-x-0 top-0 h-[2.5px]"
                  style={{
                    background:
                      status === "active"
                        ? "linear-gradient(90deg, var(--cyan), var(--green))"
                        : status === "expired"
                          ? "var(--danger)"
                          : "linear-gradient(90deg, var(--purple), var(--pink))",
                  }}
                />
                <div className="flex flex-wrap items-start justify-between gap-2.5">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="key-code truncate text-sm font-bold text-[var(--cyan)]">{key.code}</span>
                      <button
                        type="button"
                        onClick={() => void copyCode(key.code)}
                        className="grid h-6 w-6 shrink-0 place-items-center rounded-md text-[var(--faint)] transition-colors hover:bg-[var(--surface-hover)] hover:text-[var(--text)]"
                        title="نسخ الكود"
                      >
                        {copiedCode === key.code ? <Check size={12} className="text-[var(--green)]" /> : <Copy size={12} />}
                      </button>
                    </div>
                    <div className="mt-1 flex flex-wrap items-center gap-2 text-[11px] text-[var(--faint)]">
                      <span className="inline-flex items-center gap-1"><CalendarDays size={11} /> {formatDate(key.createdAt, true)}</span>
                      <span>·</span>
                      <span>{key.claimedAt ? `فُعّل ${formatRelative(key.claimedAt)}` : "لم يُفعّل بعد"}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <StatusPill status={status} />
                    <button type="button" className="btn-icon h-8 w-8 text-[var(--green)]" onClick={() => void copyShareMessage(key)} title="نسخ رسالة تسليم للعميل">
                      <MessageCircle size={14} />
                    </button>
                    <button type="button" className="btn-icon h-8 w-8" onClick={() => setEditKey(key)} title="تعديل">
                      <Edit3 size={14} />
                    </button>
                    <button type="button" className="btn-icon h-8 w-8 text-[var(--danger)]" onClick={() => setDeleteKey(key)} title="حذف">
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-3 gap-2">
                  <div className="inner-well px-3 py-2">
                    <div className="flex items-center gap-1 text-[10px] text-[var(--faint)]"><Layers3 size={10} /> الصفحات</div>
                    <div className="mt-0.5 truncate text-xs font-bold">{key.pages.map((p) => (p === "page-solve" ? "المنصة" : "Test")).join(" + ")}</div>
                  </div>
                  <div className="inner-well px-3 py-2">
                    <div className="flex items-center gap-1 text-[10px] text-[var(--faint)]"><Gauge size={10} /> المستويات</div>
                    <div className="mt-0.5 truncate text-xs font-bold">{key.allowedLevels === "all" ? "الكل" : key.allowedLevels}</div>
                  </div>
                  <div className="inner-well px-3 py-2">
                    <div className="flex items-center gap-1 text-[10px] text-[var(--faint)]"><Clock3 size={10} /> المدة</div>
                    <div className="mt-0.5 truncate text-xs font-bold">{formatShortDuration(key.durationMs)}</div>
                  </div>
                </div>

                <div className="mt-3.5 flex flex-wrap items-center gap-2.5">
                  <UsersRound size={13} className="text-[var(--faint)]" />
                  <div className="flex -space-x-1.5 space-x-reverse">
                    {(key.devicesUsed || []).slice(0, 5).map((d) => (
                      <span key={d.email} className="avatar-prism h-6 w-6 rounded-full border-2 border-[var(--surface-solid)] text-[9px]" title={`${d.username} (${d.email})`}>
                        {d.username.slice(0, 1)}
                      </span>
                    ))}
                  </div>
                  <span className="tabular text-xs text-[var(--muted)]">
                    <bdi dir="ltr">{key.devicesUsed?.length || 0} / {key.deviceLimit}</bdi> جهاز
                  </span>
                  {status === "active" && (
                    <span className="key-code mr-auto rounded-lg border border-[rgba(34,230,160,0.24)] bg-[rgba(34,230,160,0.08)] px-2 py-0.5 text-xs font-bold text-[var(--green)]">
                      {formatDuration(remaining)}
                    </span>
                  )}
                  {status === "expired" && (
                    <span className="mr-auto text-xs font-semibold text-[var(--danger)]">{formatRelative(key.expiry)}</span>
                  )}
                </div>

                <div className="progress-track mt-2.5 h-1">
                  <div
                    className="progress-fill"
                    style={{
                      width: `${status === "pending" ? 100 : Math.max(2, progress)}%`,
                      ...(status === "expired" ? { background: "var(--danger)" } : status === "pending" ? { background: "rgba(168,85,247,0.45)" } : {}),
                    }}
                  />
                </div>
              </article>
            );
          })}
        </div>
      )}

      <EditKeyModal
        keyItem={editKey}
        open={Boolean(editKey)}
        onClose={() => setEditKey(null)}
        onSave={async (updates, removed) => {
          if (!editKey) return false;
          const ok = await actions.updateKey(editKey.code, updates);
          if (ok && removed.length) actions.toast("info", `تم سحب الوصول من ${removed.length} جهاز.`);
          return ok;
        }}
      />

      <Modal
        open={Boolean(deleteKey)}
        onClose={() => setDeleteKey(null)}
        title="حذف المفتاح؟"
        description="سيتم إلغاء المفتاح فوراً وطرد جميع المستخدمين المرتبطين به."
        icon={Trash2}
        tone="danger"
        footer={
          <>
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => setDeleteKey(null)}>إلغاء</button>
            <button
              type="button"
              disabled={busy}
              className="btn btn-danger btn-sm"
              onClick={async () => {
                if (!deleteKey) return;
                setBusy(true);
                const ok = await actions.deleteKey(deleteKey.code);
                setBusy(false);
                if (ok) setDeleteKey(null);
              }}
            >
              {busy ? <Spinner size={14} /> : <Trash2 size={14} />} نعم، احذف
            </button>
          </>
        }
      >
        {deleteKey && (
          <div className="space-y-2.5">
            <div className="inner-well p-3 text-center">
              <span className="key-code text-sm font-bold text-[var(--cyan)]">{deleteKey.code}</span>
            </div>
            <p className="text-xs text-[var(--danger)]">
              سيُفقد الوصول فوراً لـ {deleteKey.devicesUsed?.length || 0} مستخدم.
            </p>
          </div>
        )}
      </Modal>

      <Modal
        open={cleanOpen}
        onClose={() => setCleanOpen(false)}
        title="تنظيف المفاتيح المنتهية؟"
        description={`سيتم حذف ${counts.expired} مفتاح منتهي الصلاحية دفعة واحدة.`}
        icon={Trash2}
        tone="warning"
        footer={
          <>
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => setCleanOpen(false)}>إلغاء</button>
            <button
              type="button"
              disabled={busy}
              className="btn btn-danger btn-sm"
              onClick={async () => {
                setBusy(true);
                await actions.deleteExpiredKeys();
                setBusy(false);
                setCleanOpen(false);
              }}
            >
              {busy ? <Spinner size={14} /> : <Trash2 size={14} />} حذف المنتهية
            </button>
          </>
        }
      />
    </>
  );
}
