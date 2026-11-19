"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

/* ============================================================
   إعدادات اللغة
   ============================================================ */
type Lang = "ar" | "en" | "zh";
const LANGS: Lang[] = ["ar", "en", "zh"];
const STORAGE_KEY = "qaddour-lang";
const LANG_EVENT = "qaddour-lang-change";

/* ============================================================
   نصوص Trust Bar
   ============================================================ */
const COPY: Record<
  Lang,
  {
    heading: string;
    ourBrand: string;
  }
> = {
  ar: {
    heading: "موزعون معتمدون لأكبر الماركات العالمية",
    ourBrand: "ماركتنا الخاصة",
  },
  en: {
    heading: "Authorized distributors for the world's leading brands",
    ourBrand: "Our Own Brand",
  },
  zh: {
    heading: "全球领先品牌的授权经销商",
    ourBrand: "自主品牌",
  },
};

/* ============================================================
   قائمة الماركات — عدّل بحرية
   - name: اسم الماركة (placeholder نصي)
   - logo: رابط الصورة (اختياري — إن وُجد يُستخدم بدل النص)
   - color: لون النص placeholder
   - featured: الماركة الخاصة (بلون برتقالي دائم + badge)
   ============================================================ */
type BrandItem = {
  name: string;
  logo?: string;
  color?: string;
  featured?: boolean;
};

const BRANDS: BrandItem[] = [
  { name: "HADI ENERGY", color: "#FF6B1A", featured: true },
  { name: "AIKO", color: "#0A5CFF" },
  { name: "LONGi", color: "#C2410C" },
  { name: "Jinko", color: "#0F1B2D" },
  { name: "Canadian", color: "#C8102E" },
  { name: "Trina", color: "#005BAC" },
  { name: "JA Solar", color: "#0F1B2D" },
  { name: "Growatt", color: "#E5570A" },
  { name: "Deye", color: "#0A5CFF" },
  { name: "Pylontech", color: "#0F1B2D" },
];

/* ============================================================
   Hook: قراءة اللغة من localStorage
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
   Component: BrandLogo
   ============================================================ */
function BrandLogo({ brand }: { brand: BrandItem }) {
  return (
    <div
      className="group relative shrink-0 flex items-center justify-center h-12 sm:h-14 px-4 sm:px-6 transition-all duration-500"
      style={{
        filter: brand.featured
          ? "grayscale(0) opacity(1)"
          : "grayscale(1) opacity(0.55)",
      }}
      onMouseEnter={(e) => {
        if (!brand.featured) {
          e.currentTarget.style.filter = "grayscale(0) opacity(1)";
        }
      }}
      onMouseLeave={(e) => {
        if (!brand.featured) {
          e.currentTarget.style.filter = "grayscale(1) opacity(0.55)";
        }
      }}
    >
      {brand.logo ? (
        <img
          src={brand.logo}
          alt={brand.name}
          className="h-full w-auto max-w-[100px] sm:max-w-[120px] object-contain transition-transform duration-500 group-hover:scale-105"
          draggable={false}
        />
      ) : (
        <span
          className="text-base sm:text-lg font-bold tracking-tight whitespace-nowrap transition-transform duration-500 group-hover:scale-105"
          style={{
            color: brand.featured ? brand.color : "#0F1B2D",
            fontFamily:
              "'Inter', 'IBM Plex Sans Arabic', system-ui, sans-serif",
            letterSpacing: "-0.02em",
          }}
        >
          {brand.name}
        </span>
      )}
    </div>
  );
}

/* ============================================================
   Component: FeaturedBadge
   ============================================================ */
function FeaturedBadge({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#FF6B1A]/12 border border-[#FF6B1A]/25 text-[9px] sm:text-[10px] font-bold tracking-[0.14em] uppercase text-[#C2410C] whitespace-nowrap">
      <span className="relative flex w-1 h-1">
        <span className="absolute inline-flex w-full h-full rounded-full bg-[#FF6B1A] opacity-70 animate-ping" />
        <span className="relative inline-flex w-1 h-1 rounded-full bg-[#FF6B1A]" />
      </span>
      {label}
    </span>
  );
}

/* ============================================================
   Component: TrustBar
   ============================================================ */
export default function TrustBar() {
  const lang = useQaddourLang();
  const t = COPY[lang];
  const isRTL = lang === "ar";

  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <section
      className="relative w-full py-12 sm:py-16 overflow-hidden"
      style={{ background: "#F2F0EA" }}
    >
      {/* تدرج علوي — اندماج مع Hero */}
      <div
        aria-hidden
        className="absolute top-0 inset-x-0 h-12 pointer-events-none z-10"
        style={{
          background:
            "linear-gradient(to bottom, rgba(250,250,247,0.6) 0%, transparent 100%)",
        }}
      />
      <div
        aria-hidden
        className="absolute bottom-0 inset-x-0 h-12 pointer-events-none z-10"
        style={{
          background:
            "linear-gradient(to top, rgba(250,250,247,0.6) 0%, transparent 100%)",
        }}
      />

      {/* العنوان */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 mb-8 sm:mb-10"
      >
        <div className="flex items-center gap-4 justify-center">
          <span
            aria-hidden
            className="hidden sm:block h-px w-12 sm:w-20 bg-gradient-to-r from-transparent to-[#0F1B2D]/20"
          />
          <p className="text-[10px] sm:text-xs tracking-[0.24em] uppercase text-[#5A6473] font-semibold text-center">
            {t.heading}
          </p>
          <span
            aria-hidden
            className="hidden sm:block h-px w-12 sm:w-20 bg-gradient-to-l from-transparent to-[#0F1B2D]/20"
          />
        </div>
      </motion.div>

      {/* ============================================
          شريط الماركات — Scrollable
          - موبايل: تمرير بالإصبع (native touch scroll)
          - ديسكتوب: نفس الشيء + إمكانية السحب بالماوس
          - Scroll snap لطيف
          ============================================ */}
      <div className="relative z-10 w-full">
        <div
          ref={scrollRef}
          className="trust-scroll flex items-center gap-2 sm:gap-3 overflow-x-auto scrollbar-hide px-5 sm:px-12"
          style={{
            scrollSnapType: "x proximity",
            WebkitOverflowScrolling: "touch",
          }}
        >
          {BRANDS.map((brand, i) => (
            <div
              key={`${brand.name}-${i}`}
              className="flex items-center gap-2 sm:gap-3 shrink-0"
              style={{ scrollSnapAlign: "center" }}
            >
              <BrandLogo brand={brand} />
              {i < BRANDS.length - 1 && (
                <span
                  aria-hidden
                  className="block w-px h-6 bg-[#0F1B2D]/12 shrink-0"
                />
              )}
            </div>
          ))}

          {/* مساحة إضافية نهاية الشريط — تجربة تمرير مريحة */}
          <div aria-hidden className="shrink-0 w-4" />
        </div>
      </div>

      {/* شارة ماركة الشركة */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 flex justify-center mt-6 sm:mt-8"
      >
        <FeaturedBadge label={t.ourBrand} />
      </motion.div>
    </section>
  );
}
