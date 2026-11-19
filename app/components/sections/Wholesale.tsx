"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Percent,
  Package,
  Headphones,
  CreditCard,
  ArrowUpRight,
  ArrowLeft,
  Truck,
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
    badge: string;
    heading: string;
    headingHighlight: string;
    subtext: string;
    benefits: { title: string; description: string }[];
    ctaPrimary: string;
    ctaSecondary: string;
    deliveryBadge: string;
  }
> = {
  ar: {
    badge: "للتجار والمقاولين في سوريا",
    heading: "هل أنت تاجر أو",
    headingHighlight: "مقاول طاقة شمسية؟",
    subtext:
      "نوفر لك في كل المحافظات السورية شراكة حقيقية: أسعار جملة خاصة، أولوية في المخزون، دعم تقني مستمر، وشروط دفع مرنة.",
    benefits: [
      {
        title: "أسعار جملة خاصة",
        description: "أسعار تفضيلية تنافسية لكل تاجر ومقاول بحسب حجم الطلبية.",
      },
      {
        title: "أولوية في المخزون",
        description: "وصول أول للمنتجات الجديدة وأولوية عند نقص المخزون.",
      },
      {
        title: "دعم تقني متخصص",
        description: "فريق دعم فني للإجابة على أسئلتك الفنية ومساعدة عملائك.",
      },
      {
        title: "شروط دفع مرنة",
        description: "خيارات دفع تناسب حجم أعمالك، مع إمكانية التقسيط للشركاء.",
      },
    ],
    ctaPrimary: "سجّل كشريك",
    ctaSecondary: "اعرف المزيد",
    deliveryBadge: "توزيع لكل المحافظات السورية",
  },
  en: {
    badge: "For Retailers & Contractors in Syria",
    heading: "Are you a retailer or",
    headingHighlight: "solar contractor?",
    subtext:
      "Across all Syrian governorates, we offer a real partnership: exclusive wholesale pricing, inventory priority, dedicated technical support, and flexible payment terms.",
    benefits: [
      {
        title: "Exclusive Wholesale Pricing",
        description:
          "Competitive prices for every retailer and contractor by order size.",
      },
      {
        title: "Inventory Priority",
        description:
          "First access to new products and priority during stock shortages.",
      },
      {
        title: "Specialized Tech Support",
        description:
          "Technical team to answer your questions and assist your clients.",
      },
      {
        title: "Flexible Payment Terms",
        description:
          "Payment options matching your business, with installment plans for partners.",
      },
    ],
    ctaPrimary: "Register as Partner",
    ctaSecondary: "Learn More",
    deliveryBadge: "Delivery across all Syria",
  },
  zh: {
    badge: "面向叙利亚的经销商和承包商",
    heading: "您是零售商还是",
    headingHighlight: "光伏承包商？",
    subtext:
      "我们在叙利亚各省提供真正的合作伙伴关系：独家批发价格、库存优先权、专属技术支持和灵活付款条件。",
    benefits: [
      {
        title: "独家批发价",
        description: "根据订单量，为每位经销商和承包商提供有竞争力的价格。",
      },
      {
        title: "库存优先权",
        description: "优先获取新产品，在库存短缺时享有优先分配。",
      },
      {
        title: "专业技术支持",
        description: "技术团队解答您的问题并为您的客户提供支持。",
      },
      {
        title: "灵活付款条件",
        description: "根据您的业务提供付款选项，合作伙伴可享分期。",
      },
    ],
    ctaPrimary: "注册为合作伙伴",
    ctaSecondary: "了解更多",
    deliveryBadge: "覆盖叙利亚全境",
  },
};

/* ============================================================
   أيقونات المزايا
   ============================================================ */
const BENEFIT_ICONS = [Percent, Package, Headphones, CreditCard];

/* ============================================================
   مسار الشاحنة — إحداثيات مصححة
   ============================================================ */
