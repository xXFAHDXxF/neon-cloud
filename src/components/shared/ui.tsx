import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type MouseEvent as ReactMouseEvent,
  type ReactNode,
} from "react";
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Copy,
  Info,
  Loader2,
  Moon,
  Search,
  ShieldCheck,
  Sun,
  X,
  XCircle,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/utils/cn";
import { formatNumber, initials } from "@/utils/formatters";
import type { KeyStatus } from "@/core/types";

/** Hexagonal Prism brand mark */
export function Brand({
  compact = false,
  size = "md",
  className,
}: {
  compact?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const id = useId();
  const dim = size === "lg" ? 48 : size === "sm" ? 34 : 40;
  return (
    <div className={cn("flex items-center gap-2.5 select-none", className)}>
      <span className="relative grid shrink-0 place-items-center" style={{ width: dim, height: dim }}>
        <svg viewBox="0 0 64 64" width={dim} height={dim} aria-hidden="true">
          <defs>
            <linearGradient id={`${id}-g`} x1="0" y1="0" x2="1" y2="1">
              <stop stopColor="#00f0ff" />
              <stop offset="0.5" stopColor="#a855f7" />
              <stop offset="1" stopColor="#ff2d95" />
            </linearGradient>
            <linearGradient id={`${id}-f`} x1="0" y1="0" x2="1" y2="1">
              <stop stopColor="#00f0ff" stopOpacity="0.22" />
              <stop offset="1" stopColor="#ff2d95" stopOpacity="0.18" />
            </linearGradient>
          </defs>
          <polygon
            points="32,3 57,17.5 57,46.5 32,61 7,46.5 7,17.5"
            fill={`url(#${id}-f)`}
            stroke={`url(#${id}-g)`}
            strokeWidth="2.8"
          />
          <polygon
            points="32,12 49,22 49,42 32,52 15,42 15,22"
            fill="none"
            stroke={`url(#${id}-g)`}
            strokeWidth="1.2"
            opacity="0.45"
          />
          <path d="m35 17-10 15h7l-3 15 11-17h-7l2-13Z" fill={`url(#${id}-g)`} />
        </svg>
      </span>
      {!compact && (
        <div className="min-w-0 leading-none">
          <div className="font-display flex items-center gap-1.5 text-[15px] font-black tracking-tight" dir="ltr">
            <span>NEON</span>
            <span className="gradient-text">CLOUD</span>
          </div>
          <div className="mt-1 text-[10px] font-medium tracking-[0.14em] text-[var(--faint)]" dir="ltr">
            PRISM VAULT
          </div>
        </div>
      )}
    </div>
  );
}

/** Card with subtle cursor-following neon spotlight */
export function SpotlightCard({
  children,
  className,
  interactive = true,
  accent = "cyan",
}: {
  children: ReactNode;
  className?: string;
  interactive?: boolean;
  accent?: "cyan" | "purple" | "pink" | "green";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<{ x: number; y: number; active: boolean }>({ x: 0, y: 0, active: false });
  const glow = {
    cyan: "rgba(0,240,255,0.12)",
    purple: "rgba(168,85,247,0.14)",
    pink: "rgba(255,45,149,0.13)",
    green: "rgba(34,230,160,0.12)",
  }[accent];

  const handleMove = (event: ReactMouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    setPos({ x: event.clientX - rect.left, y: event.clientY - rect.top, active: true });
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={() => setPos((p) => ({ ...p, active: false }))}
      className={cn("prism-card overflow-hidden", interactive && "prism-card-interactive", className)}
    >
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: pos.active ? 1 : 0,
          background: `radial-gradient(260px circle at ${pos.x}px ${pos.y}px, ${glow}, transparent 70%)`,
        }}
      />
      <div className="relative z-[1]">{children}</div>
    </div>
  );
}

