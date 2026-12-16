import { useMemo, useState } from "react";
import {
  ArrowLeft,
  CalendarDays,
  ChevronLeft,
  CircleHelp,
  Clock3,
  Download,
  FileClock,
  Fingerprint,
  FlaskConical,
  KeyRound,
  Layers3,
  LockKeyhole,
  Megaphone,
  MessageCircle,
  MonitorPlay,
  Plus,
  Send,
  ShieldBan,
  ShieldCheck,
  Sparkles,
  TimerReset,
  TrendingUp,
  UserCheck,
  UsersRound,
  Zap,
} from "lucide-react";
import { useWorkspace } from "@/core/WorkspaceProvider";
import {
  Avatar,
  CopyButton,
  CountUp,
  DonutRing,
  EmptyState,
  InteractiveAreaChart,
  PageHeading,
  ProgressRing,
  SpotlightCard,
  StatusPill,
} from "@/components/shared/ui";
import {
  formatAllowedLevels,
  formatDate,
  formatDuration,
  formatRelative,
  formatShortDuration,
  getKeyStatus,
  progressPercent,
  todayKey,
} from "@/utils/formatters";
import { ADMIN_EMAIL } from "@/config/firebase";
import { cn } from "@/utils/cn";
import type { Broadcast } from "@/core/types";
import { QUREO_LOGIN_URL, whatsappUrl } from "@/utils/constants";

