"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Factory, ShieldCheck, BadgeCheck, ArrowUpRight } from "lucide-react";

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
    pillars: {
      title: string;
      description: string;
      linkLabel: string;
      badges: string[];
    }[];
  }
> = {
  ar: {
    eyebrow: "لماذا قدور جروب؟",
    heading: "ثلاث ركائز تجعلنا",
    headingHighlight: "شريكك الموثوق",
    subtext:
      "لا نبيع منتجات فقط — نبني علاقة طويلة الأمد مع كل عميل، مبنية على الثقة والجودة والسعر العادل.",
    pillars: [
      {
        title: "سعر المصنع مباشرة",
        description:
          "استيراد مباشر من أفضل المصانع العالمية بدون وسطاء — نوفر لك أفضل سعر ممكن في السوق السوري مع الحفاظ على الجودة.",
        linkLabel: "اعرف المزيد",
        badges: ["استيراد مباشر", "بدون وسطاء"],
      },
      {
        title: "ضمان حقيقي 7 سنوات",
        description:
          "ضمان مكتوب حتى 7 سنوات على بطاريات HADI ENERGY، مع مراكز صيانة في سوريا ودعم فني مستمر بعد البيع.",
        linkLabel: "اعرف المزيد",
        badges: ["سيريال معتمد", "مركز صيانة"],
      },
      {
        title: "جودة موثوقة",
        description:
          "شهادات دولية، فحص لكل شحنة، ومصادر معروفة وموثوقة. لا نساوم على الجودة — لأن سمعتنا أهم من أي صفقة.",
        linkLabel: "اعرف المزيد",
        badges: ["شهادات دولية", "فحص كامل"],
      },
    ],
  },
  en: {
    eyebrow: "Why Qaddour Group?",
    heading: "Three pillars that make us",
    headingHighlight: "your trusted partner",
    subtext:
      "We don't just sell products — we build a long-term relationship with every client, based on trust, quality and fair pricing.",
    pillars: [
      {
        title: "Factory Price, Direct",
        description:
          "Direct imports from the world's top factories — no middlemen. We bring you the best price on the Syrian market without compromising quality.",
        linkLabel: "Learn more",
        badges: ["Direct import", "No middlemen"],
      },
      {
        title: "Real 7-Year Warranty",
        description:
          "Written warranty up to 7 years on HADI ENERGY batteries, with service centers in Syria and ongoing post-sale technical support.",
        linkLabel: "Learn more",
        badges: ["Certified serial", "Service center"],
      },
      {
        title: "Proven Quality",
        description:
          "International certifications, inspection on every shipment, and known trusted sources. We never compromise on quality — our reputation matters more than any deal.",
        linkLabel: "Learn more",
        badges: ["International certs", "Full inspection"],
      },
    ],
  },
  zh: {
    eyebrow: "为什么选择卡杜尔集团？",
    heading: "三大支柱，让我们成为",
    headingHighlight: "您值得信赖的伙伴",
    subtext:
      "我们不仅销售产品——更与每一位客户建立长期关系，建立在信任、品质和公平价格之上。",
    pillars: [
      {
        title: "工厂直销价",
        description:
          "从全球顶级工厂直接进口——无中间商。为叙利亚市场带来最优价格，同时保持最高品质。",
        linkLabel: "了解更多",
        badges: ["直接进口", "无中间商"],
      },
      {
        title: "7 年真实质保",
        description:
          "HADI ENERGY 电池提供长达 7 年的书面质保，叙利亚境内设有服务中心及售后技术支持。",
        linkLabel: "了解更多",
        badges: ["认证序列号", "服务中心"],
      },
      {
        title: "值得信赖的品质",
        description:
          "国际认证、每批货物检验、来源可靠。我们绝不在品质上妥协——因为声誉比任何交易都重要。",
        linkLabel: "了解更多",
        badges: ["国际认证", "全面检验"],
      },
    ],
  },
};

/* ============================================================
   تنسيقات الركائز — موحّدة بدون featured
   ============================================================ */