/** Smooth count-up animation for KPI numbers */
export function CountUp({ value, duration = 650 }: { value: number; duration?: number }) {
  const [display, setDisplay] = useState(value);
  const prevRef = useRef(value);

  useEffect(() => {
    const from = prevRef.current;
    const to = value;
    if (from === to) return undefined;
    prevRef.current = to;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(Math.round(from + (to - from) * eased));
      if (t < 1) raf = window.requestAnimationFrame(tick);
    };
    raf = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(raf);
  }, [value, duration]);

  return <span className="tabular">{formatNumber(display)}</span>;
}

export function ThemeToggle({
  theme,
  onToggle,
  className,
}: {
  theme: "dark" | "light";
  onToggle: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className={cn("btn-icon group", className)}
      aria-label={theme === "dark" ? "التبديل إلى الوضع الفاتح" : "التبديل إلى الوضع الداكن"}
      title={theme === "dark" ? "الوضع الفاتح" : "الوضع الداكن"}
    >
      <span className="transition-transform duration-500 group-hover:rotate-45">
        {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
      </span>
    </button>
  );
}

export function StatusPill({ status }: { status: KeyStatus | "online" | "offline" }) {
  if (status === "active" || status === "online") {
    return (
      <span className="chip chip-green">
        <span className="status-dot online" />
        {status === "online" ? "متصل" : "نشط"}
      </span>
    );
  }
  if (status === "pending") {
    return (
      <span className="chip chip-purple">
        <span className="h-1.5 w-1.5 rounded-full bg-[var(--purple)]" />
        بانتظار التفعيل
      </span>
    );
  }
  if (status === "expired") {
    return (
      <span className="chip chip-danger">
        <span className="h-1.5 w-1.5 rounded-full bg-[var(--danger)]" />
        منتهي
      </span>
    );
  }
  return (
    <span className="chip">
      <span className="status-dot" />
      غير متصل
    </span>
  );
}

export function Avatar({
  name,
  size = 38,
  online,
  className,
}: {
  name: string;
  size?: number;
  online?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("relative shrink-0", className)} style={{ width: size, height: size }}>
      <div className="avatar-prism h-full w-full rounded-xl" style={{ fontSize: Math.max(10, size * 0.34) }}>
        {initials(name)}
      </div>
      {typeof online === "boolean" && (
        <span
          className={cn(
            "absolute -bottom-0.5 -left-0.5 h-3 w-3 rounded-full border-2 border-[var(--surface-solid)]",
            online ? "bg-[var(--green)] shadow-[0_0_8px_rgba(34,230,160,.8)]" : "bg-[var(--faint)]"
          )}
        />
      )}
    </div>
  );
}

export function PageHeading({
  eyebrow,
  title,
  description,
  actions,
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: string;
  actions?: ReactNode;
}) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div className="min-w-0">
        {eyebrow && (
          <div className="mb-2 inline-flex items-center gap-2 text-xs font-bold text-[var(--cyan)]">
            <span className="h-1.5 w-5 rounded-full bg-gradient-to-l from-[var(--cyan)] to-[var(--pink)]" />
            {eyebrow}
          </div>
        )}
        <h1 className="font-display text-[clamp(1.45rem,2.3vw,2rem)] font-black leading-snug tracking-tight">
          {title}
        </h1>
        {description && <p className="mt-1.5 text-sm text-[var(--muted)]">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </div>
  );
}

export function SearchInput({
  value,
  onChange,
  placeholder,
  className,
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  className?: string;
}) {
  return (
    <div className={cn("field h-10 w-full sm:w-[270px]", className)}>
      <span className="field-icon">
        <Search size={15} />
      </span>
      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
        className="pl-3 text-xs"
      />
    </div>
  );
}

export function CopyButton({
  value,
  label = "نسخ",
  onCopied,
  className,
}: {
  value: string;
  label?: string;
  onCopied?: () => void;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      className={cn("btn btn-secondary btn-sm", className)}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value);
          setCopied(true);
          onCopied?.();
          window.setTimeout(() => setCopied(false), 1500);
        } catch {
          onCopied?.();
        }
      }}
      title="نسخ إلى الحافظة"
    >
      {copied ? <Check size={13} className="text-[var(--green)]" /> : <Copy size={13} />}
      {label ? (copied ? "تم النسخ" : label) : null}
    </button>
  );
}

