"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  MessageCircle,
  Calculator,
  Package,
  Wrench,
  ArrowUpRight,
  ChevronRight,
} from "lucide-react";

/* ============================================================
   إعدادات اللغة
   ============================================================ */
type Lang = "ar" | "en" | "zh";
const LANGS: Lang[] = ["ar", "en", "zh"];
const STORAGE_KEY = "qaddour-lang";
const LANG_EVENT = "qaddour-lang-change";

/* ============================================================
   نصوص القسم
   ============================================================ */
const COPY: Record<
  Lang,
  {
    eyebrow: string;
    heading: string;
    headingHighlight: string;
    subtext: string;
    steps: { title: string; description: string }[];
    ctaLabel: string;
  }
> = {
  ar: {
    eyebrow: "رحلتك معنا",
    heading: "كيف نعمل معك",
    headingHighlight: "خطوة بخطوة؟",
    subtext:
      "من أول تواصل حتى الدعم المستمر. رحلة واضحة وسلسة نبنيها معك لضمان أفضل نتيجة.",
    steps: [
      {
        title: "تواصل معنا",
        description:
          "استشارة مجانية. نسمع احتياجك ونقترح الحل الأنسب بدون أي التزام.",
      },
      {
        title: "نحدد الاحتياج",
        description:
          "نحسب الحمل والسعة والمنتجات المناسبة. دراسة فنية دقيقة لمشروعك.",
      },
      {
        title: "نوفّر المنتج",
        description: "من المخزون مباشرة أو استيراد خاص بطلبيتك. مع ضمان حقيقي.",
      },
      {
        title: "دعم مستمر",
        description:
          "تركيب وصيانة ودعم فني طوال فترة الضمان. لأن علاقتنا لا تنتهي بالبيع.",
      },
    ],
    ctaLabel: "ابدأ رحلتك الآن",
  },
  en: {
    eyebrow: "Your Journey With Us",
    heading: "How we work",
    headingHighlight: "step by step?",
    subtext:
      "From first contact to ongoing support. A clear and smooth journey we build together for the best result.",
    steps: [
      {
        title: "Get in Touch",
        description:
          "A free consultation. We listen to your needs and suggest the best solution with no obligation.",
      },
      {
        title: "We Assess Your Needs",
        description:
          "We calculate load, capacity and the right products. A precise technical study for your project.",
      },
      {
        title: "We Deliver",
        description:
          "From stock or custom import for your order. With a real warranty.",
      },
      {
        title: "Ongoing Support",
        description:
          "Installation, maintenance and technical support throughout the warranty. Our relationship doesn't end at the sale.",
      },
    ],
    ctaLabel: "Start Your Journey",
  },
  zh: {
    eyebrow: "您的旅程",
    heading: "我们如何",
    headingHighlight: "一步步合作？",
    subtext: "从首次联系到持续支持。我们共同打造的清晰顺畅旅程，确保最佳结果。",
    steps: [
      {
        title: "联系我们",
        description: "免费咨询。我们倾听您的需求并推荐最佳方案，无任何义务。",
      },
      {
        title: "评估需求",
        description:
          "我们计算负载、容量和合适的产品。为您的项目提供精确的技术研究。",
      },
      {
        title: "交付产品",
        description: "从现货或按订单定制进口。附带真正的质保。",
      },
      {
        title: "持续支持",
        description: "安装、维护和质保期内全程技术支持。我们的关系不止于销售。",
      },
    ],
    ctaLabel: "开启您的旅程",
  },
};

/* ============================================================
   أيقونات الخطوات
   ============================================================ */
const STEP_ICONS = [MessageCircle, Calculator, Package, Wrench];

/* ============================================================
   Hook: قراءة اللغة
   ============================================================ */
function useQaddourLang(): Lang {
  const [lang, setLang] = useState<Lang>("ar");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY) as Lang | null;
      if (saved && LANGS.includes(saved)) setLang(saved);
    } catch {}

    const handler = (e: Event) => {
      const detail = (e as CustomEvent<{ lang: Lang }>).detail;
      if (detail?.lang && LANGS.includes(detail.lang)) setLang(detail.lang);
    };
    window.addEventListener(LANG_EVENT, handler as EventListener);
    return () =>
      window.removeEventListener(LANG_EVENT, handler as EventListener);
  }, []);

  return lang;
}

