import { useMemo, useState } from "react";
import {
  Activity,
  CalendarDays,
  CheckCircle2,
  Clock3,
  Download,
  FileClock,
  FileSpreadsheet,
  KeyRound,
  LogIn,
  Search,
  ShieldAlert,
  ShieldBan,
  UserPlus,
  Zap,
} from "lucide-react";
import { useWorkspace } from "@/core/WorkspaceProvider";
import { CountUp, EmptyState, PageHeading, SearchInput, SpotlightCard } from "@/components/shared/ui";
import { formatDate } from "@/utils/formatters";
import { cn } from "@/utils/cn";
import { downloadCsv } from "@/services/export";
import type { LogEntry } from "@/core/types";

function metaForAction(action: string) {
  if (action.includes("حظر")) return { icon: ShieldBan, cls: "text-[var(--danger)] bg-[rgba(255,77,109,0.1)] border-[rgba(255,77,109,0.24)]" };
  if (action.includes("مفتاح")) return { icon: KeyRound, cls: "text-[var(--purple)] bg-[rgba(168,85,247,0.12)] border-[rgba(168,85,247,0.26)]" };
  if (action.includes("دخول")) return { icon: LogIn, cls: "text-[var(--cyan)] bg-[rgba(0,240,255,0.1)] border-[rgba(0,240,255,0.24)]" };
  if (action.includes("حساب")) return { icon: UserPlus, cls: "text-[var(--pink)] bg-[rgba(255,45,149,0.1)] border-[rgba(255,45,149,0.24)]" };
  if (action.includes("إشعار")) return { icon: Zap, cls: "text-[var(--amber)] bg-[rgba(255,191,92,0.1)] border-[rgba(255,191,92,0.24)]" };
  return { icon: Activity, cls: "text-[var(--green)] bg-[rgba(34,230,160,0.1)] border-[rgba(34,230,160,0.24)]" };
}

function dayLabel(timestamp: number) {
  const day = new Date(timestamp);
  day.setHours(0, 0, 0, 0);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const diff = Math.round((today.getTime() - day.getTime()) / 86400000);
  if (diff === 0) return "اليوم";
  if (diff === 1) return "أمس";
  return formatDate(timestamp);
}