const PILLAR_STYLES = [
  { Icon: Factory, color: "#FF6B1A", glow: "rgba(255,107,26,0.28)" },
  { Icon: ShieldCheck, color: "#134696", glow: "rgba(19,70,150,0.28)" },
  { Icon: BadgeCheck, color: "#0A5CFF", glow: "rgba(10,92,255,0.28)" },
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
   Hook: Tilt 3D + Auto motion
   - Desktop: يستجيب للمؤشر
   - Mobile:  حركة تلقائية دائمة (شكل منحنى)
   - في الحالتين: التوهج يتحرك مع الحركة
   ============================================================ */
function useTilt3D(isTouch: boolean, seed: number) {
  const ref = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const springX = useSpring(mouseX, { stiffness: 150, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 150, damping: 20 });

  const maxRotate = 7;
  const rotateX = useTransform(springY, [0, 1], [maxRotate, -maxRotate]);
  const rotateY = useTransform(springX, [0, 1], [-maxRotate, maxRotate]);

  const glowX = useTransform(springX, [0, 1], ["0%", "100%"]);
  const glowY = useTransform(springY, [0, 1], ["0%", "100%"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isTouch || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    if (isTouch) return;
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  /* Auto motion دائم على الموبايل */
  useEffect(() => {
    if (!isTouch) return;
    let raf = 0;
    const start = performance.now();
    const phase = seed * 0.8; // إزاحة كل بطاقة عن الأخرى

    const loop = (now: number) => {
      const t = (now - start) / 1000 + phase;
      const x = 0.5 + 0.34 * Math.sin(t * 0.65);
      const y = 0.5 + 0.34 * Math.cos(t * 0.48);
      mouseX.set(x);
      mouseY.set(y);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [isTouch, mouseX, mouseY, seed]);

  return {
    ref,
    rotateX,
    rotateY,
    glowX,
    glowY,
    handleMouseMove,
    handleMouseLeave,
  };
}

/* ============================================================
   Component: PillarCard — موحّد
   ============================================================ */
function PillarCard({
  index,
  title,
  description,
  linkLabel,
  badges,
  isTouch,
}: {
  index: number;
  title: string;
  description: string;
  linkLabel: string;
  badges: string[];
  isTouch: boolean;
}) {
  const style = PILLAR_STYLES[index];
  const { Icon, color, glow } = style;

  const {
    ref,
    rotateX,
    rotateY,
    glowX,
    glowY,
    handleMouseMove,
    handleMouseLeave,
  } = useTilt3D(isTouch, index);

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.8,
        delay: index * 0.15,
        ease: [0.16, 1, 0.3, 1],
      }}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
        transformPerspective: 1200,
      }}
      className="group relative rounded-3xl overflow-hidden transition-shadow duration-500"
    >
      {/* ============ الخلفية الزجاجية — موحّدة ============ */}
      <div
        className="absolute inset-0 rounded-3xl backdrop-blur-2xl bg-white/60 border border-[#0F1B2D]/10"
        style={{
          boxShadow:
            "0 8px 30px -12px rgba(15,27,45,0.08), inset 0 1px 0 rgba(255,255,255,0.5)",
        }}
      />

      {/* ============ التوهج — يتحرك دائماً (hover + auto) ============ */}
      <motion.div
        aria-hidden
        className="absolute inset-0 rounded-3xl pointer-events-none"
        style={{
          background: useTransform(
            [glowX, glowY],
            ([x, y]) =>
              `radial-gradient(circle 320px at ${x} ${y}, ${glow} 0%, transparent 60%)`,
          ),
          opacity: isTouch ? 0.9 : 0,
          transition: "opacity 0.5s ease",
        }}
        whileHover={!isTouch ? { opacity: 1 } : undefined}
      />

      {/* ============ رقم خلفي ضخم ============ */}
      <div
        aria-hidden
        className="absolute -top-6 -end-4 pointer-events-none select-none"
        style={{
          fontFamily: "var(--font-jetbrains, 'JetBrains Mono', monospace)",
          fontSize: "clamp(7rem, 12vw, 11rem)",
          fontWeight: 700,
          color: "#0F1B2D",
          opacity: 0.045,
          lineHeight: 0.8,
          letterSpacing: "-0.05em",
        }}
      >
        {String(index + 1).padStart(2, "0")}
      </div>

      {/* ============ المحتوى ============ */}
      <div
        className="relative z-10 p-7 sm:p-9"
        style={{ transform: "translateZ(40px)", transformStyle: "preserve-3d" }}
      >
        {/* الأيقونة */}
        <motion.div
          className="mb-6 inline-flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-2xl relative"
          style={{
            background: `linear-gradient(135deg, ${color}18 0%, ${color}06 100%)`,
            border: `1px solid ${color}25`,
          }}
          animate={{ rotate: [0, 3, -3, 0] }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
            delay: index * 0.5,
          }}
        >
          <Icon
            className="w-6 h-6 sm:w-7 sm:h-7"
            strokeWidth={1.5}
            style={{ color }}
          />
        </motion.div>

        {/* العنوان */}
        <h3 className="text-xl sm:text-2xl font-bold tracking-tight leading-snug mb-3 text-[#0F1B2D]">
          {title}
        </h3>

        {/* الوصف */}
        <p className="text-sm sm:text-[15px] text-[#5A6473] leading-relaxed mb-6">
          {description}
        </p>

        {/* Proof Badges */}
        <div className="flex flex-wrap gap-2 mb-6">
          {badges.map((badge, i) => (
            <span
              key={i}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] sm:text-[11px] font-semibold tracking-wide"
              style={{
                background: "rgba(15,27,45,0.04)",
                border: "1px solid rgba(15,27,45,0.08)",
                color: "#5A6473",
              }}
            >
              <span
                className="w-1 h-1 rounded-full"
                style={{ background: color }}
              />
              {badge}
            </span>
          ))}
        </div>

        {/* زر Pill */}
        <a
          href="#"
          className="group/btn inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-semibold transition-all duration-300"
          style={{
            background: "rgba(15,27,45,0.04)",
            border: "1px solid rgba(15,27,45,0.08)",
            color: "#0F1B2D",
          }}
          onMouseEnter={(e) => {
            const el = e.currentTarget as HTMLAnchorElement;
            el.style.background = color;
            el.style.color = "white";
            el.style.borderColor = color;
            el.style.transform = "translateY(-1px)";
            el.style.boxShadow = `0 8px 20px -6px ${glow}`;
          }}
          onMouseLeave={(e) => {
            const el = e.currentTarget as HTMLAnchorElement;
            el.style.background = "rgba(15,27,45,0.04)";
            el.style.color = "#0F1B2D";
            el.style.borderColor = "rgba(15,27,45,0.08)";
            el.style.transform = "translateY(0)";
            el.style.boxShadow = "none";
          }}
        >
          {linkLabel}
          <ArrowUpRight
            className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
            strokeWidth={2.2}
          />
        </a>
      </div>
    </motion.div>
  );
}

