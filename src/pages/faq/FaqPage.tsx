import { useMemo, useState } from "react";
import {
  ArrowLeft,
  ChevronDown,
  CircleHelp,
  Clock3,
  KeyRound,
  Laptop,
  LifeBuoy,
  LockKeyhole,
  MessageCircle,
  Search,
  ShieldCheck,
  Sparkles,
  UserRound,
} from "lucide-react";
import { useWorkspace } from "@/core/WorkspaceProvider";
import { PageHeading, SearchInput } from "@/components/shared/ui";
import { cn } from "@/utils/cn";

const faqs = [
  {
    category: "البداية",
    question: "إزاي أشتري مفتاح وأفتح المنصة؟",
    answer: "تقدر تشتري مفتاح من خلال التواصل معنا على الواتساب. بعد الدفع هيتم إعطاؤك كود مكوّن من 20 حرفاً ورقماً. تروح لصفحة «تفعيل المفتاح»، تلصق الكود، والمنصة هتفتح معاك فوراً مع ربطه بحسابك وجهازك.",
    icon: KeyRound,
  },
  {
    category: "الحساب",
    question: "نسيت كلمة المرور، أعمل إيه؟",
    answer: "من شاشة الدخول اضغط «نسيت كلمة المرور؟»، أدخل بريدك الإلكتروني، وهيوصلك رابط إعادة التعيين خلال دقائق. لو ما لقيتش الرسالة راجع مجلد الرسائل غير المرغوب فيها أو كلّمنا على الواتساب.",
    icon: LockKeyhole,
  },
  {
    category: "المفاتيح",
    question: "ليه المفتاح بيخلص وبيتقفل؟",
    answer: "كل مفتاح له مدة صلاحية محددة تبدأ من لحظة أول تفعيل، لضمان استمرارية الخدمة وجودتها. لما المدة تخلص، الصفحة بتتقفل تلقائياً، وتقدر تجدد المفتاح بسهولة بالتواصل معنا.",
    icon: Clock3,
  },
  {
    category: "الأجهزة",
    question: "أنا مسجل من جهاز، إزاي أدخل من جهاز تاني؟",
    answer: "المفاتيح بتسمح بعدد محدد من الأجهزة. لو عايز تدخل من جهاز تاني، تواصل معنا لمسح الجهاز القديم من إعدادات المفتاح، أو اختر مفتاحاً بمزيد من الأجهزة.",
    icon: Laptop,
  },
  {
    category: "المحتوى",
    question: "هل الأكواد والحلول بتتحدّث؟",
    answer: "أيوة، بنراجع المستويات باستمرار، ولو في أي تعديل أو إضافة جديدة بنحطها فوراً وهتظهر ليك تلقائياً.",
    icon: Sparkles,
  },
  {
    category: "البداية",
    question: "إيه هي المنصة بالظبط وإيه اللي هتستفيده؟",
    answer: "المنصة هي تجميعة حلول ومراجع لمستويات كورس JavaScript، بتوفّر عليك وقت ومجهود كبير في البحث والتفكير، ومرتّبة حسب المستويات المسموحة في اشتراكك.",
    icon: CircleHelp,
  },
  {
    category: "الأمان",
    question: "إيه اللي بيحمي حسابي على Neon Cloud؟",
    answer: "نستخدم Firebase Authentication لجلسات آمنة، وتحقق من بصمة الجهاز، وحظر فوري للأجهزة المخالفة. وكمان الجلسة بتسجّل خروج تلقائي بعد 5 دقائق من عدم التفاعل، وبتتمسح بمجرد إغلاق التبويب.",
    icon: ShieldCheck,
  },
  {
    category: "الحساب",
    question: "إزاي أتواصل مع الدعم؟",
    answer: "تقدر تتواصل معانا مباشرة من زرار الواتساب الموجود في الرئيسية أو في القائمة الجانبية. فريق الدعم متاح لمساعدتك في التفعيل أو التجديد أو أي استفسار.",
    icon: LifeBuoy,
  },
];

const categories = ["الكل", "البداية", "الحساب", "المفاتيح", "الأجهزة", "المحتوى", "الأمان"];

