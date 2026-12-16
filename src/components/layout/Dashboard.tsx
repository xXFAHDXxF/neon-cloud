import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import {
  AlertTriangle,
  Bell,
  ChevronLeft,
  CircleHelp,
  Clock3,
  FileClock,
  FlaskConical,
  Gauge,
  KeyRound,
  Layers3,
  LogOut,
  Menu,
  MonitorPlay,
  PanelRightClose,
  PanelRightOpen,
  Plus,
  Search,
  ShieldBan,
  ShieldCheck,
  Sparkles,
  Timer,
  UserRound,
  UsersRound,
  Volume2,
  VolumeX,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/utils/cn";
import type { PageId } from "@/core/types";
import { formatDate, formatDuration, getKeyStatus, initials } from "@/utils/formatters";
import { playSfx } from "@/utils/sfx";
import { useWorkspace } from "@/core/WorkspaceProvider";
import CosmicBackdrop from "@/components/shared/CosmicBackdrop";
import { Brand, Modal, ThemeToggle } from "@/components/shared/ui";
import { PAGE_LABELS, PAGE_ORDER } from "@/core/router";
import { isKeyPageAllowed } from "@/features/access-control/guards";

interface DashboardProps {
  page: PageId;
  onNavigate: (page: PageId) => void;
  theme: "dark" | "light";
  onToggleTheme: () => void;
  sessionRemaining: number;
  sessionTotal: number;
  warningVisible: boolean;
  onExtendSession: () => void;
  onLogout: () => void;
  children: ReactNode;
}

const PAGE_ICONS: Partial<Record<PageId, LucideIcon>> = {
  home: Gauge,
  accounts: UsersRound,
  "generate-key": KeyRound,
  "keys-list": Layers3,
  blacklist: ShieldBan,
  logs: FileClock,
  "key-input": KeyRound,
  "page-solve": MonitorPlay,
  "page-test": FlaskConical,
  faq: CircleHelp,
};

function DockItem({
  icon: Icon,
  label,
  active,
  badge,
  collapsed,
  onClick,
}: {
  icon: LucideIcon;
  label: string;
  active: boolean;
  badge?: number;
  collapsed: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      title={collapsed ? label : undefined}
      aria-label={label}
      className={cn("dock-item", active && "active")}
    >
      <Icon size={18} strokeWidth={1.9} className="shrink-0 transition-transform duration-200" />
      {!collapsed && <span className="truncate">{label}</span>}
      {!collapsed && badge !== undefined && badge > 0 && <span className="dock-badge">{badge}</span>}
      {collapsed && badge !== undefined && badge > 0 && (
        <span className="absolute left-2.5 top-2 h-2 w-2 rounded-full bg-[var(--pink)] ring-2 ring-[var(--surface-solid)]" />
      )}
    </button>
  );
}

export default function Dashboard({
  page,
  onNavigate,
  theme,
  onToggleTheme,
  sessionRemaining,
  sessionTotal,
  warningVisible,
  onExtendSession,
  onLogout,
  children,
}: DashboardProps) {
  const { profile, isAdmin, accounts, keys, blacklist, logs, activeKey, backendNotice, now, soundEnabled, setSoundEnabled } =
    useWorkspace();

  const [collapsed, setCollapsed] = useState<boolean>(() => {
    try {
      return localStorage.getItem("neon_dock_collapsed") === "1";
    } catch {
      return false;
    }
  });
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [logoutOpen, setLogoutOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [switcherOpen, setSwitcherOpen] = useState(false);
  const [switcherQuery, setSwitcherQuery] = useState("");
  const [switcherIdx, setSwitcherIdx] = useState(0);
  const [routeKey, setRouteKey] = useState(0);
  const [direction, setDirection] = useState<"forward" | "back">("forward");
  const prevPageRef = useRef<PageId>(page);
  const notificationsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prevPageRef.current !== page) {
      const prevIdx = PAGE_ORDER.indexOf(prevPageRef.current);
      const nextIdx = PAGE_ORDER.indexOf(page);
      setDirection(nextIdx >= prevIdx ? "forward" : "back");
      setRouteKey((k) => k + 1);
      prevPageRef.current = page;
    }
    setDrawerOpen(false);
    setNotificationsOpen(false);
  }, [page]);

  useEffect(() => {
    try {
      localStorage.setItem("neon_dock_collapsed", collapsed ? "1" : "0");
    } catch {
      /* ignore */
    }
  }, [collapsed]);

  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSwitcherOpen((open) => !open);
        setSwitcherIdx(0);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  useEffect(() => {
    if (!notificationsOpen) return undefined;
    const close = (event: MouseEvent) => {
      if (!notificationsRef.current?.contains(event.target as Node)) setNotificationsOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, [notificationsOpen]);

  const memberCount = accounts.filter((a) => a.email?.toLowerCase() !== profile.email.toLowerCase()).length;
  const activeKeysCount = keys.filter((k) => getKeyStatus(k, now) === "active").length;

  const unlockedPages = useMemo(() => {
    const pages: { id: PageId; label: string; hint: string; icon: LucideIcon }[] = [];
    if (isKeyPageAllowed(activeKey, profile.email, "page-solve", now)) {
      pages.push({ id: "page-solve", label: "حل المنصة", hint: "منصة Qureo", icon: MonitorPlay });
    }
    if (isKeyPageAllowed(activeKey, profile.email, "page-test", now)) {
      pages.push({ id: "page-test", label: "مساحة الاختبار", hint: "بيئة الفحص", icon: FlaskConical });
    }
    return pages;
  }, [activeKey, profile.email, now]);

  const switchablePages = useMemo(
    () => [
      { id: "home" as PageId, label: "الرئيسية", hint: "نظرة عامة", icon: Gauge },
      ...(isAdmin
        ? [
            { id: "accounts" as PageId, label: "إدارة الحسابات", hint: "الأعضاء والوصول", icon: UsersRound },
            { id: "generate-key" as PageId, label: "توليد مفتاح", hint: "إنشاء مفتاح فردي أو دفعة", icon: KeyRound },
            { id: "keys-list" as PageId, label: "المفاتيح", hint: "الصلاحيات والأجهزة", icon: Layers3 },
            { id: "blacklist" as PageId, label: "القائمة السوداء", hint: "الأجهزة المحظورة", icon: ShieldBan },
            { id: "logs" as PageId, label: "سجل العمليات", hint: "سجل التدقيق الكامل", icon: FileClock },
          ]
        : [
            { id: "key-input" as PageId, label: "تفعيل المفتاح", hint: "إدخال أو إدارة كود الوصول", icon: KeyRound },
            ...unlockedPages,
          ]),
      { id: "faq" as PageId, label: "الأسئلة الشائعة", hint: "مركز المساعدة والدعم", icon: CircleHelp },
    ],
    [isAdmin, unlockedPages]
  );

  const filteredPages = useMemo(() => {
    const q = switcherQuery.trim().toLowerCase();
    return switchablePages.filter((item) => !q || item.label.toLowerCase().includes(q) || item.hint.toLowerCase().includes(q));
  }, [switchablePages, switcherQuery]);

  const go = (target: PageId) => {
    if (target !== page) playSfx("nav", soundEnabled);
    onNavigate(target);
  };

  const sessionPct = Math.max(0, Math.min(100, (sessionRemaining / Math.max(1, sessionTotal)) * 100));
  const sessionDanger = sessionRemaining <= 60_000;
  const sessionWarn = sessionRemaining <= 120_000 && !sessionDanger;
  const ringCircumference = 2 * Math.PI * 9;
  const ActiveIcon = PAGE_ICONS[page] || Gauge;
  const activeLabel = PAGE_LABELS[page] || PAGE_LABELS.home;
  const keyRemaining = activeKey?.expiry ? Math.max(0, activeKey.expiry - now) : 0;
  const showFloatingKeyTimer =
    !isAdmin &&
    Boolean(activeKey) &&
    getKeyStatus(activeKey!, now) === "active" &&
    page !== "home" &&
    page !== "key-input";

  const mobileTabs = isAdmin
    ? [
        { id: "home" as PageId, label: "الرئيسية", icon: Gauge },
        { id: "accounts" as PageId, label: "الحسابات", icon: UsersRound },
        { id: "generate-key" as PageId, label: "توليد", icon: Plus },
        { id: "keys-list" as PageId, label: "المفاتيح", icon: Layers3 },
      ]
    : [
        { id: "home" as PageId, label: "الرئيسية", icon: Gauge },
        { id: "key-input" as PageId, label: "المفتاح", icon: KeyRound },
        ...(unlockedPages[0] ? [{ id: unlockedPages[0].id, label: "المنصة", icon: unlockedPages[0].icon }] : []),
        { id: "faq" as PageId, label: "المساعدة", icon: CircleHelp },
      ];

  return (
    <div className="relative min-h-dvh">
      <CosmicBackdrop variant="app" theme={theme} />

      {/* Top viewport laser sweep on page change */}
      {routeKey > 0 && <div key={`route-laser-${routeKey}`} className="route-laser" />}

      <div className="shell-root">
        {/* Floating Glass Dock Sidebar */}
        <aside className={cn("dock-rail", collapsed && "collapsed", drawerOpen && "open")}>
          <div className={cn("flex h-[68px] shrink-0 items-center border-b border-[var(--line)] px-4", collapsed ? "justify-center" : "justify-between")}>
            <Brand compact={collapsed} size="sm" />
            {!collapsed && (
              <button
                type="button"
                className="btn-icon hidden h-8 w-8 min-[1061px]:grid"
                onClick={() => setCollapsed(true)}
                aria-label="طيّ القائمة"
                title="طيّ القائمة"
              >
                <PanelRightClose size={15} />
              </button>
            )}
            <button
              type="button"
              className="btn-icon h-8 w-8 min-[1061px]:hidden"
              onClick={() => setDrawerOpen(false)}
              aria-label="إغلاق القائمة"
            >
              <PanelRightClose size={15} />
            </button>
          </div>

          {collapsed && (
            <div className="hidden justify-center border-b border-[var(--line)] py-2 min-[1061px]:flex">
              <button
                type="button"
                className="btn-icon h-8 w-8"
                onClick={() => setCollapsed(false)}
                aria-label="توسيع القائمة"
                title="توسيع القائمة"
              >
                <PanelRightOpen size={15} />
              </button>
            </div>
          )}

          <div className="dock-scroll">
            {/* Primary quick CTA */}
            <button
              type="button"
              onClick={() => go(isAdmin ? "generate-key" : "key-input")}
              title={collapsed ? (isAdmin ? "توليد مفتاح" : "تفعيل المفتاح") : undefined}
              className={cn(
                "group relative mt-1 mb-1 flex items-center gap-2.5 overflow-hidden rounded-2xl border border-[rgba(0,240,255,0.28)] bg-gradient-to-l from-[rgba(0,240,255,0.14)] via-[rgba(168,85,247,0.14)] to-[rgba(255,45,149,0.14)] text-xs font-bold transition-all hover:border-[rgba(255,45,149,0.45)] hover:shadow-[0_10px_28px_-10px_rgba(168,85,247,0.6)]",
                collapsed ? "h-11 justify-center px-0" : "h-11 px-3"
              )}
            >
              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-lg bg-[rgba(0,240,255,0.15)] text-[var(--cyan)]">
                <Plus size={14} strokeWidth={2.5} />
              </span>
              {!collapsed && (
                <>
                  <span className="flex-1 text-right">{isAdmin ? "توليد مفتاح جديد" : "تفعيل مفتاحي"}</span>
                  <ChevronLeft size={14} className="text-[var(--faint)] transition-transform group-hover:-translate-x-0.5" />
                </>
              )}
            </button>

            {!collapsed && <div className="dock-section">مساحة العمل</div>}
            <DockItem icon={Gauge} label="الرئيسية" active={page === "home"} collapsed={collapsed} onClick={() => go("home")} />

            {isAdmin ? (
              <>
                {!collapsed && <div className="dock-section">إدارة المنصة</div>}
                <DockItem icon={UsersRound} label="الحسابات" active={page === "accounts"} badge={memberCount} collapsed={collapsed} onClick={() => go("accounts")} />
                <DockItem icon={KeyRound} label="توليد مفتاح" active={page === "generate-key"} collapsed={collapsed} onClick={() => go("generate-key")} />
                <DockItem icon={Layers3} label="المفاتيح" active={page === "keys-list"} badge={activeKeysCount} collapsed={collapsed} onClick={() => go("keys-list")} />
                <DockItem icon={ShieldBan} label="القائمة السوداء" active={page === "blacklist"} badge={blacklist.length} collapsed={collapsed} onClick={() => go("blacklist")} />
                <DockItem icon={FileClock} label="سجل العمليات" active={page === "logs"} collapsed={collapsed} onClick={() => go("logs")} />
              </>
            ) : (
              <>
                {!collapsed && <div className="dock-section">وصولي</div>}
                <DockItem icon={KeyRound} label="تفعيل المفتاح" active={page === "key-input"} collapsed={collapsed} onClick={() => go("key-input")} />
                {unlockedPages.map((item) => (
                  <DockItem key={item.id} icon={item.icon} label={item.label} active={page === item.id} collapsed={collapsed} onClick={() => go(item.id)} />
                ))}
              </>
            )}

            {!collapsed && <div className="dock-section">المساعدة</div>}
            <DockItem icon={CircleHelp} label="الأسئلة الشائعة" active={page === "faq"} collapsed={collapsed} onClick={() => go("faq")} />

            {!collapsed && (
              <div className="mt-auto pt-4">
                {isAdmin ? (
                  <div className="rounded-2xl border border-[rgba(0,240,255,0.18)] bg-gradient-to-br from-[rgba(0,240,255,0.08)] to-[rgba(168,85,247,0.06)] p-3.5">
                    <div className="flex items-center gap-2 text-xs font-bold">
                      <ShieldCheck size={15} className="text-[var(--green)]" />
                      <span>درع الحماية</span>
                      <span className="mr-auto text-[10px] text-[var(--green)]">نشط</span>
                    </div>
                    <p className="mt-1.5 text-[11px] leading-5 text-[var(--muted)]">
                      مراقبة لحظية للحسابات، المفاتيح، وبصمات الأجهزة.
                    </p>
                  </div>
                ) : (
                  <div className="rounded-2xl border border-[rgba(255,45,149,0.2)] bg-gradient-to-br from-[rgba(255,45,149,0.09)] to-[rgba(168,85,247,0.07)] p-3.5">
                    <div className="flex items-center gap-1.5 text-xs font-bold">
                      <Sparkles size={14} className="text-[var(--pink)]" />
                      تحتاج مساعدة أو تجديد؟
                    </div>
                    <p className="mt-1 text-[11px] leading-5 text-[var(--muted)]">تواصل معنا مباشرة عبر واتساب.</p>
                    <a
                      href="https://wa.me/201148553564?text=%D9%85%D8%B1%D8%AD%D8%A8%D8%A7%D9%8B%D8%8C%20%D8%A3%D8%AD%D8%AA%D8%A7%D8%AC%20%D9%85%D8%B3%D8%A7%D8%B9%D8%AF%D8%A9%20%D8%A8%D8%AE%D8%B5%D9%88%D8%B5%20%D8%AD%D8%B3%D8%A7%D8%A8%D9%8A"
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-secondary btn-sm mt-2.5 h-8 w-full text-[11px]"
                    >
                      تواصل مع الدعم
                      <ChevronLeft size={12} />
                    </a>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Sidebar footer user pill */}
          <div className="border-t border-[var(--line)] p-3">
            <div className={cn("flex items-center gap-2.5 rounded-2xl border border-[var(--line)] bg-[var(--input-bg)] p-2", collapsed && "justify-center")}>
              <button
                type="button"
                onClick={() => setProfileOpen(true)}
                className="avatar-prism h-9 w-9 shrink-0 rounded-xl text-xs"
                title={profile.username}
                aria-label="ملف الحساب"
              >
                {initials(profile.username)}
              </button>
              {!collapsed && (
                <>
                  <button type="button" onClick={() => setProfileOpen(true)} className="min-w-0 flex-1 text-right">
                    <div className="truncate text-xs font-bold">{profile.username}</div>
                    <div className="mt-0.5 flex items-center gap-1.5 text-[10px] text-[var(--faint)]">
                      <span className="status-dot online" />
                      {isAdmin ? "مدير المنصة" : "عضو موثّق"}
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => setLogoutOpen(true)}
                    className="btn-icon h-8 w-8 border-0 text-[var(--faint)] hover:bg-[rgba(255,77,109,0.1)] hover:text-[var(--danger)]"
                    title="تسجيل الخروج"
                    aria-label="تسجيل الخروج"
                  >
                    <LogOut size={15} />
                  </button>
                </>
              )}
            </div>
          </div>
        </aside>

        {/* Mobile Drawer Backdrop */}
        {drawerOpen && (
          <div
            className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm min-[1061px]:hidden"
            onClick={() => setDrawerOpen(false)}
          />
        )}

        {/* Main Column */}
        <div className="shell-main">
          {/* Floating Top Command Island */}
          <header className="top-island">
            <button
              type="button"
              className="btn-icon h-9 w-9 min-[1061px]:hidden"
              onClick={() => setDrawerOpen(true)}
              aria-label="فتح القائمة"
            >
              <Menu size={17} />
            </button>

            <div className="flex min-w-0 items-center gap-2.5">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl border border-[rgba(0,240,255,0.22)] bg-[rgba(0,240,255,0.08)] text-[var(--cyan)]">
                <ActiveIcon size={15} />
              </span>
              <div className="flex min-w-0 items-center gap-2 text-xs">
                <span className="hidden text-[var(--faint)] sm:inline">Neon Cloud</span>
                <ChevronLeft size={13} className="hidden text-[var(--faint)] sm:inline" />
                <span className="truncate font-bold">{activeLabel}</span>
              </div>
            </div>

            <div className="mr-auto flex items-center gap-2">
              {/* Quick command palette button */}
              <button
                type="button"
                onClick={() => {
                  setSwitcherOpen(true);
                  setSwitcherIdx(0);
                }}
                className="hidden h-9 items-center gap-2.5 rounded-xl border border-[var(--line)] bg-[var(--input-bg)] px-3 text-xs text-[var(--muted)] transition-all hover:border-[rgba(0,240,255,0.35)] hover:text-[var(--text)] md:inline-flex"
              >
                <Search size={13} className="text-[var(--faint)]" />
                <span>تنقل سريع...</span>
                <kbd className="key-code rounded-md border border-[var(--line)] bg-[var(--surface-hover)] px-1.5 py-0.5 text-[10px] text-[var(--faint)]">
                  Ctrl K
                </kbd>
              </button>

              {/* Circular 5-minute session ring */}
              <button
                type="button"
                onClick={onExtendSession}
                title="اضغط لتجديد مهلة الجلسة (5 دقائق)"
                className={cn(
                  "inline-flex h-9 items-center gap-2 rounded-xl border px-2.5 text-xs transition-all",
                  sessionDanger
                    ? "border-[rgba(255,77,109,0.45)] bg-[rgba(255,77,109,0.12)] text-[var(--danger)]"
                    : sessionWarn
                      ? "border-[rgba(255,191,92,0.4)] bg-[rgba(255,191,92,0.1)] text-[var(--amber)]"
                      : "border-[var(--line)] bg-[var(--input-bg)] text-[var(--muted)] hover:border-[rgba(34,230,160,0.35)]"
                )}
              >
                <svg width="22" height="22" viewBox="0 0 22 22" className="-rotate-90 shrink-0" aria-hidden="true">
                  <circle cx="11" cy="11" r="9" fill="none" stroke="var(--track-bg)" strokeWidth="2.2" />
                  <circle
                    cx="11"
                    cy="11"
                    r="9"
                    fill="none"
                    stroke={sessionDanger ? "var(--danger)" : sessionWarn ? "var(--amber)" : "var(--green)"}
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeDasharray={ringCircumference}
                    strokeDashoffset={ringCircumference - (sessionPct / 100) * ringCircumference}
                    style={{ transition: "stroke-dashoffset 900ms linear" }}
                  />
                </svg>
                <span className="key-code text-[11px] font-bold">{formatDuration(sessionRemaining)}</span>
              </button>

              {/* Notifications */}
              <div className="relative" ref={notificationsRef}>
                <button
                  type="button"
                  onClick={() => setNotificationsOpen((v) => !v)}
                  className="btn-icon relative h-9 w-9"
                  aria-label="التنبيهات"
                >
                  <Bell size={16} />
                  <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-[var(--pink)] ring-2 ring-[var(--surface-solid)]" />
                </button>
                {notificationsOpen && (
                  <div className="dropdown-menu left-0 top-[calc(100%+10px)] w-[300px] p-2">
                    <div className="flex items-center justify-between border-b border-[var(--line)] px-2.5 py-2">
                      <span className="text-xs font-bold">مركز التنبيهات</span>
                      <span className="chip chip-green py-0.5 text-[10px]">محمي</span>
                    </div>
                    <div className="space-y-1 py-1.5">
                      <div className="flex items-start gap-2.5 rounded-xl px-2.5 py-2 hover:bg-[var(--surface-hover)]">
                        <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-[rgba(34,230,160,0.1)] text-[var(--green)]">
                          <ShieldCheck size={14} />
                        </span>
                        <div>
                          <div className="text-xs font-semibold">حماية الخمول مفعّلة</div>
                          <div className="mt-0.5 text-[11px] leading-5 text-[var(--faint)]">
                            خروج تلقائي بعد 5 دقائق دون أي تفاعل.
                          </div>
                        </div>
                      </div>
                      {isAdmin &&
                        logs.slice(0, 3).map((log) => (
                          <div key={log.id} className="flex items-start gap-2.5 rounded-xl px-2.5 py-2 hover:bg-[var(--surface-hover)]">
                            <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-[rgba(168,85,247,0.12)] text-[var(--purple)]">
                              <FileClock size={14} />
                            </span>
                            <div className="min-w-0">
                              <div className="truncate text-xs font-semibold">{log.action}</div>
                              <div className="mt-0.5 truncate text-[11px] text-[var(--faint)]">{log.details}</div>
                            </div>
                          </div>
                        ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setNotificationsOpen(false);
                        go(isAdmin ? "logs" : "faq");
                      }}
                      className="w-full rounded-xl border-t border-[var(--line)] py-2 text-center text-xs font-semibold text-[var(--cyan)] hover:bg-[var(--surface-hover)]"
                    >
                      {isAdmin ? "عرض سجل العمليات" : "مركز المساعدة"}
                    </button>
                  </div>
                )}
              </div>

              {/* Sound toggle */}
              <button
                type="button"
                onClick={() => {
                  const next = !soundEnabled;
                  setSoundEnabled(next);
                  if (next) playSfx("click", true);
                }}
                className="btn-icon hidden h-9 w-9 sm:grid"
                aria-label={soundEnabled ? "كتم الصوت" : "تفعيل الصوت"}
                title={soundEnabled ? "كتم المؤثرات الصوتية" : "تفعيل المؤثرات الصوتية"}
              >
                {soundEnabled ? <Volume2 size={16} className="text-[var(--cyan)]" /> : <VolumeX size={16} />}
              </button>

              <ThemeToggle theme={theme} onToggle={onToggleTheme} className="h-9 w-9" />
            </div>
          </header>

          {/* Backend permissions warning */}
          {backendNotice && (
            <div className="flex items-start gap-2.5 rounded-2xl border border-[rgba(255,77,109,0.3)] bg-[rgba(255,77,109,0.08)] px-4 py-3 text-xs leading-6 text-[var(--danger)]">
              <AlertTriangle size={16} className="mt-0.5 shrink-0" />
              <span>{backendNotice}</span>
            </div>
          )}

          {/* 60-second inactivity warning bar */}
          {warningVisible && (
            <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-[rgba(255,191,92,0.4)] bg-[rgba(255,191,92,0.1)] px-4 py-3 text-[var(--amber)] backdrop-blur-xl">
              <Clock3 size={18} className="shrink-0 animate-pulse" />
              <div className="min-w-0 flex-1">
                <div className="text-xs font-bold">جلستك على وشك الانتهاء بسبب عدم التفاعل</div>
                <div className="mt-0.5 text-[11px] opacity-90">
                  سيتم تسجيل خروجك تلقائياً خلال <span className="key-code font-bold">{formatDuration(sessionRemaining)}</span> لحماية حسابك.
                </div>
              </div>
              <button
                type="button"
                onClick={onExtendSession}
                className="btn btn-sm border-[rgba(255,191,92,0.45)] bg-[rgba(255,191,92,0.18)] text-[var(--amber)] hover:bg-[rgba(255,191,92,0.28)]"
              >
                أنا هنا — تمديد 5 دقائق
              </button>
            </div>
          )}

          {/* Page Canvas with Directional Prism-Warp Transition */}
          <main className="page-canvas">
            <div key={page} className={direction === "forward" ? "page-warp-forward" : "page-warp-back"}>
              {children}
            </div>
          </main>
        </div>
      </div>

      {/* Floating Active-Key Countdown Capsule (members, echoes original #floatingTimer) */}
      {showFloatingKeyTimer && (
        <button
          type="button"
          onClick={() => go("key-input")}
          className="fixed bottom-24 left-4 z-30 flex items-center gap-2.5 rounded-2xl border border-[rgba(255,45,149,0.45)] bg-[var(--surface-strong)] px-3.5 py-2.5 shadow-[0_14px_38px_-10px_rgba(255,45,149,0.5)] backdrop-blur-2xl transition-transform hover:-translate-y-0.5 min-[1061px]:bottom-6 min-[1061px]:left-6"
          title="الوقت المتبقي في مفتاحك"
        >
          <span className="grid h-7 w-7 place-items-center rounded-lg bg-[rgba(255,45,149,0.14)] text-[var(--pink)]">
            <Timer size={15} />
          </span>
          <div className="text-right leading-none">
            <div className="text-[10px] text-[var(--faint)]">صلاحية المفتاح</div>
            <div className="key-code mt-1 text-xs font-bold text-[var(--pink)]">{formatDuration(keyRemaining)}</div>
          </div>
        </button>
      )}

      {/* Mobile Floating Bottom Dock */}
      <nav className="mobile-dock" aria-label="التنقل السريع">
        {mobileTabs.map((tab) => {
          const active = page === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => go(tab.id)}
              className={cn(
                "flex flex-1 flex-col items-center gap-1 rounded-xl py-1.5 text-[10px] font-semibold transition-all",
                active ? "bg-[rgba(0,240,255,0.1)] text-[var(--cyan)]" : "text-[var(--muted)]"
              )}
            >
              <tab.icon size={17} />
              <span>{tab.label}</span>
            </button>
          );
        })}
        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          className="flex flex-1 flex-col items-center gap-1 rounded-xl py-1.5 text-[10px] font-semibold text-[var(--muted)]"
        >
          <Menu size={17} />
          <span>المزيد</span>
        </button>
      </nav>

      {/* Command Palette (Ctrl/Cmd + K) */}
      <Modal
        open={switcherOpen}
        onClose={() => {
          setSwitcherOpen(false);
          setSwitcherQuery("");
        }}
        title="التنقل السريع"
        description="استخدم الأسهم ↑ ↓ وزر Enter للانتقال الفوري."
        icon={Search}
        tone="info"
      >
        <div className="field mb-3">
          <span className="field-icon">
            <Search size={16} />
          </span>
          <input
            autoFocus
            value={switcherQuery}
            onChange={(e) => {
              setSwitcherQuery(e.target.value);
              setSwitcherIdx(0);
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") {
                e.preventDefault();
                setSwitcherIdx((i) => Math.min(filteredPages.length - 1, i + 1));
              } else if (e.key === "ArrowUp") {
                e.preventDefault();
                setSwitcherIdx((i) => Math.max(0, i - 1));
              } else if (e.key === "Enter" && filteredPages[switcherIdx]) {
                e.preventDefault();
                const target = filteredPages[switcherIdx].id;
                setSwitcherOpen(false);
                setSwitcherQuery("");
                go(target);
              }
            }}
            placeholder="ابحث عن صفحة..."
            className="text-xs"
          />
        </div>
        <div className="max-h-[290px] space-y-1 overflow-y-auto">
          {filteredPages.length ? (
            filteredPages.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onMouseEnter={() => setSwitcherIdx(idx)}
                onClick={() => {
                  setSwitcherOpen(false);
                  setSwitcherQuery("");
                  go(item.id);
                }}
                className={cn(
                  "flex w-full items-center gap-3 rounded-xl border px-3 py-2.5 text-right transition-all",
                  idx === switcherIdx
                    ? "border-[rgba(0,240,255,0.3)] bg-[rgba(0,240,255,0.08)]"
                    : "border-transparent hover:bg-[var(--surface-hover)]"
                )}
              >
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-[rgba(168,85,247,0.12)] text-[var(--purple)]">
                  <item.icon size={15} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-xs font-bold">{item.label}</span>
                  <span className="mt-0.5 block text-[11px] text-[var(--faint)]">{item.hint}</span>
                </span>
                {page === item.id ? (
                  <span className="chip chip-cyan py-0.5 text-[10px]">الحالية</span>
                ) : (
                  <ChevronLeft size={14} className="text-[var(--faint)]" />
                )}
              </button>
            ))
          ) : (
            <div className="py-8 text-center text-xs text-[var(--faint)]">لا توجد صفحات مطابقة.</div>
          )}
        </div>
      </Modal>

      {/* Profile Modal */}
      <Modal
        open={profileOpen}
        onClose={() => setProfileOpen(false)}
        title="ملف الحساب"
        description="بيانات جلستك الحالية وتفضيلات الواجهة."
        icon={UserRound}
        tone="info"
        footer={
          <>
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => setProfileOpen(false)}>
              إغلاق
            </button>
            <button
              type="button"
              className="btn btn-danger btn-sm"
              onClick={() => {
                setProfileOpen(false);
                setLogoutOpen(true);
              }}
            >
              <LogOut size={14} /> تسجيل الخروج
            </button>
          </>
        }
      >
        <div className="flex items-center gap-3.5 rounded-2xl border border-[var(--line)] bg-[var(--input-bg)] p-3.5">
          <div className="avatar-prism h-12 w-12 rounded-2xl text-sm">{initials(profile.username)}</div>
          <div className="min-w-0">
            <div className="truncate text-sm font-bold">{profile.username}</div>
            <div className="mt-0.5 truncate text-xs text-[var(--muted)]" dir="ltr">
              {profile.email}
            </div>
            <span className={cn("mt-2 inline-flex", isAdmin ? "chip chip-pink" : "chip chip-cyan")}>
              {isAdmin ? "مدير المنصة" : "عضو موثّق"}
            </span>
          </div>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2.5">
          <div className="inner-well p-3">
            <div className="text-[11px] text-[var(--faint)]">تاريخ الانضمام</div>
            <div className="mt-1 text-xs font-bold">{formatDate(profile.createdAt)}</div>
          </div>
          <div className="inner-well p-3">
            <div className="text-[11px] text-[var(--faint)]">المتبقي من الجلسة</div>
            <div className="key-code mt-1 text-xs font-bold text-[var(--green)]">{formatDuration(sessionRemaining)}</div>
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between rounded-2xl border border-[var(--line)] bg-[var(--input-bg)] px-3.5 py-2.5">
          <div className="flex items-center gap-2 text-xs font-semibold">
            {soundEnabled ? <Volume2 size={15} className="text-[var(--cyan)]" /> : <VolumeX size={15} className="text-[var(--faint)]" />}
            المؤثرات الصوتية الخفيفة
          </div>
          <button
            type="button"
            onClick={() => {
              const next = !soundEnabled;
              setSoundEnabled(next);
              if (next) playSfx("click", true);
            }}
            className={cn(
              "relative h-6 w-11 rounded-full border transition-colors",
              soundEnabled ? "border-[var(--cyan)] bg-[rgba(0,240,255,0.25)]" : "border-[var(--line-strong)] bg-[var(--track-bg)]"
            )}
            aria-label="تبديل المؤثرات الصوتية"
          >
            <span
              className={cn(
                "absolute top-0.5 h-4 w-4 rounded-full transition-all",
                soundEnabled ? "left-0.5 bg-[var(--cyan)]" : "right-0.5 bg-[var(--faint)]"
              )}
            />
          </button>
        </div>

        <div className="mt-3 space-y-2 rounded-2xl border border-[rgba(34,230,160,0.2)] bg-[rgba(34,230,160,0.05)] p-3.5">
          {[
            "تسجيل خروج تلقائي بعد 5 دقائق دون تفاعل",
            "الجلسة تخص هذا التبويب فقط وتُمسح عند الإغلاق",
            "حماية فورية عبر بصمة الجهاز وقواعد Firestore",
          ].map((item) => (
            <div key={item} className="flex items-center gap-2 text-xs text-[var(--muted)]">
              <ShieldCheck size={13} className="shrink-0 text-[var(--green)]" />
              {item}
            </div>
          ))}
        </div>
      </Modal>

      {/* Logout Confirmation */}
      <Modal
        open={logoutOpen}
        onClose={() => setLogoutOpen(false)}
        title="تسجيل الخروج؟"
        description="سيتم إنهاء جلستك الحالية بأمان. يمكنك العودة في أي وقت."
        icon={LogOut}
        tone="danger"
        footer={
          <>
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => setLogoutOpen(false)}>
              البقاء
            </button>
            <button
              type="button"
              className="btn btn-danger btn-sm"
              onClick={() => {
                setLogoutOpen(false);
                onLogout();
              }}
            >
              <LogOut size={14} /> تأكيد الخروج
            </button>
          </>
        }
      />
    </div>
  );
}