/* ============================================================
   Component: SectionGrid — خلفية Grid تقنية
   ============================================================ */
function SectionGrid() {
  return (
    <>
      {/* Grid SVG */}
      <svg
        aria-hidden
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{ opacity: 1 }}
      >
        <defs>
          <pattern
            id="why-grid"
            x="0"
            y="0"
            width="80"
            height="80"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 80 0 L 0 0 0 80"
              fill="none"
              stroke="rgba(17,24,39,0.12)"
              strokeWidth="1.5"
            />
          </pattern>
          <radialGradient id="why-grid-fade" cx="50%" cy="50%" r="60%">
            <stop offset="0%" stopColor="white" stopOpacity="1" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </radialGradient>
          <mask id="why-grid-mask">
            <rect width="100%" height="100%" fill="url(#why-grid-fade)" />
          </mask>
        </defs>
        <rect
          width="100%"
          height="100%"
          fill="url(#why-grid)"
          mask="url(#why-grid-mask)"
        />
      </svg>

      {/* توهج برتقالي عام */}
      <div
        aria-hidden
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[1100px] h-[700px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(255,107,26,0.08) 0%, rgba(255,107,26,0.02) 45%, transparent 70%)",
          filter: "blur(100px)",
        }}
      />

      {/* نقطة توهج علوية صغيرة */}
      <div
        aria-hidden
        className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(255,107,26,0.12) 0%, transparent 60%)",
          filter: "blur(80px)",
        }}
      />
    </>
  );
}

/* ============================================================
   Component: WhyQaddour
   ============================================================ */
export default function WhyQaddour() {
  const lang = useQaddourLang();
  const t = COPY[lang];
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    setIsTouch(
      typeof window !== "undefined" &&
        window.matchMedia("(pointer: coarse)").matches,
    );
  }, []);

  return (
    <section
      className="relative w-full py-20 sm:py-28 overflow-hidden"
      style={{ background: "#F3F4F6" }}
    >
      {/* خلفية Grid + توهجات */}
      <SectionGrid />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* ============ العنوان ============ */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-3xl mx-auto mb-12 sm:mb-20"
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

        {/* ============ البطاقات — موحّدة ============ */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
          {t.pillars.map((pillar, i) => (
            <PillarCard
              key={i}
              index={i}
              title={pillar.title}
              description={pillar.description}
              linkLabel={pillar.linkLabel}
              badges={pillar.badges}
              isTouch={isTouch}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