export default function FaqPage() {
  const { actions, profile } = useWorkspace();
  const [openIndex, setOpenIndex] = useState(0);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("الكل");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return faqs.filter((faq) => {
      const catOk = category === "الكل" || faq.category === category;
      const qOk = !q || faq.question.toLowerCase().includes(q) || faq.answer.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [search, category]);

  return (
    <>
      <PageHeading
        eyebrow="مركز المساعدة"
        title="الأسئلة الشائعة"
        description="إجابات واضحة لكل ما يخص المفاتيح، الحساب، والأمان."
        actions={
          <a href="https://wa.me/201148553564" target="_blank" rel="noreferrer" className="btn btn-secondary btn-sm h-9">
            <MessageCircle size={14} /> تحدث مع الدعم
          </a>
        }
      />

      <div className="grid gap-5 lg:grid-cols-[1fr_300px]">
        <section>
          <div className="prism-card mb-4 flex flex-wrap items-center justify-between gap-3 p-4">
            <div className="flex flex-wrap gap-1.5">
              {categories.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => {
                    setCategory(item);
                    setOpenIndex(0);
                  }}
                  className={cn(
                    "h-8 rounded-xl border px-3 text-xs font-semibold transition-colors",
                    category === item
                      ? "border-[rgba(0,240,255,0.38)] bg-[rgba(0,240,255,0.1)] text-[var(--cyan)]"
                      : "border-transparent text-[var(--muted)] hover:bg-[var(--surface-hover)] hover:text-[var(--text)]"
                  )}
                >
                  {item}
                </button>
              ))}
            </div>
            <SearchInput value={search} onChange={setSearch} placeholder="ابحث في الأسئلة..." className="sm:w-[220px]" />
          </div>

          <div className="space-y-2.5">
            {filtered.length ? (
              filtered.map((faq, index) => {
                const isOpen = openIndex === index;
                return (
                  <article
                    key={faq.question}
                    className={cn(
                      "prism-card overflow-hidden transition-all duration-300",
                      isOpen && "border-[rgba(0,240,255,0.32)]"
                    )}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? -1 : index)}
                      className="flex w-full items-center gap-3.5 p-4 text-right"
                      aria-expanded={isOpen}
                    >
                      <span
                        className={cn(
                          "grid h-9 w-9 shrink-0 place-items-center rounded-xl border transition-colors",
                          isOpen
                            ? "border-[rgba(0,240,255,0.32)] bg-[rgba(0,240,255,0.1)] text-[var(--cyan)]"
                            : "border-[var(--line)] bg-[var(--input-bg)] text-[var(--muted)]"
                        )}
                      >
                        <faq.icon size={16} />
                      </span>
                      <div className="min-w-0 flex-1">
                        <h3 className="text-sm font-bold leading-6">{faq.question}</h3>
                        <span className="text-[11px] text-[var(--faint)]">{faq.category}</span>
                      </div>
                      <span
                        className={cn(
                          "grid h-7 w-7 shrink-0 place-items-center rounded-lg border border-[var(--line)] text-[var(--faint)] transition-all duration-300",
                          isOpen && "rotate-180 border-[rgba(0,240,255,0.35)] bg-[rgba(0,240,255,0.1)] text-[var(--cyan)]"
                        )}
                      >
                        <ChevronDown size={15} />
                      </span>
                    </button>
                    <div className={cn("grid transition-all duration-300", isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")}>
                      <div className="overflow-hidden">
                        <p className="border-t border-[var(--line)] px-4 py-3.5 pr-[64px] text-xs leading-7 text-[var(--muted)]">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </article>
                );
              })
            ) : (
              <div className="prism-card p-12 text-center">
                <Search size={24} className="mx-auto text-[var(--faint)]" />
                <h3 className="font-display mt-3 text-sm font-bold">لا توجد إجابة مطابقة</h3>
                <p className="mt-1 text-xs text-[var(--faint)]">جرّب كلمة أخرى أو تواصل مع الدعم مباشرة.</p>
              </div>
            )}
          </div>
        </section>

        <aside className="space-y-4">
          <div className="holo-pass p-5">
            <div className="relative z-[1]">
              <span className="hex-badge mb-3 grid h-11 w-11 place-items-center bg-[rgba(168,85,247,0.2)] text-[var(--purple)]">
                <LifeBuoy size={19} />
              </span>
              <h3 className="font-display text-sm font-bold">لسه محتاج مساعدة؟</h3>
              <p className="mt-1.5 text-xs leading-6 text-[var(--muted)]">
                فريقنا جاهز يجاوبك على أي استفسار بخصوص التفعيل أو التجديد.
              </p>
              <a
                href="https://wa.me/201148553564?text=%D9%85%D8%B1%D8%AD%D8%A8%D8%A7%D9%8B%D8%8C%20%D8%A3%D8%AD%D8%AA%D8%A7%D8%AC%20%D9%85%D8%B3%D8%A7%D8%B9%D8%AF%D8%A9"
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary btn-sm mt-4 h-10 w-full"
              >
                <MessageCircle size={14} /> تواصل عبر واتساب
              </a>
            </div>
          </div>

          <div className="prism-card p-4">
            <h3 className="flex items-center gap-2 text-xs font-bold">
              <UserRound size={14} className="text-[var(--cyan)]" /> بيانات حسابك
            </h3>
            <div className="mt-3 space-y-2 text-xs">
              <div className="flex justify-between"><span className="text-[var(--faint)]">الاسم</span><span className="font-semibold">{profile.username}</span></div>
              <div className="flex justify-between gap-2"><span className="text-[var(--faint)]">البريد</span><span className="truncate font-semibold" dir="ltr">{profile.email}</span></div>
              <div className="flex justify-between"><span className="text-[var(--faint)]">الجلسة</span><span className="inline-flex items-center gap-1 font-semibold text-[var(--green)]"><span className="status-dot online" /> محمية</span></div>
            </div>
          </div>

          <div className="rounded-2xl border border-[rgba(34,230,160,0.22)] bg-[rgba(34,230,160,0.05)] p-4">
            <div className="flex items-center gap-1.5 text-xs font-bold text-[var(--green)]">
              <ShieldCheck size={14} /> تذكير أمني
            </div>
            <p className="mt-1.5 text-xs leading-6 text-[var(--muted)]">
              لا تشارك كلمة المرور مع أي شخص — فريق الدعم لا يطلبها أبداً.
            </p>
          </div>

          <button type="button" onClick={() => actions.navigate("home")} className="flex w-full items-center justify-center gap-1.5 text-xs font-semibold text-[var(--faint)] hover:text-[var(--text)]">
            العودة للرئيسية <ArrowLeft size={12} />
          </button>
        </aside>
      </div>
    </>
  );
}