export function Modal({
  open,
  onClose,
  title,
  description,
  icon: Icon,
  tone = "default",
  children,
  footer,
  size = "md",
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  icon?: LucideIcon;
  tone?: "default" | "danger" | "warning" | "success" | "info";
  children?: ReactNode;
  footer?: ReactNode;
  size?: "sm" | "md" | "lg" | "xl";
}) {
  useEffect(() => {
    if (!open) return undefined;
    const handler = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handler);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  if (!open) return null;
  const toneStyles = {
    default: "bg-[rgba(168,85,247,.12)] text-[var(--purple)] border-[rgba(168,85,247,.28)]",
    danger: "bg-[rgba(255,77,109,.12)] text-[var(--danger)] border-[rgba(255,77,109,.28)]",
    warning: "bg-[rgba(255,191,92,.12)] text-[var(--amber)] border-[rgba(255,191,92,.28)]",
    success: "bg-[rgba(34,230,160,.12)] text-[var(--green)] border-[rgba(34,230,160,.28)]",
    info: "bg-[rgba(0,240,255,.1)] text-[var(--cyan)] border-[rgba(0,240,255,.26)]",
  }[tone];
  const widths = {
    sm: "max-w-[400px]",
    md: "max-w-[500px]",
    lg: "max-w-[640px]",
    xl: "max-w-[920px]",
  }[size];

  return (
    <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <div className={cn("modal-card", widths)} role="dialog" aria-modal="true" aria-label={title}>
        <div className="h-[2px] w-full bg-gradient-to-l from-[var(--cyan)] via-[var(--purple)] to-[var(--pink)] opacity-80" />
        <div className="flex items-start justify-between gap-4 p-5 pb-4">
          <div className="flex items-start gap-3">
            {Icon && (
              <span className={cn("grid h-10 w-10 shrink-0 place-items-center rounded-xl border", toneStyles)}>
                <Icon size={18} />
              </span>
            )}
            <div className="min-w-0">
              <h3 className="font-display text-base font-bold">{title}</h3>
              {description && <p className="mt-1 text-xs leading-5 text-[var(--muted)]">{description}</p>}
            </div>
          </div>
          <button type="button" className="btn-icon h-8 w-8" onClick={onClose} aria-label="إغلاق">
            <X size={15} />
          </button>
        </div>
        {children && <div className="px-5 pb-5">{children}</div>}
        {footer && (
          <div className="flex flex-wrap items-center justify-end gap-2 border-t border-[var(--line)] bg-[rgba(255,255,255,0.015)] px-5 py-3.5">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}

export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center px-6 py-14 text-center">
      <div className="relative mb-4 grid h-16 w-16 place-items-center">
        <span className="hex-badge absolute inset-0 bg-gradient-to-br from-[rgba(0,240,255,0.14)] via-[rgba(168,85,247,0.14)] to-[rgba(255,45,149,0.14)]" />
        <Icon size={24} strokeWidth={1.7} className="relative text-[var(--cyan)]" />
      </div>
      <h3 className="font-display text-base font-bold">{title}</h3>
      <p className="mt-1.5 max-w-sm text-xs leading-6 text-[var(--muted)]">{description}</p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

const toastIcons = { success: CheckCircle2, error: XCircle, info: Info };
const toastColors = {
  success: "text-[var(--green)]",
  error: "text-[var(--danger)]",
  info: "text-[var(--cyan)]",
};

export interface ToastItem {
  id: number;
  tone: "success" | "error" | "info";
  message: string;
}

export function ToastStack({ items, onDismiss }: { items: ToastItem[]; onDismiss: (id: number) => void }) {
  if (!items.length) return null;
  return (
    <div className="toast-stack" aria-live="polite">
      {items.map((item) => {
        const Icon = toastIcons[item.tone];
        return (
          <div key={item.id} className={cn("toast-card", item.tone)}>
            <Icon size={18} className={cn("mt-0.5 shrink-0", toastColors[item.tone])} />
            <div className="flex-1">{item.message}</div>
            <button
              type="button"
              className="shrink-0 text-[var(--faint)] transition-colors hover:text-[var(--text)]"
              onClick={() => onDismiss(item.id)}
              aria-label="إغلاق التنبيه"
            >
              <X size={14} />
            </button>
          </div>
        );
      })}
    </div>
  );
}

export function Spinner({ size = 16, className }: { size?: number; className?: string }) {
  return <Loader2 size={size} className={cn("animate-spin", className)} />;
}

export function InlineAlert({
  tone = "info",
  children,
}: {
  tone?: "info" | "warning" | "danger" | "success";
  children: ReactNode;
}) {
  const style = {
    info: "border-[rgba(0,240,255,.24)] bg-[rgba(0,240,255,.07)] text-[var(--cyan)]",
    warning: "border-[rgba(255,191,92,.26)] bg-[rgba(255,191,92,.07)] text-[var(--amber)]",
    danger: "border-[rgba(255,77,109,.28)] bg-[rgba(255,77,109,.08)] text-[var(--danger)]",
    success: "border-[rgba(34,230,160,.24)] bg-[rgba(34,230,160,.07)] text-[var(--green)]",
  }[tone];
  const Icon = tone === "danger" || tone === "warning" ? AlertTriangle : tone === "success" ? ShieldCheck : Info;
  return (
    <div className={cn("flex items-start gap-2.5 rounded-xl border px-3.5 py-2.5 text-xs leading-6", style)}>
      <Icon size={15} className="mt-0.5 shrink-0" />
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}

export function ProgressRing({
  value,
  size = 84,
  stroke = 6,
  label,
  sublabel,
  tone = "gradient",
}: {
  value: number;
  size?: number;
  stroke?: number;
  label: ReactNode;
  sublabel?: string;
  tone?: "gradient" | "cyan" | "danger" | "amber";
}) {
  const id = useId();
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.max(0, Math.min(100, value));
  const strokeColor =
    tone === "danger"
      ? "var(--danger)"
      : tone === "amber"
        ? "var(--amber)"
        : tone === "cyan"
          ? "var(--cyan)"
          : `url(#${id})`;
  return (
    <div className="relative grid shrink-0 place-items-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="var(--cyan)" />
            <stop offset="52%" stopColor="var(--purple)" />
            <stop offset="100%" stopColor="var(--pink)" />
          </linearGradient>
        </defs>
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="var(--track-bg)" strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={strokeColor}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={circumference - (clamped / 100) * circumference}
          style={{ transition: "stroke-dashoffset 600ms cubic-bezier(.22,1,.36,1)" }}
        />
      </svg>
      <div className="absolute text-center">
        <div className="font-display tabular text-sm font-extrabold leading-none">{label}</div>
        {sublabel && <div className="mt-1 text-[10px] text-[var(--faint)]">{sublabel}</div>}
      </div>
    </div>
  );
}

/** Multi-segment donut for key distribution */
export function DonutRing({
  segments,
  size = 118,
  stroke = 10,
  centerLabel,
  centerSub,
}: {
  segments: { value: number; color: string; label: string }[];
  size?: number;
  stroke?: number;
  centerLabel: ReactNode;
  centerSub: string;
}) {
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const total = segments.reduce((sum, s) => sum + s.value, 0);
  let offset = 0;

  return (
    <div className="relative grid shrink-0 place-items-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="var(--track-bg)" strokeWidth={stroke} />
        {total > 0 &&
          segments.map((seg) => {
            const len = (seg.value / total) * circumference;
            const dashOffset = -offset;
            offset += len;
            if (seg.value <= 0) return null;
            return (
              <circle
                key={seg.label}
                cx={size / 2}
                cy={size / 2}
                r={radius}
                fill="none"
                stroke={seg.color}
                strokeWidth={stroke}
                strokeDasharray={`${Math.max(2, len - 3)} ${circumference}`}
                strokeDashoffset={dashOffset}
                strokeLinecap="round"
                style={{ transition: "all 600ms cubic-bezier(.22,1,.36,1)" }}
              />
            );
          })}
      </svg>
      <div className="absolute text-center">
        <div className="font-display tabular text-xl font-black leading-none">{centerLabel}</div>
        <div className="mt-1 text-[10px] text-[var(--faint)]">{centerSub}</div>
      </div>
    </div>
  );
}

/** Interactive smooth area chart with hover tooltip */
export function InteractiveAreaChart({
  data,
  height = 170,
}: {
  data: { label: string; value: number }[];
  height?: number;
}) {
  const id = useId();
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);
  const width = 560;

  const points = useMemo(() => {
    const max = Math.max(...data.map((d) => d.value), 1);
    return data.map((item, index) => ({
      ...item,
      x: (index / Math.max(1, data.length - 1)) * width,
      y: height - 18 - (item.value / max) * (height - 38),
    }));
  }, [data, height]);

  const path = points
    .map((point, index) => {
      if (index === 0) return `M ${point.x} ${point.y}`;
      const prev = points[index - 1];
      const mid = (prev.x + point.x) / 2;
      return `C ${mid} ${prev.y}, ${mid} ${point.y}, ${point.x} ${point.y}`;
    })
    .join(" ");
  const area = `${path} L ${width} ${height} L 0 ${height} Z`;
  const active = hoverIdx !== null ? points[hoverIdx] : null;

  return (
    <div className="relative w-full" dir="ltr" onMouseLeave={() => setHoverIdx(null)}>
      <svg viewBox={`0 0 ${width} ${height}`} className="h-full w-full overflow-visible" preserveAspectRatio="none">
        <defs>
          <linearGradient id={`${id}-area`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--cyan)" stopOpacity="0.32" />
            <stop offset="55%" stopColor="var(--purple)" stopOpacity="0.14" />
            <stop offset="100%" stopColor="var(--pink)" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={`${id}-line`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="var(--cyan)" />
            <stop offset="50%" stopColor="var(--purple)" />
            <stop offset="100%" stopColor="var(--pink)" />
          </linearGradient>
        </defs>
        {[0.25, 0.5, 0.75].map((ratio) => (
          <line
            key={ratio}
            x1="0"
            x2={width}
            y1={height * ratio}
            y2={height * ratio}
            stroke="var(--line)"
            strokeDasharray="4 6"
          />
        ))}
        <path d={area} fill={`url(#${id}-area)`} />
        <path d={path} fill="none" stroke={`url(#${id}-line)`} strokeWidth="2.5" strokeLinecap="round" />
        {active && (
          <line x1={active.x} x2={active.x} y1={10} y2={height} stroke="var(--cyan)" strokeOpacity="0.4" strokeDasharray="3 4" />
        )}
        {points.map((point, index) => (
          <g key={index}>
            <rect
              x={point.x - width / Math.max(2, data.length * 2)}
              y={0}
              width={width / Math.max(1, data.length)}
              height={height}
              fill="transparent"
              onMouseEnter={() => setHoverIdx(index)}
            />
            <circle
              cx={point.x}
              cy={point.y}
              r={hoverIdx === index ? 5.5 : index === points.length - 1 ? 4 : 2.2}
              fill={hoverIdx === index ? "var(--cyan)" : index === points.length - 1 ? "var(--pink)" : "var(--purple)"}
              stroke={hoverIdx === index ? "rgba(0,240,255,0.35)" : "none"}
              strokeWidth="6"
              style={{ transition: "r 160ms ease" }}
            />
          </g>
        ))}
      </svg>
      {active && (
        <div
          className="pointer-events-none absolute top-1 z-10 -translate-x-1/2 rounded-xl border border-[var(--line-strong)] bg-[var(--surface-strong)] px-3 py-1.5 text-center shadow-xl backdrop-blur-xl"
          style={{ left: `${(active.x / width) * 100}%` }}
          dir="rtl"
        >
          <div className="tabular text-xs font-bold text-[var(--cyan)]">{active.value} عملية</div>
          <div className="text-[10px] text-[var(--faint)]">{active.label}</div>
        </div>
      )}
    </div>
  );
}
