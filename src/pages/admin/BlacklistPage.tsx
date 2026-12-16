import { useMemo, useState } from "react";
import {
  Ban,
  CalendarDays,
  Copy,
  Fingerprint,
  LockKeyhole,
  RotateCcw,
  Search,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  UserRound,
} from "lucide-react";
import { useWorkspace } from "@/core/WorkspaceProvider";
import { EmptyState, Modal, PageHeading, SearchInput, Spinner } from "@/components/shared/ui";
import { formatDate, formatRelative } from "@/utils/formatters";
import type { BlacklistEntry } from "@/core/types";

export default function BlacklistPage() {
  const { blacklist, actions } = useWorkspace();
  const [search, setSearch] = useState("");
  const [target, setTarget] = useState<BlacklistEntry | null>(null);
  const [busy, setBusy] = useState(false);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return [...blacklist]
      .filter(
        (e) =>
          !q ||
          e.username.toLowerCase().includes(q) ||
          e.email.toLowerCase().includes(q) ||
          e.deviceId?.toLowerCase().includes(q)
      )
      .sort((a, b) => b.bannedAt - a.bannedAt);
  }, [blacklist, search]);

  return (
    <>
      <PageHeading
        eyebrow="الحماية والتحكم"
        title="القائمة السوداء"
        description="الأجهزة والحسابات المحظورة من الوصول إلى البوابة."
        actions={
          <span className="chip chip-danger h-9 rounded-xl px-3">
            <ShieldAlert size={13} /> {blacklist.length} جهاز محظور
          </span>
        }
      />

      <div className="mb-5 grid gap-3.5 md:grid-cols-[1fr_280px]">
        <div className="flex items-start gap-3.5 rounded-2xl border border-[rgba(255,191,92,0.24)] bg-[rgba(255,191,92,0.06)] p-4">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-[rgba(255,191,92,0.28)] bg-[rgba(255,191,92,0.1)] text-[var(--amber)]">
            <ShieldAlert size={18} />
          </span>
          <div>
            <h3 className="text-xs font-bold">الحظر مرتبط ببصمة الجهاز</h3>
            <p className="mt-1 text-xs leading-6 text-[var(--muted)]">
              يُمنع الحساب المحظور من التسجيل أو الدخول من نفس الجهاز. إلغاء الحظر يعيد الوصول بعد التحقق من الحساب.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="prism-card flex flex-col justify-center p-4">
            <span className="text-[11px] text-[var(--faint)]">آخر 30 يوماً</span>
            <span className="font-display tabular mt-1 text-2xl font-black">
              {blacklist.filter((e) => Date.now() - e.bannedAt < 2592000000).length}
            </span>
          </div>
          <div className="prism-card flex flex-col justify-center p-4">
            <span className="text-[11px] text-[var(--faint)]">الحماية</span>
            <span className="mt-1 inline-flex items-center gap-1.5 text-xs font-bold text-[var(--green)]">
              <ShieldCheck size={14} /> نشطة
            </span>
          </div>
        </div>
      </div>

      <div className="prism-card">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--line)] p-4">
          <div>
            <h2 className="font-display text-sm font-bold">الأجهزة المحظورة</h2>
            <p className="mt-0.5 text-xs text-[var(--faint)]">مرتّبة من الأحدث للأقدم</p>
          </div>
          <SearchInput value={search} onChange={setSearch} placeholder="ابحث بالاسم أو البصمة..." className="sm:w-[260px]" />
        </div>

        {filtered.length === 0 ? (
          <EmptyState
            icon={search ? Search : ShieldCheck}
            title={search ? "لا توجد نتائج مطابقة" : "القائمة نظيفة"}
            description={search ? "لم نعثر على جهاز أو حساب بهذا الوصف." : "لا توجد أجهزة محظورة حالياً. كل شيء آمن."}
            action={
              search ? (
                <button type="button" className="btn btn-secondary btn-sm" onClick={() => setSearch("")}>
                  مسح البحث
                </button>
              ) : (
                <span className="chip chip-green">
                  <Sparkles size={11} /> لا توجد تهديدات
                </span>
              )
            }
          />
        ) : (
          <div className="stagger-grid space-y-2.5 p-4">
            {filtered.map((entry) => (
              <article
                key={entry.id}
                className="flex flex-wrap items-center gap-3.5 rounded-2xl border border-[var(--line)] bg-[var(--input-bg)] p-3.5 transition-colors hover:border-[rgba(255,77,109,0.28)]"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-[rgba(255,77,109,0.26)] bg-[rgba(255,77,109,0.09)] text-[var(--danger)]">
                  <Ban size={17} />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold">{entry.username}</span>
                    <span className="chip chip-danger py-0 text-[10px]">محظور</span>
                  </div>
                  <div className="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-[11px] text-[var(--faint)]">
                    <span dir="ltr">{entry.email}</span>
                    <span>·</span>
                    <span className="inline-flex items-center gap-1">
                      <CalendarDays size={10} /> {formatDate(entry.bannedAt, true)}
                    </span>
                    <span>·</span>
                    <span>{formatRelative(entry.bannedAt)}</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(entry.deviceId || entry.id);
                      actions.toast("success", "تم نسخ بصمة الجهاز.");
                    } catch {
                      /* ignore */
                    }
                  }}
                  className="hidden items-center gap-1.5 rounded-xl border border-[var(--line)] bg-black/20 px-2.5 py-1.5 text-[11px] text-[var(--faint)] transition-colors hover:text-[var(--cyan)] sm:inline-flex"
                  title="نسخ بصمة الجهاز"
                >
                  <Fingerprint size={12} />
                  <span className="key-code max-w-[110px] truncate">{entry.deviceId || entry.id}</span>
                  <Copy size={10} />
                </button>
                <button type="button" className="btn btn-secondary btn-sm" onClick={() => setTarget(entry)}>
                  <RotateCcw size={13} /> إلغاء الحظر
                </button>
              </article>
            ))}
          </div>
        )}

        <div className="flex items-center justify-between border-t border-[var(--line)] px-4 py-3 text-[11px] text-[var(--faint)]">
          <span>يُفحص الحظر تلقائياً عند كل تسجيل ودخول.</span>
          <span className="inline-flex items-center gap-1"><LockKeyhole size={11} /> محمي بقواعد Firestore</span>
        </div>
      </div>

      <Modal
        open={Boolean(target)}
        onClose={() => setTarget(null)}
        title="إلغاء حظر الجهاز؟"
        description="سيتمكن الحساب من الدخول عبر هذا الجهاز مجدداً."
        icon={RotateCcw}
        tone="warning"
        footer={
          <>
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => setTarget(null)}>إلغاء</button>
            <button
              type="button"
              disabled={busy}
              className="btn btn-primary btn-sm"
              onClick={async () => {
                if (!target) return;
                setBusy(true);
                const ok = await actions.unbanDevice(target);
                setBusy(false);
                if (ok) setTarget(null);
              }}
            >
              {busy ? <Spinner size={14} /> : <ShieldCheck size={14} />} نعم، ألغِ الحظر
            </button>
          </>
        }
      >
        {target && (
          <div className="inner-well flex items-center gap-3 p-3">
            <UserRound size={17} className="text-[var(--muted)]" />
            <div className="min-w-0 flex-1">
              <div className="truncate text-xs font-bold">{target.username}</div>
              <div className="truncate text-[11px] text-[var(--faint)]" dir="ltr">{target.email}</div>
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}