export default function LogsPage() {
  const { logs, actions } = useWorkspace();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [exporting, setExporting] = useState(false);

  const categories = useMemo(() => ["all", ...Array.from(new Set(logs.map((l) => l.action)))].slice(0, 8), [logs]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return [...logs]
      .filter((l) => category === "all" || l.action === category)
      .filter((l) => !q || l.action.toLowerCase().includes(q) || l.details.toLowerCase().includes(q) || l.by.toLowerCase().includes(q))
      .sort((a, b) => b.timestamp - a.timestamp)
      .slice(0, 80);
  }, [logs, search, category]);

  const grouped = useMemo(() => {
    const map = new Map<string, LogEntry[]>();
    filtered.forEach((log) => {
      const key = dayLabel(log.timestamp);
      map.set(key, [...(map.get(key) || []), log]);
    });
    return Array.from(map.entries());
  }, [filtered]);

  const exportCsv = () => {
    downloadCsv(
      `neon-logs-${Date.now()}.csv`,
      ["الإجراء", "التفاصيل", "بواسطة", "الوقت"],
      filtered.map((l) => [l.action, l.details, l.by, new Date(l.timestamp).toISOString()])
    );
    actions.toast("success", "تم تصدير السجل بصيغة CSV.");
  };

  return (
    <>
      <PageHeading
        eyebrow="الرقابة والتدقيق"
        title="سجل العمليات"
        description="سجل لحظي غير قابل للتعديل لكل حركة على المنصة."
        actions={
          <>
            <button type="button" className="btn btn-secondary btn-sm h-9" onClick={exportCsv}>
              <FileSpreadsheet size={14} /> تصدير CSV
            </button>
            <button
              type="button"
              disabled={exporting}
              className="btn btn-primary btn-sm h-9"
              onClick={async () => {
                setExporting(true);
                await actions.downloadBackup();
                setExporting(false);
              }}
            >
              <Download size={14} /> نسخة احتياطية JSON
            </button>
          </>
        }
      />

      <div className="stagger-grid mb-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[
          { label: "إجمالي العمليات", value: logs.length, icon: FileClock, accent: "cyan" as const, cls: "text-[var(--cyan)] bg-[rgba(0,240,255,0.1)]" },
          { label: "عمليات اليوم", value: logs.filter((l) => Date.now() - l.timestamp < 86400000).length, icon: Clock3, accent: "purple" as const, cls: "text-[var(--purple)] bg-[rgba(168,85,247,0.12)]" },
          { label: "منفّذون فريدون", value: new Set(logs.map((l) => l.by)).size, icon: CheckCircle2, accent: "green" as const, cls: "text-[var(--green)] bg-[rgba(34,230,160,0.1)]" },
          { label: "إجراءات أمنية", value: logs.filter((l) => /حظر|طرد|حذف/.test(l.action)).length, icon: ShieldAlert, accent: "pink" as const, cls: "text-[var(--pink)] bg-[rgba(255,45,149,0.11)]" },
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

      <section className="prism-card">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--line)] p-4">
          <div className="flex flex-wrap gap-1.5">
            {categories.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setCategory(item)}
                className={cn(
                  "h-8 rounded-xl border px-3 text-xs font-semibold transition-colors",
                  category === item
                    ? "border-[rgba(0,240,255,0.35)] bg-[rgba(0,240,255,0.1)] text-[var(--cyan)]"
                    : "border-transparent text-[var(--muted)] hover:bg-[var(--surface-hover)] hover:text-[var(--text)]"
                )}
              >
                {item === "all" ? "الكل" : item}
              </button>
            ))}
          </div>
          <SearchInput value={search} onChange={setSearch} placeholder="ابحث في السجل..." className="sm:w-[250px]" />
        </div>

        {grouped.length === 0 ? (
          <EmptyState
            icon={Search}
            title="لا توجد سجلات مطابقة"
            description="جرّب تغيير كلمة البحث أو الفئة."
            action={<button type="button" className="btn btn-secondary btn-sm" onClick={() => { setSearch(""); setCategory("all"); }}>مسح الفلاتر</button>}
          />
        ) : (
          <div className="space-y-6 p-5">
            {grouped.map(([label, entries]) => (
              <div key={label}>
                <div className="mb-3 flex items-center gap-2.5">
                  <span className="chip chip-purple">
                    <CalendarDays size={12} /> {label}
                  </span>
                  <div className="h-px flex-1 bg-[var(--line)]" />
                  <span className="tabular text-[11px] text-[var(--faint)]">{entries.length} عملية</span>
                </div>
                <div className="relative space-y-2.5 before:absolute before:bottom-3 before:right-[18px] before:top-3 before:w-px before:bg-gradient-to-b before:from-[var(--cyan)]/40 before:via-[var(--purple)]/30 before:to-transparent">
                  {entries.map((log) => {
                    const meta = metaForAction(log.action);
                    return (
                      <article key={log.id} className="relative flex items-start gap-3">
                        <span className={cn("relative z-10 grid h-9 w-9 shrink-0 place-items-center rounded-xl border", meta.cls)}>
                          <meta.icon size={15} />
                        </span>
                        <div className="min-w-0 flex-1 rounded-2xl border border-[var(--line)] bg-[var(--input-bg)] px-4 py-3 transition-colors hover:border-[var(--line-strong)]">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="text-xs font-bold">{log.action}</span>
                            <span className="key-code text-[11px] text-[var(--faint)]">
                              {new Intl.DateTimeFormat("en-US", { hour: "2-digit", minute: "2-digit", hour12: false }).format(new Date(log.timestamp))}
                            </span>
                          </div>
                          <p className="mt-1 break-words text-xs leading-6 text-[var(--muted)]">{log.details}</p>
                          <div className="mt-1.5 flex items-center gap-1.5 text-[11px] text-[var(--faint)]">
                            <span className="avatar-prism h-4 w-4 rounded-full text-[8px]">{log.by.slice(0, 1)}</span>
                            بواسطة {log.by}
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