const ROUTE = [
  { name: "Damascus", top: 76, left: 38, delay: 0 },
  { name: "Homs", top: 52, left: 38, delay: 0.4 },
  { name: "Latakia", top: 36, left: 18, delay: 0.4 },
  { name: "Aleppo", top: 26, left: 46, delay: 0.4 },
  { name: "Raqqa", top: 40, left: 44, delay: 0.4 },
  { name: "Deir ez-Zor", top: 30, left: 64, delay: 0.4 },
  { name: "Al-Hasakah", top: 26, left: 68, delay: 0.4 },
  { name: "Damascus", top: 76, left: 38, delay: 0.4 },
];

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
   Helper: easeInOut
   ============================================================ */
function easeInOut(t: number): number {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

/* ============================================================
   Component: SyriaMapWithTruck
   ============================================================ */
function SyriaMapWithTruck() {
  const [truckPos, setTruckPos] = useState({ top: 76, left: 38 });
  const [routeIndex, setRouteIndex] = useState(0);

  useEffect(() => {
    let raf: number;
    const start = performance.now();
    const SEGMENT_DURATION = 3000;
    const SEGMENTS = ROUTE.length - 1; // 7 مقاطع

    const animate = (now: number) => {
      const elapsed = now - start;
      // انتقال مستمر بين النقاط بدون توقف يسبب قفزة بصرية.
      const totalElapsed = elapsed / SEGMENT_DURATION;

      /* نأخذ الجزء الصحيح فقط لتجنب مشاكل float */
      const segmentIndex = Math.floor(totalElapsed) % SEGMENTS;
      const progress = totalElapsed - Math.floor(totalElapsed);

      /* الفهارس آمنة تماماً */
      const fromIndex = segmentIndex;
      const toIndex = segmentIndex + 1;

      const from = ROUTE[fromIndex];
      const to = ROUTE[toIndex];

      /* حماية إضافية */
      if (!from || !to) {
        raf = requestAnimationFrame(animate);
        return;
      }

      const easedProgress = easeInOut(progress);

      setTruckPos({
        top: from.top + (to.top - from.top) * easedProgress,
        left: from.left + (to.left - from.left) * easedProgress,
      });
      setRouteIndex(segmentIndex);

      raf = requestAnimationFrame(animate);
    };

    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div className="relative w-full" style={{ aspectRatio: "4 / 3" }}>
      {/* الخريطة */}
      <motion.img
        src="/imgs/sy.svg"
        alt=""
        initial={{ opacity: 0, scale: 0.96 }}
        whileInView={{ opacity: 0.9, scale: 1 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0 w-full h-full object-contain select-none"
        style={{ filter: "brightness(0) invert(1)" }}
        draggable={false}
      />

      {/* المسار */}
      <svg
        aria-hidden
        className="absolute inset-0 w-full h-full pointer-events-none"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <polyline
          points={ROUTE.map((c) => `${c.left},${c.top}`).join(" ")}
          fill="none"
          stroke="rgba(255,107,26,0.35)"
          strokeWidth="0.4"
          strokeDasharray="1.5 1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {/* النقاط */}
      {ROUTE.slice(0, -1).map((city, i) => {
        const isVisited = i <= routeIndex;
        const isActive = i === routeIndex;

        return (
          <div
            key={city.name + i}
            className="absolute"
            style={{
              top: `${city.top}%`,
              left: `${city.left}%`,
              transform: "translate(-50%, -50%)",
            }}
          >
            {isActive && (
              <motion.span
                className="absolute inset-0 rounded-full"
                style={{
                  width: 12,
                  height: 12,
                  marginLeft: -6,
                  marginTop: -6,
                  background: "rgba(255,107,26,0.5)",
                }}
                animate={{ scale: [1, 4, 1], opacity: [0.7, 0, 0.7] }}
                transition={{ duration: 1.2, repeat: Infinity }}
              />
            )}

            <span
              className="block rounded-full transition-all duration-500"
              style={{
                width: isVisited ? 8 : 6,
                height: isVisited ? 8 : 6,
                marginLeft: isVisited ? -4 : -3,
                marginTop: isVisited ? -4 : -3,
                background: isVisited ? "#FF6B1A" : "rgba(255,107,26,0.5)",
                boxShadow: isVisited
                  ? "0 0 12px rgba(255,107,26,0.9), 0 0 24px rgba(255,107,26,0.5)"
                  : "0 0 8px rgba(255,107,26,0.4)",
              }}
            />
          </div>
        );
      })}

      {/* الشاحنة */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: `${truckPos.top}%`,
          left: `${truckPos.left}%`,
          transform: "translate(-50%, -50%)",
          zIndex: 10,
        }}
      >
        <div
          className="absolute rounded-full"
          style={{
            width: 40,
            height: 40,
            marginLeft: -20,
            marginTop: -20,
            background:
              "radial-gradient(circle, rgba(255,107,26,0.45) 0%, transparent 70%)",
            filter: "blur(6px)",
          }}
        />

        <div
          className="relative flex items-center justify-center rounded-full"
          style={{
            width: 28,
            height: 28,
            background: "#FF6B1A",
            boxShadow:
              "0 0 16px rgba(255,107,26,0.9), 0 0 32px rgba(255,107,26,0.5), inset 0 1px 0 rgba(255,255,255,0.3)",
            border: "2px solid rgba(255,255,255,0.85)",
          }}
        >
          <Truck className="w-3.5 h-3.5 text-white" strokeWidth={2.4} />
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   Component: CTAButtons — reusable
   ============================================================ */
function CTAButtons({
  t,
  className = "",
}: {
  t: { ctaPrimary: string; ctaSecondary: string };
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{
        duration: 0.7,
        delay: 0.6,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={`flex flex-col sm:flex-row items-stretch sm:items-center gap-3 ${className}`}
    >
      <a
        href="/wholesale"
        className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#FF6B1A] text-white font-semibold text-sm sm:text-base shadow-[0_10px_30px_-8px_rgba(255,107,26,0.6)] hover:bg-[#E5570A] hover:-translate-y-0.5 hover:shadow-[0_16px_40px_-8px_rgba(255,107,26,0.7)] transition-all duration-300"
      >
        {t.ctaPrimary}
        <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </a>

      <a
        href="#contact"
        className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white/8 backdrop-blur-md border border-white/15 text-white font-semibold text-sm sm:text-base hover:bg-white/15 hover:border-white/25 transition-all duration-300"
      >
        {t.ctaSecondary}
        <ArrowLeft className="w-4 h-4 rtl:rotate-180 transition-transform duration-300 group-hover:-translate-x-1 rtl:group-hover:translate-x-1" />
      </a>
    </motion.div>
  );
}

/* ============================================================
   Component: Wholesale
   ============================================================ */
export default function Wholesale() {
  const lang = useQaddourLang();
  const t = COPY[lang];
  const isRTL = lang === "ar";

  return (
    <section
      id="wholesale"
      className="relative w-full py-20 sm:py-28 overflow-hidden"
      style={{ background: "#0F1B2D" }}
    >
      {/* شبكة تقنية */}
      <svg
        aria-hidden
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{ opacity: 0.35, zIndex: 0 }}
      >
        <defs>
          <pattern
            id="wholesale-grid"
            x="0"
            y="0"
            width="72"
            height="72"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 72 0 L 0 0 0 72"
              fill="none"
              stroke="rgba(255,255,255,0.06)"
              strokeWidth="1"
            />
          </pattern>
          <radialGradient id="wholesale-fade" cx="50%" cy="50%" r="70%">
            <stop offset="0%" stopColor="white" stopOpacity="1" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </radialGradient>
          <mask id="wholesale-mask">
            <rect width="100%" height="100%" fill="url(#wholesale-fade)" />
          </mask>
        </defs>
        <rect
          width="100%"
          height="100%"
          fill="url(#wholesale-grid)"
          mask="url(#wholesale-mask)"
        />
      </svg>

      {/* توهجات */}
      <div
        aria-hidden
        className="absolute pointer-events-none"
        style={{
          top: "-10%",
          [isRTL ? "left" : "right"]: "-10%",
          width: "600px",
          height: "600px",
          background:
            "radial-gradient(ellipse at center, rgba(255,107,26,0.18) 0%, rgba(255,107,26,0.05) 45%, transparent 75%)",
          filter: "blur(90px)",
          zIndex: 1,
        }}
      />
      <div
        aria-hidden
        className="absolute pointer-events-none"
        style={{
          bottom: "-15%",
          [isRTL ? "right" : "left"]: "-5%",
          width: "500px",
          height: "500px",
          background:
            "radial-gradient(ellipse at center, rgba(10,92,255,0.14) 0%, transparent 70%)",
          filter: "blur(90px)",
          zIndex: 1,
        }}
      />

      {/* ============================================
          المحتوى
          ============================================ */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] gap-10 lg:gap-14 items-center">
          {/* ============ العمود الأول: النص + المزايا + CTAs (ديسكتوب) ============ */}
          <div className="order-1">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/8 backdrop-blur-md border border-white/12 mb-6"
            >
              <span className="relative flex w-1.5 h-1.5">
                <span className="absolute inline-flex w-full h-full rounded-full bg-[#FF6B1A] opacity-70 animate-ping" />
                <span className="relative inline-flex w-1.5 h-1.5 rounded-full bg-[#FF6B1A]" />
              </span>
              <span className="text-[10px] sm:text-[11px] tracking-[0.2em] uppercase text-white/85 font-bold">
                {t.badge}
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{
                duration: 0.8,
                delay: 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="font-bold tracking-tight leading-[1.12] text-white"
              style={{ fontSize: "clamp(1.75rem, 3.4vw, 2.75rem)" }}
            >
              {t.heading}{" "}
              <span className="text-[#FF6B1A]">{t.headingHighlight}</span>
            </motion.h2>

            {/* Subtext */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{
                duration: 0.7,
                delay: 0.2,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="mt-5 text-sm sm:text-base text-white/65 leading-relaxed max-w-xl"
            >
              {t.subtext}
            </motion.p>

            {/* المزايا */}
            <div className="mt-8 flex flex-col gap-3">
              {t.benefits.map((benefit, i) => {
                const Icon = BENEFIT_ICONS[i];
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{
                      duration: 0.5,
                      delay: 0.25 + i * 0.08,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="group flex items-start gap-3.5"
                  >
                    <span
                      className="shrink-0 flex items-center justify-center w-9 h-9 rounded-lg transition-all duration-500 group-hover:scale-110"
                      style={{
                        background:
                          "linear-gradient(135deg, rgba(255,107,26,0.18) 0%, rgba(255,107,26,0.05) 100%)",
                        border: "1px solid rgba(255,107,26,0.28)",
                      }}
                    >
                      <Icon
                        className="w-4 h-4 text-[#FF6B1A]"
                        strokeWidth={1.9}
                      />
                    </span>
                    <div className="min-w-0 flex-1 pt-0.5">
                      <h3 className="text-white font-bold text-sm sm:text-[15px] tracking-tight leading-snug mb-1">
                        {benefit.title}
                      </h3>
                      <p className="text-white/55 text-xs sm:text-[13px] leading-relaxed">
                        {benefit.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* CTAs — للديسكتوب فقط */}
            <div className="hidden lg:block mt-8">
              <CTAButtons t={t} />
            </div>
          </div>

          {/* ============ العمود الثاني: الخريطة + الشاحنة ============ */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="relative order-2 w-full"
          >
            {/* توهج */}
            <div
              aria-hidden
              className="absolute -inset-8 pointer-events-none"
              style={{
                background:
                  "radial-gradient(ellipse at center, rgba(255,107,26,0.20) 0%, rgba(255,107,26,0.05) 45%, transparent 75%)",
                filter: "blur(80px)",
              }}
            />

            {/* الخريطة */}
            <div className="relative max-w-[560px] mx-auto">
              <SyriaMapWithTruck />
            </div>

            {/* CTAs — للموبايل فقط */}
            <div className="lg:hidden mt-8">
              <CTAButtons t={t} />
            </div>

            {/* شارة "توزيع لكل المحافظات السورية" */}
            {/* <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mt-6 flex justify-center"
            >
              <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-white/6 backdrop-blur-md border border-white/12">
                <span className="relative flex w-2 h-2">
                  <span className="absolute inline-flex w-full h-full rounded-full bg-[#FF6B1A] opacity-70 animate-ping" />
                  <span className="relative inline-flex w-2 h-2 rounded-full bg-[#FF6B1A]" />
                </span>
                <span className="text-white/90 text-xs sm:text-sm font-semibold tracking-tight whitespace-nowrap">
                  {t.deliveryBadge}
                </span>
              </div>
            </motion.div> */}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