function AdminHome() {
  const { profile, accounts, keys, logs, blacklist, now, actions } = useWorkspace();
  const [broadcastText, setBroadcastText] = useState("");
  const [broadcastTone, setBroadcastTone] = useState<NonNullable<Broadcast["tone"]>>("info");
  const [sendingBroadcast, setSendingBroadcast] = useState(false);
  const [chartRange, setChartRange] = useState<"7" | "30">("7");

  const members = useMemo(
    () => accounts.filter((a) => a.email?.toLowerCase() !== ADMIN_EMAIL),
    [accounts]
  );
  const activeKeys = useMemo(() => keys.filter((k) => getKeyStatus(k, now) === "active"), [keys, now]);
  const pendingKeys = useMemo(() => keys.filter((k) => getKeyStatus(k, now) === "pending"), [keys, now]);
  const expiredKeys = useMemo(() => keys.filter((k) => getKeyStatus(k, now) === "expired"), [keys, now]);
  const onlineCount = members.filter((a) => a.isOnline).length;
  const expiring = activeKeys.filter((k) => (k.expiry || 0) - now < 86400000);

  const dateObj = new Date(now);
  const greeting = dateObj.getHours() < 12 ? "صباح الخير" : "مساء الخير";
  const liveClock = new Intl.DateTimeFormat("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(dateObj);

  const chartData = useMemo(() => {
    const days = chartRange === "7" ? 7 : 30;
    return Array.from({ length: days }, (_, index) => {
      const day = new Date();
      day.setHours(0, 0, 0, 0);
      day.setDate(day.getDate() - (days - 1 - index));
      const key = todayKey(day.getTime());
      const count = logs.filter((log) => todayKey(log.timestamp) === key).length;
      return {
        value: count,
        label:
          days === 7
            ? new Intl.DateTimeFormat("ar-EG", { weekday: "short" }).format(day)
            : new Intl.DateTimeFormat("ar-EG-u-nu-latn", { day: "2-digit", month: "short" }).format(day),
      };
    });
  }, [logs, chartRange]);

  const kpis = [
    {
      label: "المتصلون الآن",
      value: onlineCount,
      hint: `من أصل ${members.length} عضو`,
      icon: UsersRound,
      accent: "cyan" as const,
      color: "var(--cyan)",
      bg: "bg-[rgba(0,240,255,0.1)] border-[rgba(0,240,255,0.24)] text-[var(--cyan)]",
      pct: members.length ? (onlineCount / members.length) * 100 : 0,
    },
    {
      label: "المفاتيح النشطة",
      value: activeKeys.length,
      hint: `${pendingKeys.length} بانتظار التفعيل`,
      icon: KeyRound,
      accent: "purple" as const,
      color: "var(--purple)",
      bg: "bg-[rgba(168,85,247,0.12)] border-[rgba(168,85,247,0.26)] text-[var(--purple)]",
      pct: keys.length ? (activeKeys.length / keys.length) * 100 : 0,
    },
    {
      label: "تنتهي خلال 24 ساعة",
      value: expiring.length,
      hint: expiring.length ? "تحتاج متابعة أو تجديد" : "لا توجد مفاتيح حرجة",
      icon: TimerReset,
      accent: "pink" as const,
      color: "var(--pink)",
      bg: "bg-[rgba(255,45,149,0.11)] border-[rgba(255,45,149,0.26)] text-[var(--pink)]",
      pct: activeKeys.length ? (expiring.length / activeKeys.length) * 100 : 0,
    },
    {
      label: "إجمالي الحسابات",
      value: members.length,
      hint: `${blacklist.length} جهاز محظور`,
      icon: UserCheck,
      accent: "green" as const,
      color: "var(--green)",
      bg: "bg-[rgba(34,230,160,0.1)] border-[rgba(34,230,160,0.24)] text-[var(--green)]",
      pct: Math.min(100, members.length * 5),
    },
  ];

  const expiringSoon = [...activeKeys].sort((a, b) => (a.expiry || 0) - (b.expiry || 0)).slice(0, 4);
  const recentMembers = [...members].sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0)).slice(0, 5);

  const sendBroadcast = async () => {
    if (!broadcastText.trim()) {
      actions.toast("error", "اكتب نص الإشعار أولاً.");
      return;
    }
    setSendingBroadcast(true);
    const ok = await actions.broadcast(broadcastText.trim(), broadcastTone);
    if (ok) setBroadcastText("");
    setSendingBroadcast(false);
  };

  return (
    <>
      <PageHeading
        eyebrow="مركز القيادة"
        title={
          <>
            {greeting}، <span className="gradient-text">{profile.username}</span>
          </>
        }
        description="نظرة شاملة ومباشرة على الأعضاء، المفاتيح، وحالة الأمان."
        actions={
          <>
            <span className="chip h-9 rounded-xl px-3">
              <CalendarDays size={13} />
              {formatDate(now)}
              <span className="mx-0.5 text-[var(--faint)]">·</span>
              <span className="key-code text-[var(--cyan)]">{liveClock}</span>
            </span>
            <button type="button" className="btn btn-secondary btn-sm h-9" onClick={() => void actions.downloadBackup()}>
              <Download size={14} /> نسخة احتياطية
            </button>
          </>
        }
      />

      {/* Command Hero Banner */}
      <section className="vault-banner hud-frame mb-5 p-6 sm:p-8">
        <div className="banner-mesh" />
        <div className="relative z-[1] grid gap-6 lg:grid-cols-[1.3fr_.7fr] lg:items-center">
          <div>
            <span className="chip chip-cyan mb-3.5">
              <span className="status-dot online pulse" />
              مراقبة لحظية · {new Intl.DateTimeFormat("ar-EG", { weekday: "long" }).format(dateObj)}
            </span>
            <h2 className="font-display text-[clamp(1.4rem,2.6vw,2.15rem)] font-black leading-[1.45] tracking-tight">
              المنصة مستقرة — <span className="gradient-text-cyan">{onlineCount} أعضاء متصلون</span> الآن
            </h2>
            <p className="mt-2.5 max-w-xl text-sm leading-7 text-[var(--muted)]">
              لديك <strong className="text-[var(--text)]">{activeKeys.length}</strong> مفتاح نشط و
              <strong className="text-[var(--text)]"> {pendingKeys.length}</strong> بانتظار التفعيل
              {expiring.length > 0 ? `، و ${expiring.length} ينتهي خلال 24 ساعة.` : "، ولا توجد مفاتيح على وشك الانتهاء."}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <button type="button" className="btn btn-primary h-11" onClick={() => actions.navigate("generate-key")}>
                <Plus size={16} /> توليد مفتاح جديد
              </button>
              <button type="button" className="btn btn-secondary h-11" onClick={() => actions.navigate("accounts")}>
                <UsersRound size={15} /> إدارة الحسابات
              </button>
              <button type="button" className="btn btn-ghost h-11 text-xs" onClick={() => actions.navigate("logs")}>
                <FileClock size={14} /> سجل العمليات
              </button>
            </div>
          </div>

          {/* Key Distribution Donut */}
          <div className="inner-well flex items-center gap-5 p-4 sm:p-5">
            <DonutRing
              size={112}
              stroke={9}
              centerLabel={keys.length}
              centerSub="إجمالي المفاتيح"
              segments={[
                { label: "نشطة", value: activeKeys.length, color: "var(--cyan)" },
                { label: "معلّقة", value: pendingKeys.length, color: "var(--purple)" },
                { label: "منتهية", value: expiredKeys.length, color: "var(--pink)" },
              ]}
            />
            <div className="min-w-0 flex-1 space-y-2.5">
              {[
                { label: "نشطة", value: activeKeys.length, color: "var(--cyan)" },
                { label: "معلّقة", value: pendingKeys.length, color: "var(--purple)" },
                { label: "منتهية", value: expiredKeys.length, color: "var(--pink)" },
              ].map((row) => (
                <div key={row.label} className="flex items-center justify-between text-xs">
                  <span className="flex items-center gap-2 text-[var(--muted)]">
                    <span className="h-2.5 w-2.5 rounded-sm" style={{ background: row.color }} />
                    {row.label}
                  </span>
                  <span className="tabular font-bold" style={{ color: row.color }}>
                    {row.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4 KPI Spotlight Cards */}
      <section className="stagger-grid mb-5 grid grid-cols-2 gap-3.5 xl:grid-cols-4">
        {kpis.map((stat) => (
          <SpotlightCard key={stat.label} accent={stat.accent} className="p-5">
            <div className="flex items-start justify-between gap-2">
              <span className={cn("grid h-10 w-10 place-items-center rounded-xl border", stat.bg)}>
                <stat.icon size={18} />
              </span>
              <span className="cut-tag bg-[var(--surface-hover)] px-2 py-0.5 text-[10px] font-semibold text-[var(--faint)]">
                LIVE
              </span>
            </div>
            <div className="font-display mt-4 text-3xl font-black leading-none tracking-tight">
              <CountUp value={stat.value} />
            </div>
            <div className="mt-2 text-xs font-bold">{stat.label}</div>
            <div className="mt-0.5 text-[11px] text-[var(--faint)]">{stat.hint}</div>
            <div className="progress-track mt-3.5 h-1">
              <div className="progress-fill" style={{ width: `${Math.max(5, stat.pct)}%`, background: stat.color }} />
            </div>
          </SpotlightCard>
        ))}
      </section>

      {/* Bento Grid */}
      <div className="grid gap-4 xl:grid-cols-12">
        {/* Interactive Activity Chart */}
        <section className="prism-card p-5 xl:col-span-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-display text-sm font-bold">نشاط المنصة</h3>
              <p className="mt-0.5 text-xs text-[var(--faint)]">مرّر المؤشر على الرسم لعرض تفاصيل كل يوم</p>
            </div>
            <div className="flex items-center gap-1 rounded-xl border border-[var(--line)] bg-[var(--input-bg)] p-1">
              {(["7", "30"] as const).map((range) => (
                <button
                  key={range}
                  type="button"
                  onClick={() => setChartRange(range)}
                  className={cn(
                    "rounded-lg px-3 py-1 text-xs font-semibold transition-all",
                    chartRange === range
                      ? "bg-gradient-to-l from-[rgba(0,240,255,0.18)] to-[rgba(168,85,247,0.18)] text-[var(--text)] ring-1 ring-[rgba(0,240,255,0.3)]"
                      : "text-[var(--faint)] hover:text-[var(--text)]"
                  )}
                >
                  {range} يوم
                </button>
              ))}
            </div>
          </div>
          <div className="mt-4 flex items-baseline gap-3">
            <span className="font-display text-2xl font-black">
              <CountUp value={logs.length} />
            </span>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--green)]">
              <TrendingUp size={13} /> إجمالي العمليات المسجّلة
            </span>
          </div>
          <div className="mt-3 h-[175px]">
            <InteractiveAreaChart data={chartData} height={175} />
          </div>
          <div className="mt-2 flex justify-between text-[10px] text-[var(--faint)]" dir="ltr">
            {chartData
              .filter((_, i) => chartRange === "7" || i % 5 === 0 || i === chartData.length - 1)
              .map((item, i) => (
                <span key={`${item.label}-${i}`}>{item.label}</span>
              ))}
          </div>
        </section>

        {/* Quick Actions + Expiring Soon */}
        <section className="prism-card p-5 xl:col-span-4">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-sm font-bold">إجراءات سريعة</h3>
            <Zap size={16} className="text-[var(--amber)]" />
          </div>
          <div className="mt-3.5 grid grid-cols-2 gap-2.5">
            {[
              { label: "مفتاح جديد", icon: KeyRound, page: "generate-key" as const, color: "text-[var(--purple)] bg-[rgba(168,85,247,0.12)]" },
              { label: "الحسابات", icon: UsersRound, page: "accounts" as const, color: "text-[var(--cyan)] bg-[rgba(0,240,255,0.1)]" },
              { label: "المفاتيح", icon: Layers3, page: "keys-list" as const, color: "text-[var(--pink)] bg-[rgba(255,45,149,0.1)]" },
              { label: "الحظر", icon: ShieldBan, page: "blacklist" as const, color: "text-[var(--amber)] bg-[rgba(255,191,92,0.1)]" },
            ].map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => actions.navigate(item.page)}
                className="group flex flex-col items-start gap-2.5 rounded-2xl border border-[var(--line)] bg-[var(--input-bg)] p-3 text-right transition-all hover:-translate-y-0.5 hover:border-[rgba(0,240,255,0.32)]"
              >
                <span className={cn("grid h-8 w-8 place-items-center rounded-xl", item.color)}>
                  <item.icon size={15} />
                </span>
                <span className="flex w-full items-center justify-between text-xs font-bold">
                  {item.label}
                  <ChevronLeft size={13} className="text-[var(--faint)] transition-transform group-hover:-translate-x-0.5" />
                </span>
              </button>
            ))}
          </div>

          <div className="mt-5 border-t border-[var(--line)] pt-4">
            <div className="mb-2.5 flex items-center justify-between">
              <h4 className="text-xs font-bold">أقرب المفاتيح انتهاءً</h4>
              <button type="button" onClick={() => actions.navigate("keys-list")} className="text-[11px] font-semibold text-[var(--cyan)] hover:underline">
                عرض الكل
              </button>
            </div>
            <div className="space-y-2">
              {expiringSoon.length ? (
                expiringSoon.map((key) => {
                  const rem = Math.max(0, (key.expiry || 0) - now);
                  const critical = rem < 86400000;
                  return (
                    <div key={key.code} className="flex items-center gap-2.5 rounded-xl border border-[var(--line)] bg-[var(--input-bg)] px-2.5 py-2">
                      <span className={cn("grid h-7 w-7 shrink-0 place-items-center rounded-lg", critical ? "bg-[rgba(255,45,149,0.12)] text-[var(--pink)]" : "bg-[rgba(0,240,255,0.1)] text-[var(--cyan)]")}>
                        <Clock3 size={13} />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="key-code truncate text-[11px] font-bold">{key.code}</div>
                        <div className="key-code mt-0.5 text-[10px] text-[var(--faint)]">{formatDuration(rem)}</div>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="py-4 text-center text-xs text-[var(--faint)]">لا توجد مفاتيح نشطة حالياً.</div>
              )}
            </div>
          </div>
        </section>

        {/* Recent Members */}
        <section className="prism-card overflow-hidden xl:col-span-7">
          <div className="flex items-center justify-between border-b border-[var(--line)] px-5 py-4">
            <div>
              <h3 className="font-display text-sm font-bold">أحدث الأعضاء</h3>
              <p className="mt-0.5 text-xs text-[var(--faint)]">آخر الحسابات المسجّلة في المنصة</p>
            </div>
            <button type="button" onClick={() => actions.navigate("accounts")} className="btn btn-ghost btn-sm text-xs">
              عرض الكل <ArrowLeft size={13} />
            </button>
          </div>
          {recentMembers.length ? (
            <div className="divide-y divide-[var(--line)]">
              {recentMembers.map((member) => (
                <div key={member.email} className="flex items-center gap-3 px-5 py-3 transition-colors hover:bg-[var(--surface-hover)]">
                  <Avatar name={member.username} size={36} online={member.isOnline} />
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-xs font-bold">{member.username}</div>
                    <div className="truncate text-[11px] text-[var(--faint)]" dir="ltr">
                      {member.email}
                    </div>
                  </div>
                  <StatusPill status={member.isOnline ? "online" : "offline"} />
                  <span className="hidden text-[11px] text-[var(--faint)] sm:inline">{formatRelative(member.createdAt)}</span>
                </div>
              ))}
            </div>
          ) : (
            <EmptyState icon={UsersRound} title="لا يوجد أعضاء بعد" description="ستظهر الحسابات الجديدة هنا فور تسجيلها." />
          )}
        </section>

        {/* Broadcast Studio */}
        <section className="prism-card p-5 xl:col-span-5">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-display flex items-center gap-2 text-sm font-bold">
                <Megaphone size={16} className="text-[var(--pink)]" /> بث إشعار للجميع
              </h3>
              <p className="mt-0.5 text-xs text-[var(--faint)]">يصل لكل الأعضاء فور الإرسال</p>
            </div>
          </div>

          <div className="mt-3.5 flex items-center gap-1.5">
            {(
              [
                { id: "info", label: "معلومة", cls: "chip-cyan" },
                { id: "success", label: "تحديث", cls: "chip-green" },
                { id: "warning", label: "تنبيه هام", cls: "chip-amber" },
              ] as const
            ).map((tone) => (
              <button
                key={tone.id}
                type="button"
                onClick={() => setBroadcastTone(tone.id)}
                className={cn("chip cursor-pointer transition-all", broadcastTone === tone.id ? tone.cls : "opacity-60 hover:opacity-100")}
              >
                {tone.label}
              </button>
            ))}
          </div>

          <textarea
            value={broadcastText}
            onChange={(e) => setBroadcastText(e.target.value)}
            placeholder="اكتب الإشعار الذي سيظهر لجميع المستخدمين..."
            maxLength={360}
            className="mt-3 block h-24 w-full resize-none rounded-2xl border border-[var(--line)] bg-[var(--input-bg)] p-3.5 text-xs leading-6 outline-none transition-colors placeholder:text-[var(--faint)] focus:border-[rgba(0,240,255,0.45)]"
          />

          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
            <span className="tabular text-[11px] text-[var(--faint)]">{broadcastText.length} / 360</span>
            <button type="button" disabled={sendingBroadcast} onClick={() => void sendBroadcast()} className="btn btn-pink btn-sm">
              <Send size={13} /> {sendingBroadcast ? "جارٍ البث..." : "إرسال الإشعار"}
            </button>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-[var(--line)] pt-4">
            <div className="inner-well flex items-center gap-2.5 p-3">
              <Fingerprint size={16} className="text-[var(--pink)]" />
              <div>
                <div className="tabular text-sm font-bold">{blacklist.length}</div>
                <div className="text-[11px] text-[var(--faint)]">أجهزة محظورة</div>
              </div>
            </div>
            <div className="inner-well flex items-center gap-2.5 p-3">
              <LockKeyhole size={16} className="text-[var(--green)]" />
              <div>
                <div className="tabular text-sm font-bold">{onlineCount}</div>
                <div className="text-[11px] text-[var(--faint)]">جلسات نشطة</div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

function UserHome() {
  const { profile, activeKey, now, actions } = useWorkspace();
  const status = activeKey ? getKeyStatus(activeKey, now) : null;
  const remaining = activeKey?.expiry ? Math.max(0, activeKey.expiry - now) : 0;
  const progress = activeKey ? progressPercent(activeKey.expiry, activeKey.durationMs, now) : 0;
  const isActive = status === "active" && Boolean(activeKey);

  return (
    <>
      <PageHeading
        eyebrow="مساحتك الشخصية"
        title={
          <>
            أهلاً بك، <span className="gradient-text">{profile.username}</span>
          </>
        }
        description="مركز التحكم الخاص بك — راقب اشتراكك وافتح المنصة مباشرة."
        actions={
          <span className="chip chip-green h-9 rounded-xl px-3">
            <ShieldCheck size={13} /> جلسة آمنة · 5 دقائق
          </span>
        }
      />

      {/* Member Vault Hero */}
      <section className={cn("vault-banner hud-frame mb-5 p-6 sm:p-8", !isActive && "vault-banner-pink")}>
        <div className="banner-mesh" />
        <div className="relative z-[1] grid gap-6 lg:grid-cols-[1.25fr_.75fr] lg:items-center">
          <div>
            <span className={cn("chip mb-3.5", isActive ? "chip-green" : "chip-pink")}>
              <Sparkles size={12} />
              {isActive ? "وصولك مفعّل وجاهز" : "جاهز للانطلاق؟"}
            </span>
            <h2 className="font-display text-[clamp(1.4rem,2.7vw,2.15rem)] font-black leading-[1.45] tracking-tight">
              {isActive ? (
                <>
                  كل شيء جاهز يا <span className="gradient-text-cyan">{profile.username}</span>
                </>
              ) : (
                <>
                  مفتاح واحد يفتح لك <span className="gradient-text-pink">كل الحلول</span>
                </>
              )}
            </h2>
            <p className="mt-2.5 max-w-xl text-sm leading-7 text-[var(--muted)]">
              {isActive ? (
                <>
                  وصولك سارٍ إلى <bdi dir="ltr">{formatAllowedLevels(activeKey?.allowedLevels)}</bdi> وينتهي في{" "}
                  {formatDate(activeKey?.expiry, true)}.
                </>
              ) : (
                "أدخل كود المفتاح المكوّن من 20 حرفاً ورقماً لفتح منصة الحلول فوراً وربطها بجهازك بأمان."
              )}
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              {isActive ? (
                <a href={QUREO_LOGIN_URL} target="_blank" rel="noreferrer" className="btn btn-primary h-11">
                  <MonitorPlay size={16} /> فتح المنصة الآن
                </a>
              ) : (
                <button type="button" className="btn btn-primary h-11" onClick={() => actions.navigate("key-input")}>
                  <KeyRound size={16} /> تفعيل مفتاح الوصول
                </button>
              )}
              {isActive && (
                <button type="button" className="btn btn-secondary h-11" onClick={() => actions.navigate("page-solve")}>
                  <Sparkles size={15} /> الحلول داخل البوابة
                </button>
              )}
              <button type="button" className="btn btn-secondary h-11" onClick={() => actions.navigate("faq")}>
                <CircleHelp size={15} /> الأسئلة الشائعة
              </button>
            </div>
          </div>

          {/* Live Access Gauge */}
          <div className="inner-well flex flex-col items-center gap-3 p-5 text-center sm:flex-row sm:text-right">
            <ProgressRing
              value={isActive ? progress : 0}
              size={94}
              stroke={7}
              label={isActive ? `${Math.round(progress)}%` : "—"}
              sublabel="متبقي"
            />
            <div className="min-w-0 flex-1 space-y-2">
              <div>
                <div className="text-[11px] text-[var(--faint)]">حالة الاشتراك</div>
                <div className="mt-0.5 text-sm font-bold">
                  {isActive ? "نشط ومفعّل" : status === "expired" ? "منتهي الصلاحية" : "بانتظار مفتاح"}
                </div>
              </div>
              <div className="rounded-xl border border-[var(--line)] bg-black/20 px-3 py-2">
                <div className="text-[10px] text-[var(--faint)]">العدّاد المباشر</div>
                <div className="key-code mt-0.5 text-sm font-bold text-[var(--cyan)]">
                  {isActive ? formatDuration(remaining) : "00:00:00"}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Unlocked pages quick launch */}
      {isActive && activeKey && (
        <section className="stagger-grid mb-5 grid gap-3.5 sm:grid-cols-2">
          {activeKey.pages.map((pageId) => {
            const isSolve = pageId === "page-solve";
            return (
              <SpotlightCard key={pageId} accent={isSolve ? "cyan" : "purple"} className="p-5">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3.5">
                    <span
                      className={cn(
                        "grid h-12 w-12 place-items-center rounded-2xl border",
                        isSolve
                          ? "border-[rgba(0,240,255,0.28)] bg-[rgba(0,240,255,0.1)] text-[var(--cyan)]"
                          : "border-[rgba(168,85,247,0.28)] bg-[rgba(168,85,247,0.12)] text-[var(--purple)]"
                      )}
                    >
                      {isSolve ? <MonitorPlay size={22} /> : <FlaskConical size={22} />}
                    </span>
                    <div>
                      <h3 className="font-display text-base font-bold">{isSolve ? "حل المنصة (Qureo)" : "مساحة الاختبار"}</h3>
                      <p className="mt-0.5 text-xs text-[var(--muted)]">
                        {isSolve ? formatAllowedLevels(activeKey.allowedLevels) : "فحص جاهزية الجلسة والمفتاح"}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => actions.navigate(isSolve ? "page-solve" : "page-test")}
                  >
                    دخول <ChevronLeft size={14} />
                  </button>
                </div>
              </SpotlightCard>
            );
          })}
        </section>
      )}

      {/* Active Key Summary Pass */}
      {isActive && activeKey && (
        <section className="holo-pass mb-5 p-5 sm:p-6">
          <div className="relative z-[1] flex flex-wrap items-center justify-between gap-3 border-b border-[var(--line)] pb-4">
            <div>
              <div className="text-[11px] font-semibold text-[var(--cyan)]">بطاقة الوصول النشطة</div>
              <div className="key-code mt-1 text-base font-bold sm:text-lg">{activeKey.code}</div>
            </div>
            <div className="flex items-center gap-2">
              <CopyButton value={activeKey.code} onCopied={() => actions.toast("success", "تم نسخ كود المفتاح.")} />
              <button type="button" className="btn btn-secondary btn-sm" onClick={() => actions.navigate("key-input")}>
                التفاصيل
              </button>
            </div>
          </div>
          <div className="relative z-[1] mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { label: "الأجهزة", value: `${activeKey.devicesUsed?.length || 0} / ${activeKey.deviceLimit}`, ltr: true },
              { label: "المدة الكلية", value: formatShortDuration(activeKey.durationMs) },
              { label: "تاريخ التفعيل", value: formatDate(activeKey.claimedAt, true) },
              { label: "المستويات", value: formatAllowedLevels(activeKey.allowedLevels), ltr: activeKey.allowedLevels !== "all" },
            ].map((item) => (
              <div key={item.label} className="inner-well p-3">
                <div className="text-[11px] text-[var(--faint)]">{item.label}</div>
                <div className="tabular mt-1 truncate text-xs font-bold">
                  {item.ltr ? <bdi dir="ltr">{item.value}</bdi> : item.value}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Feature highlights */}
      <div className="stagger-grid grid gap-3.5 md:grid-cols-3">
        {[
          { icon: ShieldCheck, title: "وصول مشفّر ومحمي", desc: "ربط دقيق بحسابك وجهازك مع حماية فورية من المشاركة.", accent: "green" as const, cls: "text-[var(--green)] bg-[rgba(34,230,160,0.1)] border-[rgba(34,230,160,0.24)]" },
          { icon: Zap, title: "تفعيل خلال ثانية", desc: "العدّاد يبدأ من لحظة إدخالك للمفتاح ويفتح الصفحات تلقائياً.", accent: "purple" as const, cls: "text-[var(--purple)] bg-[rgba(168,85,247,0.12)] border-[rgba(168,85,247,0.26)]" },
          { icon: TimerReset, title: "قفل تلقائي ذكي", desc: "تُغلق الجلسة تلقائياً بعد 5 دقائق دون أي تفاعل لحمايتك.", accent: "cyan" as const, cls: "text-[var(--cyan)] bg-[rgba(0,240,255,0.1)] border-[rgba(0,240,255,0.24)]" },
        ].map((item) => (
          <SpotlightCard key={item.title} accent={item.accent} className="p-5">
            <span className={cn("grid h-10 w-10 place-items-center rounded-xl border", item.cls)}>
              <item.icon size={18} />
            </span>
            <h3 className="font-display mt-3.5 text-sm font-bold">{item.title}</h3>
            <p className="mt-1.5 text-xs leading-6 text-[var(--muted)]">{item.desc}</p>
          </SpotlightCard>
        ))}
      </div>

      {/* Support Banner */}
      <section className="prism-card mt-5 flex flex-wrap items-center justify-between gap-4 border-[rgba(0,240,255,0.22)] p-5">
        <div className="flex items-center gap-3.5">
          <span className="hex-badge grid h-12 w-12 shrink-0 place-items-center bg-gradient-to-br from-[rgba(0,240,255,0.22)] to-[rgba(168,85,247,0.22)] text-[var(--cyan)]">
            <MessageCircle size={20} />
          </span>
          <div>
            <h3 className="font-display text-sm font-bold">تحتاج مساعدة أو تجديد للمفتاح؟</h3>
            <p className="mt-0.5 text-xs text-[var(--muted)]">تواصل معنا مباشرة عبر واتساب للاستفسار عن الباقات أو الدعم الفني.</p>
          </div>
        </div>
        <a
          href={whatsappUrl()}
          target="_blank"
          rel="noreferrer"
          className="btn btn-primary btn-sm h-10 px-5"
        >
          <MessageCircle size={14} /> تواصل مع الدعم
        </a>
      </section>
    </>
  );
}

export default function HomePage() {
  const { isAdmin } = useWorkspace();
  return isAdmin ? <AdminHome /> : <UserHome />;
}
