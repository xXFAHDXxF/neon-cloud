import { useEffect, useMemo, useRef, useState } from "react";
import {
  Ban,
  CheckCircle2,
  ChevronDown,
  Copy,
  Download,
  KeyRound,
  LayoutGrid,
  List,
  Mail,
  MessageSquare,
  MoreVertical,
  Search,
  ShieldAlert,
  ShieldCheck,
  Trash2,
  UserRound,
  UsersRound,
  Wifi,
  WifiOff,
} from "lucide-react";
import { useWorkspace } from "@/core/WorkspaceProvider";
import { Avatar, CountUp, EmptyState, Modal, PageHeading, SearchInput, Spinner, SpotlightCard, StatusPill } from "@/components/shared/ui";
import { formatDate, formatRelative, getKeyStatus } from "@/utils/formatters";
import { ADMIN_EMAIL } from "@/config/firebase";
import { cn } from "@/utils/cn";
import { downloadCsv } from "@/services/export";
import type { Profile } from "@/core/types";

type Filter = "all" | "online" | "offline" | "banned";
type ViewMode = "table" | "grid";

export default function AccountsPage() {
  const { accounts, keys, now, actions } = useWorkspace();
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const [view, setView] = useState<ViewMode>("table");
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [visibleCount, setVisibleCount] = useState(12);
  const [messageAccount, setMessageAccount] = useState<Profile | null>(null);
  const [banTarget, setBanTarget] = useState<Profile | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Profile | null>(null);
  const [messageText, setMessageText] = useState("");
  const [banReason, setBanReason] = useState("");
  const [busy, setBusy] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const close = (event: MouseEvent) => {
      if (!menuRef.current?.contains(event.target as Node)) setOpenMenu(null);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  const members = useMemo(
    () => accounts.filter((a) => a.email?.toLowerCase() !== ADMIN_EMAIL),
    [accounts]
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return members
      .filter((a) => {
        if (filter === "online") return Boolean(a.isOnline);
        if (filter === "offline") return !a.isOnline && !a.isBanned;
        if (filter === "banned") return Boolean(a.isBanned);
        return true;
      })
      .filter((a) => !q || a.username.toLowerCase().includes(q) || a.email.toLowerCase().includes(q))
      .sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
  }, [members, filter, search]);

  const onlineCount = members.filter((a) => a.isOnline).length;
  const banCount = members.filter((a) => a.isBanned).length;

  const activeAccess = (account: Profile) => {
    const key = keys.find((entry) => entry.code === account.activeKeyCode);
    return key && getKeyStatus(key, now) === "active" ? key : null;
  };

  const exportAccounts = () => {
    downloadCsv(
      `neon-members-${Date.now()}.csv`,
      ["الاسم", "البريد الإلكتروني", "الحالة", "المفتاح", "تاريخ الانضمام"],
      filtered.map((a) => [
        a.username,
        a.email,
        a.isBanned ? "محظور" : a.isOnline ? "متصل" : "غير متصل",
        a.activeKeyCode || "—",
        new Date(a.createdAt || Date.now()).toLocaleDateString("ar-EG-u-nu-latn"),
      ])
    );
    actions.toast("success", "تم تصدير قائمة الأعضاء بنجاح.");
  };

  const filterOptions: { id: Filter; label: string; icon: typeof UsersRound; count?: number }[] = [
    { id: "all", label: "الكل", icon: UsersRound, count: members.length },
    { id: "online", label: "متصل", icon: Wifi, count: onlineCount },
    { id: "offline", label: "غير متصل", icon: WifiOff },
    { id: "banned", label: "محظور", icon: Ban, count: banCount || undefined },
  ];

  const copyEmail = async (email: string) => {
    try {
      await navigator.clipboard.writeText(email);
      actions.toast("success", "تم نسخ البريد الإلكتروني.");
    } catch {
      actions.toast("error", "تعذّر النسخ.");
    }
  };

  return (
    <>
      <PageHeading
        eyebrow="إدارة المنصة"
        title="إدارة الحسابات"
        description="راقب جميع الأعضاء، حالة الاتصال، والمفاتيح المفعّلة."
        actions={
          <button type="button" className="btn btn-secondary btn-sm h-9" onClick={exportAccounts}>
            <Download size={14} /> تصدير CSV
          </button>
        }
      />

      <div className="stagger-grid mb-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { label: "إجمالي الأعضاء", value: members.length, icon: UsersRound, accent: "cyan" as const, cls: "text-[var(--cyan)] bg-[rgba(0,240,255,0.1)]" },
          { label: "متصل الآن", value: onlineCount, icon: Wifi, accent: "green" as const, cls: "text-[var(--green)] bg-[rgba(34,230,160,0.1)]" },
          { label: "وصول نشط", value: members.filter((a) => Boolean(activeAccess(a))).length, icon: KeyRound, accent: "purple" as const, cls: "text-[var(--purple)] bg-[rgba(168,85,247,0.12)]" },
          { label: "محظورون", value: banCount, icon: Ban, accent: "pink" as const, cls: "text-[var(--pink)] bg-[rgba(255,45,149,0.11)]" },
        ].map((stat) => (
          <SpotlightCard key={stat.label} accent={stat.accent} className="p-4">
            <div className="flex items-center gap-3">
              <span className={cn("grid h-10 w-10 shrink-0 place-items-center rounded-xl", stat.cls)}>
                <stat.icon size={17} />
              </span>
              <div>
                <div className="font-display text-xl font-black leading-none">
                  <CountUp value={stat.value} />
                </div>
                <div className="mt-1 text-xs text-[var(--faint)]">{stat.label}</div>
              </div>
            </div>
          </SpotlightCard>
        ))}
      </div>

      <div className="prism-card overflow-visible">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--line)] p-4">
          <div className="flex flex-wrap items-center gap-1.5">
            {filterOptions.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  setFilter(opt.id);
                  setVisibleCount(12);
                }}
                className={cn(
                  "inline-flex h-9 items-center gap-1.5 rounded-xl border px-3 text-xs font-semibold transition-all",
                  filter === opt.id
                    ? "border-[rgba(0,240,255,0.34)] bg-[rgba(0,240,255,0.1)] text-[var(--cyan)]"
                    : "border-transparent text-[var(--muted)] hover:bg-[var(--surface-hover)] hover:text-[var(--text)]"
                )}
              >
                <opt.icon size={13} />
                {opt.label}
                {opt.count !== undefined && opt.count > 0 && (
                  <span className="tabular rounded-full bg-white/10 px-1.5 py-0.5 text-[10px]">{opt.count}</span>
                )}
              </button>
            ))}
          </div>

          <div className="flex w-full items-center gap-2 sm:w-auto">
            <SearchInput value={search} onChange={setSearch} placeholder="ابحث بالاسم أو البريد..." className="flex-1 sm:w-[250px]" />
            <div className="flex shrink-0 items-center rounded-xl border border-[var(--line)] bg-[var(--input-bg)] p-1">
              <button
                type="button"
                onClick={() => setView("table")}
                className={cn("grid h-7 w-7 place-items-center rounded-lg transition-colors", view === "table" ? "bg-[rgba(0,240,255,0.16)] text-[var(--cyan)]" : "text-[var(--faint)]")}
                aria-label="عرض جدول"
                title="عرض جدول"
              >
                <List size={14} />
              </button>
              <button
                type="button"
                onClick={() => setView("grid")}
                className={cn("grid h-7 w-7 place-items-center rounded-lg transition-colors", view === "grid" ? "bg-[rgba(0,240,255,0.16)] text-[var(--cyan)]" : "text-[var(--faint)]")}
                aria-label="عرض بطاقات"
                title="عرض بطاقات"
              >
                <LayoutGrid size={14} />
              </button>
            </div>
          </div>
        </div>

        {filtered.length === 0 ? (
          <EmptyState
            icon={Search}
            title="لا توجد نتائج مطابقة"
            description="جرّب تعديل كلمة البحث أو تغيير فلتر الحالة."
            action={
              <button type="button" className="btn btn-secondary btn-sm" onClick={() => { setSearch(""); setFilter("all"); }}>
                مسح الفلاتر
              </button>
            }
          />
        ) : view === "table" ? (
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr>
                  <th>العضو</th>
                  <th className="hidden sm:table-cell">الحالة</th>
                  <th className="hidden md:table-cell">الوصول</th>
                  <th className="hidden lg:table-cell">الانضمام</th>
                  <th className="hidden xl:table-cell">آخر دخول</th>
                  <th className="w-14 text-center">إجراء</th>
                </tr>
              </thead>
              <tbody>
                {filtered.slice(0, visibleCount).map((account) => {
                  const access = activeAccess(account);
                  return (
                    <tr key={account.email}>
                      <td>
                        <div className="flex items-center gap-3">
                          <Avatar name={account.username} size={36} online={account.isOnline} />
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="max-w-[180px] truncate text-xs font-bold">{account.username}</span>
                              {account.isBanned && <span className="chip chip-danger py-0 text-[10px]">محظور</span>}
                            </div>
                            <button
                              type="button"
                              onClick={() => void copyEmail(account.email)}
                              className="mt-0.5 inline-flex max-w-[210px] items-center gap-1 truncate text-[11px] text-[var(--faint)] hover:text-[var(--cyan)]"
                              dir="ltr"
                              title="نسخ البريد"
                            >
                              {account.email}
                              <Copy size={10} className="shrink-0 opacity-60" />
                            </button>
                          </div>
                        </div>
                      </td>
                      <td className="hidden sm:table-cell">
                        <StatusPill status={account.isOnline ? "online" : "offline"} />
                      </td>
                      <td className="hidden md:table-cell">
                        {access ? (
                          <div>
                            <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--green)]">
                              <CheckCircle2 size={12} /> وصول نشط
                            </span>
                            <div className="mt-0.5 text-[11px] text-[var(--faint)]">
                              {access.pages.length} صفحة · {access.allowedLevels === "all" ? "كل المستويات" : access.allowedLevels}
                            </div>
                          </div>
                        ) : (
                          <span className="chip text-[11px]">بدون مفتاح</span>
                        )}
                      </td>
                      <td className="hidden text-xs text-[var(--muted)] lg:table-cell">{formatDate(account.createdAt)}</td>
                      <td className="hidden text-xs text-[var(--faint)] xl:table-cell">{formatRelative(account.lastLogin)}</td>
                      <td>
                        <div className="relative flex justify-center" ref={openMenu === account.email ? menuRef : undefined}>
                          <button
                            type="button"
                            className="btn-icon h-8 w-8"
                            onClick={() => setOpenMenu(openMenu === account.email ? null : account.email)}
                            aria-label={`إجراءات ${account.username}`}
                          >
                            <MoreVertical size={15} />
                          </button>
                          {openMenu === account.email && (
                            <div className="dropdown-menu left-0 top-[calc(100%+6px)]">
                              <button type="button" className="dropdown-item" onClick={() => { setOpenMenu(null); setMessageAccount(account); setMessageText(""); }}>
                                <MessageSquare size={14} /> مراسلة العضو
                              </button>
                              <button type="button" className="dropdown-item" onClick={() => { setOpenMenu(null); setBanTarget(account); setBanReason(""); }} disabled={account.isBanned}>
                                <Ban size={14} /> {account.isBanned ? "الحساب محظور" : "حظر الجهاز"}
                              </button>
                              <button type="button" className="dropdown-item danger" onClick={() => { setOpenMenu(null); setDeleteTarget(account); }}>
                                <Trash2 size={14} /> حذف الحساب
                              </button>
                            </div>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="stagger-grid grid gap-3 p-4 sm:grid-cols-2 xl:grid-cols-3">
            {filtered.slice(0, visibleCount).map((account) => {
              const access = activeAccess(account);
              return (
                <div key={account.email} className="inner-well flex flex-col gap-3 p-4 transition-colors hover:border-[rgba(0,240,255,0.28)]">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex min-w-0 items-center gap-3">
                      <Avatar name={account.username} size={40} online={account.isOnline} />
                      <div className="min-w-0">
                        <div className="truncate text-sm font-bold">{account.username}</div>
                        <div className="truncate text-[11px] text-[var(--faint)]" dir="ltr">{account.email}</div>
                      </div>
                    </div>
                    <StatusPill status={account.isOnline ? "online" : "offline"} />
                  </div>
                  <div className="flex items-center justify-between text-xs text-[var(--muted)]">
                    <span>{access ? "مفتاح نشط" : "بدون مفتاح"}</span>
                    <span className="text-[11px] text-[var(--faint)]">{formatDate(account.createdAt)}</span>
                  </div>
                  <div className="flex items-center gap-1.5 border-t border-[var(--line)] pt-3">
                    <button type="button" className="btn btn-secondary btn-sm flex-1 text-xs" onClick={() => { setMessageAccount(account); setMessageText(""); }}>
                      <MessageSquare size={13} /> مراسلة
                    </button>
                    <button type="button" className="btn-icon h-9 w-9 text-[var(--amber)]" disabled={account.isBanned} onClick={() => { setBanTarget(account); setBanReason(""); }} title="حظر الجهاز">
                      <Ban size={14} />
                    </button>
                    <button type="button" className="btn-icon h-9 w-9 text-[var(--danger)]" onClick={() => setDeleteTarget(account)} title="حذف الحساب">
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {filtered.length > 0 && (
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--line)] px-4 py-3 text-xs text-[var(--faint)]">
            <span className="tabular">عرض {Math.min(visibleCount, filtered.length)} من {filtered.length} عضو</span>
            {visibleCount < filtered.length ? (
              <button type="button" className="btn btn-ghost btn-sm text-xs" onClick={() => setVisibleCount((v) => v + 12)}>
                عرض المزيد <ChevronDown size={13} />
              </button>
            ) : (
              <span className="inline-flex items-center gap-1 text-[var(--green)]">
                <ShieldCheck size={13} /> تم عرض جميع النتائج
              </span>
            )}
          </div>
        )}
      </div>

      {/* Message Modal */}
      <Modal
        open={Boolean(messageAccount)}
        onClose={() => setMessageAccount(null)}
        title="إرسال رسالة مباشرة"
        description={messageAccount ? `إلى ${messageAccount.username} · ${messageAccount.email}` : undefined}
        icon={MessageSquare}
        tone="info"
        footer={
          <>
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => setMessageAccount(null)}>إلغاء</button>
            <button
              type="button"
              disabled={busy}
              className="btn btn-primary btn-sm"
              onClick={async () => {
                if (!messageAccount) return;
                if (messageText.trim().length < 2) return actions.toast("error", "اكتب رسالة واضحة أولاً.");
                setBusy(true);
                const ok = await actions.sendMessage(messageAccount.email, messageText.trim());
                setBusy(false);
                if (ok) setMessageAccount(null);
              }}
            >
              {busy ? <Spinner size={14} /> : <Mail size={14} />} إرسال
            </button>
          </>
        }
      >
        {messageAccount && !messageAccount.isOnline && (
          <div className="mb-3 flex items-center gap-2 rounded-xl border border-[rgba(255,191,92,0.25)] bg-[rgba(255,191,92,0.07)] px-3 py-2 text-xs text-[var(--amber)]">
            <WifiOff size={14} /> العضو غير متصل الآن — ستظهر له الرسالة فور دخوله القادم.
          </div>
        )}
        <textarea
          value={messageText}
          onChange={(e) => setMessageText(e.target.value)}
          placeholder="اكتب رسالتك هنا..."
          maxLength={800}
          className="block h-32 w-full resize-none rounded-2xl border border-[var(--line)] bg-[var(--input-bg)] p-3.5 text-xs leading-6 outline-none focus:border-[rgba(0,240,255,0.45)]"
        />
        <div className="tabular mt-1.5 text-left text-[11px] text-[var(--faint)]">{messageText.length} / 800</div>
      </Modal>

      {/* Ban Modal */}
      <Modal
        open={Boolean(banTarget)}
        onClose={() => setBanTarget(null)}
        title="حظر الجهاز والحساب"
        description={banTarget ? `سيتم منع ${banTarget.username} من الدخول عبر جهازه المسجّل.` : undefined}
        icon={ShieldAlert}
        tone="warning"
        footer={
          <>
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => setBanTarget(null)}>إلغاء</button>
            <button
              type="button"
              disabled={busy}
              className="btn btn-danger btn-sm"
              onClick={async () => {
                if (!banTarget) return;
                setBusy(true);
                const ok = await actions.banAccount(banTarget, banReason.trim() || undefined);
                setBusy(false);
                if (ok) setBanTarget(null);
              }}
            >
              {busy ? <Spinner size={14} /> : <ShieldAlert size={14} />} تأكيد الحظر
            </button>
          </>
        }
      >
        <div className="space-y-3">
          <div className="inner-well flex items-center gap-3 p-3">
            {banTarget && <Avatar name={banTarget.username} size={36} />}
            <div className="min-w-0 flex-1">
              <div className="truncate text-xs font-bold">{banTarget?.username}</div>
              <div className="truncate text-[11px] text-[var(--faint)]" dir="ltr">{banTarget?.email}</div>
            </div>
            <span className="key-code text-[10px] text-[var(--faint)]">
              {banTarget?.deviceId ? `${banTarget.deviceId.slice(0, 12)}…` : "لا توجد بصمة"}
            </span>
          </div>
          <div>
            <label className="field-label">سبب الحظر (اختياري)</label>
            <div className="field h-11">
              <input
                type="text"
                value={banReason}
                onChange={(e) => setBanReason(e.target.value)}
                placeholder="مثال: مشاركة المفتاح مع أطراف أخرى"
                maxLength={140}
                className="pr-3.5"
              />
            </div>
          </div>
        </div>
      </Modal>

      {/* Delete Modal */}
      <Modal
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        title="حذف الحساب نهائياً؟"
        description="سيتم حذف ملف العضو من قاعدة البيانات ولا يمكن التراجع."
        icon={Trash2}
        tone="danger"
        footer={
          <>
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => setDeleteTarget(null)}>إلغاء</button>
            <button
              type="button"
              disabled={busy}
              className="btn btn-danger btn-sm"
              onClick={async () => {
                if (!deleteTarget) return;
                setBusy(true);
                const ok = await actions.deleteAccount(deleteTarget.email);
                setBusy(false);
                if (ok) setDeleteTarget(null);
              }}
            >
              {busy ? <Spinner size={14} /> : <Trash2 size={14} />} نعم، احذف
            </button>
          </>
        }
      >
        <div className="flex items-center gap-3 rounded-2xl border border-[rgba(255,77,109,0.24)] bg-[rgba(255,77,109,0.06)] p-3.5">
          <UserRound size={18} className="text-[var(--danger)]" />
          <div className="min-w-0">
            <div className="truncate text-xs font-bold">{deleteTarget?.username}</div>
            <div className="truncate text-[11px] text-[var(--muted)]" dir="ltr">{deleteTarget?.email}</div>
          </div>
        </div>
      </Modal>
    </>
  );
}