/* ============================================================
   Component: StepIcon — أيقونة الخطوة (مع حركة سموذ)
   ============================================================ */
function StepIcon({ index }: { index: number }) {
  const Icon = STEP_ICONS[index];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{
        duration: 0.6,
        delay: index * 0.15,
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover={{ scale: 1.08, y: -4 }}
      className="group relative cursor-pointer"
    >
      {/* حلقة خارجية تتوسع عند hover */}
      <motion.span
        aria-hidden
        className="absolute inset-0 rounded-2xl border-2 border-[#FF6B1A]/40"
        initial={{ scale: 1, opacity: 0 }}
        whileHover={{ scale: 1.35, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      />

      {/* الأيقونة الرئيسية */}
      <div
        className="relative flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 lg:w-20 lg:h-20 rounded-2xl transition-shadow duration-500 group-hover:shadow-[0_25px_50px_-12px_rgba(255,107,26,0.65)]"
        style={{
          background: "linear-gradient(135deg, #FF6B1A 0%, #E5570A 100%)",
          boxShadow:
            "0 15px 40px -12px rgba(255,107,26,0.55), 0 0 0 8px rgba(255,107,26,0.08), inset 0 1px 0 rgba(255,255,255,0.25)",
        }}
      >
        <Icon
          className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 text-white transition-transform duration-500 group-hover:rotate-6"
          strokeWidth={1.9}
        />

        {/* رقم صغير في الزاوية */}
        <span
          className="absolute -top-2 -end-2 flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#0F1B2D] text-white text-[10px] sm:text-[11px] font-bold tabular-nums tracking-wider transition-transform duration-500 group-hover:scale-110"
          style={{ boxShadow: "0 4px 12px rgba(15,27,45,0.35)" }}
        >
          {String(index + 1).padStart(2, "0")}
        </span>

        {/* نبضة خارجية */}
        <motion.span
          aria-hidden
          className="absolute inset-0 rounded-2xl pointer-events-none"
          style={{ background: "rgba(255,107,26,0.35)" }}
          animate={{ scale: [1, 1.5, 1], opacity: [0.6, 0, 0.6] }}
          transition={{
            duration: 2.8,
            repeat: Infinity,
            ease: "easeOut",
            delay: index * 0.4,
          }}
        />
      </div>
    </motion.div>
  );
}

/* ============================================================
   Component: FlowArrow — سهم بين الخطوات
   ============================================================ */
function FlowArrow({ index, isRTL }: { index: number; isRTL: boolean }) {
  return (
    <motion.div
      aria-hidden
      initial={{ opacity: 0, scale: 0.5 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{
        duration: 0.5,
        delay: index * 0.15 + 0.35,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="hidden lg:flex items-center justify-center"
    >
      <motion.div
        animate={{ x: isRTL ? [-4, 0, -4] : [4, 0, 4] }}
        transition={{
          duration: 1.8,
          repeat: Infinity,
          ease: "easeInOut",
          delay: index * 0.3,
        }}
      >
        <ChevronRight
          className="w-5 h-5 text-[#FF6B1A] rtl:rotate-180"
          strokeWidth={2.5}
        />
      </motion.div>
    </motion.div>
  );
}

/* ============================================================
   Component: HowWeWork
   ============================================================ */
export default function HowWeWork() {
  const lang = useQaddourLang();
  const t = COPY[lang];
  const isRTL = lang === "ar";

  return (
    <section
      id="how-we-work"
      className="relative w-full py-20 sm:py-28 overflow-hidden"
      style={{ background: "#F2F0EA" }}
    >
      {/* شبكة تقنية */}
      <svg
        aria-hidden
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{ opacity: 0.5 }}
      >
        <defs>
          <pattern
            id="how-grid"
            x="0"
            y="0"
            width="72"
            height="72"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 72 0 L 0 0 0 72"
              fill="none"
              stroke="rgba(15,27,45,0.05)"
              strokeWidth="1"
            />
          </pattern>
          <radialGradient id="how-fade" cx="50%" cy="50%" r="70%">
            <stop offset="0%" stopColor="white" stopOpacity="1" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </radialGradient>
          <mask id="how-mask">
            <rect width="100%" height="100%" fill="url(#how-fade)" />
          </mask>
        </defs>
        <rect
          width="100%"
          height="100%"
          fill="url(#how-grid)"
          mask="url(#how-mask)"
        />
      </svg>

      {/* توهج برتقالي */}
      <div
        aria-hidden
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[700px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(255,107,26,0.08) 0%, rgba(255,107,26,0.02) 45%, transparent 70%)",
          filter: "blur(100px)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* ============ Header ============ */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-3xl mx-auto mb-16 sm:mb-20"
        >
          <div className="inline-flex items-center gap-2 mb-5">
            <span className="block w-6 h-px bg-[#FF6B1A]" />
            <span className="text-[10px] sm:text-xs tracking-[0.24em] uppercase text-[#FF6B1A] font-bold">
              {t.eyebrow}
            </span>
            <span className="block w-6 h-px bg-[#FF6B1A]" />
          </div>

          <h2
            className="font-bold tracking-tight leading-[1.15] text-[#0F1B2D]"
            style={{ fontSize: "clamp(1.75rem, 4.5vw, 3.25rem)" }}
          >
            {t.heading}{" "}
            <span className="text-[#FF6B1A]">{t.headingHighlight}</span>
          </h2>

          <p className="mt-5 text-sm sm:text-base text-[#5A6473] leading-relaxed max-w-2xl mx-auto">
            {t.subtext}
          </p>
        </motion.div>

        {/* ============================================
            Timeline — 4 خطوات + أسهم بينها
            - ديسكتوب: [أيقونة] → [أيقونة] → [أيقونة] → [أيقونة]
            - موبايل: عمودي مع خط رأسي + أيقونة + نص
            ============================================ */}
        <div className="relative">
          {/* الخط الرأسي على الموبايل */}
          <div
            aria-hidden
            className="lg:hidden absolute top-[80px] bottom-[80px] start-[27px] sm:start-[31px] w-px pointer-events-none"
            style={{
              background:
                "repeating-linear-gradient(180deg, rgba(255,107,26,0.35) 0, rgba(255,107,26,0.35) 6px, transparent 6px, transparent 12px)",
            }}
          />

          {/* ديسكتوب: صف من 7 عناصر (4 أيقونات + 3 أسهم) */}
          <div className="hidden lg:flex items-start justify-between gap-4">
            {t.steps.map((step, i) => (
              <div key={i} className="contents">
                {/* الأيقونة + النص */}
                <div className="flex-1 flex flex-col items-center">
                  <StepIcon index={i} />

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{
                      duration: 0.7,
                      delay: i * 0.15 + 0.2,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="text-center mt-6"
                  >
                    <h3 className="text-base sm:text-lg font-bold text-[#0F1B2D] tracking-tight leading-snug mb-2 max-w-[220px] mx-auto">
                      {step.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#5A6473] leading-relaxed max-w-[240px] mx-auto">
                      {step.description}
                    </p>
                  </motion.div>
                </div>

                {/* سهم بين الخطوات (ليس بعد الأخيرة) */}
                {i < t.steps.length - 1 && (
                  <div className="shrink-0 pt-6 lg:pt-7">
                    <FlowArrow index={i} isRTL={isRTL} />
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* موبايل: عمودي */}
          <div className="lg:hidden flex flex-col gap-10">
            {t.steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.6,
                  delay: i * 0.15,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex items-start gap-5"
              >
                {/* الأيقونة */}
                <div className="shrink-0">
                  <StepIcon index={i} />
                </div>

                {/* النص */}
                <div className="flex-1 pt-2">
                  <h3 className="text-base sm:text-lg font-bold text-[#0F1B2D] tracking-tight leading-snug mb-2">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5A6473] leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ============ CTA Button ============ */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{
            duration: 0.7,
            delay: 0.9,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="mt-16 sm:mt-20 flex justify-center"
        >
          <motion.a
            href="#contact"
            whileHover={{ y: -3, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="group inline-flex items-center gap-2.5 px-7 sm:px-8 py-4 rounded-full bg-[#FF6B1A] text-white font-semibold text-sm sm:text-base shadow-[0_15px_40px_-10px_rgba(255,107,26,0.55)] hover:bg-[#E5570A] hover:shadow-[0_20px_50px_-10px_rgba(255,107,26,0.65)] transition-all duration-300"
          >
            {t.ctaLabel}
            <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
