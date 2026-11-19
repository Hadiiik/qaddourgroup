"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ArrowDown, Menu, X, Globe, Check } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

/* ============================================================
   إعدادات اللغة
   ============================================================ */
type Lang = "ar" | "en" | "zh";
const LANGS: Lang[] = ["ar", "en", "zh"];
const LANG_LABEL: Record<Lang, string> = { ar: "ع", en: "EN", zh: "中" };
const LANG_NAME: Record<Lang, string> = {
  ar: "العربية",
  en: "English",
  zh: "中文",
};
const STORAGE_KEY = "qaddour-lang";
const LANG_EVENT = "qaddour-lang-change";
const OPEN_CHAT_EVENT = "qaddour-open-chat";

/* ============================================================
   Haptic Feedback
   ============================================================ */
function haptic(pattern: number | number[] = 8) {
  if (typeof window === "undefined") return;
  if (!("vibrate" in navigator)) return;
  try {
    navigator.vibrate(pattern);
  } catch {}
}

/* ============================================================
   نصوص الهيرو
   ============================================================ */
const COPY: Record<
  Lang,
  {
    brandLead: string;
    brandSuffix: string;
    tagline: string;
    badge: string;
    typewriterLines: string[];
    ctaPrimary: string;
    ctaSecondary: string;
    subtext: string;
    scrollHint: string;
    langLabel: string;
    chatCta: string;
    nav: { label: string; href: string }[];
  }
> = {
  ar: {
    brandLead: "قدور",
    brandSuffix: "جروب",
    tagline: "الوكيل الحصري لتقنيات المستقبل",
    badge: "الوكيل الحصري لتقنيات المستقبل في سوريا",
    typewriterLines: [
      "الطاقة التي تُعتمد عليها.",
      "بطاريات HADI ENERGY بضمان 7 سنوات.",
      "ألواح عالمية من AIKO و LONGi و Jinko.",
      "ثقة… قوة… توزيع لكل سوريا.",
    ],
    ctaPrimary: "اطلب عرض سعر",
    ctaSecondary: "استعرض المنتجات",
    subtext:
      "استيراد مباشر من أفضل المصانع العالمية. ضمان مكتوب، أسعار المصنع، وتوزيع لكل المحافظات السورية.",
    scrollHint: "اسحب للأسفل",
    langLabel: "اللغة",
    chatCta: "تحدث مع المساعد الذكي",
    nav: [
      { label: "الرئيسية", href: "#" },
      { label: "المنتجات", href: "#products" },
      { label: "B2B", href: "#wholesale" },
      { label: "من نحن", href: "#about" },
      { label: "تواصل", href: "#contact" },
    ],
  },
  en: {
    brandLead: "Qaddour",
    brandSuffix: "Group",
    tagline: "The exclusive agent for tomorrow's technology",
    badge: "Exclusive agent for tomorrow's technology in Syria",
    typewriterLines: [
      "Power you can rely on.",
      "HADI ENERGY batteries — 7-year warranty.",
      "World-class panels from AIKO, LONGi & Jinko.",
      "Trust. Strength. Delivered across Syria.",
    ],
    ctaPrimary: "Request a Quote",
    ctaSecondary: "Browse Products",
    subtext:
      "Direct imports from the world's top factories. Written warranty, factory prices, and nationwide delivery across Syria.",
    scrollHint: "Scroll",
    langLabel: "Language",
    chatCta: "Chat with AI Assistant",
    nav: [
      { label: "Home", href: "#" },
      { label: "Products", href: "#products" },
      { label: "B2B", href: "#wholesale" },
      { label: "About", href: "#about" },
      { label: "Contact", href: "#contact" },
    ],
  },
  zh: {
    brandLead: "卡杜尔",
    brandSuffix: "集团",
    tagline: "未来能源技术的独家代理",
    badge: "叙利亚未来能源技术独家代理",
    typewriterLines: [
      "值得信赖的能源。",
      "HADI ENERGY 电池 — 七年质保。",
      "AIKO、LONGi、Jinko 世界级光伏组件。",
      "信任 · 力量 · 覆盖全叙利亚。",
    ],
    ctaPrimary: "请求报价",
    ctaSecondary: "浏览产品",
    subtext:
      "直接从全球顶级工厂进口。书面质保、出厂价、覆盖叙利亚全国的配送网络。",
    scrollHint: "向下滚动",
    langLabel: "语言",
    chatCta: "与 AI 助手对话",
    nav: [
      { label: "首页", href: "#" },
      { label: "产品", href: "#products" },
      { label: "企业合作", href: "#wholesale" },
      { label: "关于我们", href: "#about" },
      { label: "联系我们", href: "#contact" },
    ],
  },
};

/* الألوان */
const TEXT_DARK = "#0F1B2D";
const BRAND_ORANGE = "#FF6B1A";
const BRAND_NAVY = "#134696";

/* ============================================================
   Helper: split first 2 words
   ============================================================ */
function splitLead(text: string): { lead: string; rest: string } {
  if (!text) return { lead: "", rest: "" };
  const trimmed = text.trim();
  const match = trimmed.match(/^(\S+\s+\S+)([\s\S]*)$/);
  if (match) return { lead: match[1], rest: match[2] };
  return { lead: trimmed, rest: "" };
}

/* ============================================================
   Hook: Typewriter
   ============================================================ */
function useTypewriter(lines: string[], enabled = true) {
  const [lineIndex, setLineIndex] = useState(0);
  const [text, setText] = useState("");
  const [phase, setPhase] = useState<"typing" | "pausing" | "deleting">(
    "typing",
  );
  const doneRef = useRef(false);

  useEffect(() => {
    setLineIndex(0);
    setText("");
    setPhase("typing");
    doneRef.current = false;
  }, [lines]);

  useEffect(() => {
    if (!enabled) return;
    if (doneRef.current) return;

    const current = lines[lineIndex] ?? "";
    const isLast = lineIndex === lines.length - 1;
    let timeout: ReturnType<typeof setTimeout>;

    if (phase === "typing") {
      if (text.length < current.length) {
        timeout = setTimeout(() => {
          setText(current.slice(0, text.length + 1));
        }, 70);
      } else {
        if (isLast) {
          doneRef.current = true;
          return;
        }
        setPhase("pausing");
      }
    } else if (phase === "pausing") {
      timeout = setTimeout(() => setPhase("deleting"), 1800);
    } else if (phase === "deleting") {
      if (text.length > 0) {
        timeout = setTimeout(() => {
          setText(current.slice(0, text.length - 1));
        }, 30);
      } else {
        setLineIndex((i) => (i + 1) % lines.length);
        setPhase("typing");
      }
    }

    return () => clearTimeout(timeout);
  }, [text, phase, lineIndex, lines, enabled]);

  return { text, isDone: doneRef.current };
}

/* ============================================================
   Component: TypewriterText
   — أول كلمتين بخلفية زرقاء ونص أبيض (كأنها محددة)
   ============================================================ */
function TypewriterText({ text }: { text: string }) {
  if (!text) {
    return <span className="tw-cursor-inline" aria-hidden />;
  }

  /* استخراج أول كلمتين من النص الكامل الحالي */
  const trimmed = text.trim();
  const match = trimmed.match(/^(\S+\s+\S+)([\s\S]*)$/);

  let lead = trimmed;
  let rest = "";

  if (match) {
    lead = match[1];
    rest = match[2];
  }

  return (
    <>
      {lead && (
        <span
          className="inline-block px-2 py-[0.05em]  me-1.5 align-baseline"
          style={{
            background: "#3566CF",
            color: "#FFFFFF",
            boxShadow: "0 4px 14px -4px rgba(19,70,150,0.45)",
            lineHeight: "1.35",
          }}
        >
          {lead}
        </span>
      )}
      {rest && <span style={{ color: TEXT_DARK }}>{rest}</span>}
    </>
  );
}

/* ============================================================
   Component: Brand
   ============================================================ */
function Brand({
  lead,
  suffix,
  size = "lg",
}: {
  lead: string;
  suffix: string;
  size?: "lg" | "xl";
}) {
  return (
    <span
      className={`font-bold tracking-tight ${
        size === "xl" ? "text-xl" : "text-lg sm:text-2xl"
      }`}
    >
      <span style={{ color: BRAND_ORANGE }}>{lead}</span>
      <span className="ms-1.5" style={{ color: BRAND_NAVY }}>
        {suffix}
      </span>
    </span>
  );
}

/* ============================================================
   جسيمات مدارية
   ============================================================ */
const ORBIT_FLOATERS = [
  {
    id: 0,
    radius: 26,
    size: 4,
    duration: 3.4,
    angleOffset: 0,
    color: "#FFB46E",
  },
  {
    id: 1,
    radius: 36,
    size: 3,
    duration: 4.6,
    angleOffset: 72,
    color: "#FF6B1A",
  },
  {
    id: 2,
    radius: 30,
    size: 5,
    duration: 5.2,
    angleOffset: 144,
    color: "#FF9A3C",
  },
  {
    id: 3,
    radius: 42,
    size: 3,
    duration: 4.0,
    angleOffset: 216,
    color: "#FFB46E",
  },
  {
    id: 4,
    radius: 32,
    size: 4,
    duration: 5.6,
    angleOffset: 288,
    color: "#FF6B1A",
  },
];

/* ============================================================
   جسيمات الانفجار
   ============================================================ */
type BurstParticle = {
  id: number;
  x: number;
  y: number;
  dx: number;
  dy: number;
  size: number;
  delay: number;
  color: string;
  duration: number;
};

/* ============================================================
   Variants
   ============================================================ */
const EASE_EXPO = [0.16, 1, 0.3, 1] as const;

const hoverLift = {
  y: -2,
  transition: { duration: 0.2, ease: "easeOut" as const },
};

const tapPress = {
  scale: 0.97,
  transition: { duration: 0.1 },
};

/* ============================================================
   Component: Hero
   ============================================================ */
export default function Hero() {
  const [lang, setLang] = useState<Lang>("ar");
  const [hydrated, setHydrated] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [isTouch, setIsTouch] = useState(false);
  const t = COPY[lang];

  const { text: typedText } = useTypewriter(t.typewriterLines);

  /* Spotlight */
  const [spotlight, setSpotlight] = useState<{
    x: number;
    y: number;
    active: boolean;
  }>({ x: -1000, y: -1000, active: false });
  const spotTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  /* Burst particles */
  const [bursts, setBursts] = useState<BurstParticle[]>([]);
  const burstIdRef = useRef(0);

  /* Language dropdown ref */
  const langDropdownRef = useRef<HTMLDivElement>(null);

  /* Detect touch */
  useEffect(() => {
    setIsTouch(
      typeof window !== "undefined" &&
        window.matchMedia("(pointer: coarse)").matches,
    );
  }, []);

  /* Load lang */
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY) as Lang | null;
      if (saved && LANGS.includes(saved)) setLang(saved);
    } catch {}
    setHydrated(true);
  }, []);

  /* Persist lang */
  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
      window.dispatchEvent(new CustomEvent(LANG_EVENT, { detail: { lang } }));
    } catch {}
  }, [lang, hydrated]);

  /* Update html lang/dir */
  useEffect(() => {
    const html = document.documentElement;
    html.lang = lang;
    html.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);

  /* Navbar scroll */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Close lang dropdown */
  useEffect(() => {
    if (!langOpen) return;
    const onDocClick = (e: MouseEvent) => {
      if (
        langDropdownRef.current &&
        !langDropdownRef.current.contains(e.target as Node)
      ) {
        setLangOpen(false);
      }
    };
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLangOpen(false);
    };
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onEsc);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onEsc);
    };
  }, [langOpen]);

  /* Pointer handlers */
  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType === "touch") return;
    const rect = e.currentTarget.getBoundingClientRect();
    setSpotlight({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  const handlePointerLeave = () => {
    setSpotlight((s) => ({ ...s, active: false }));
  };

  const spawnBurst = (x: number, y: number) => {
    const count = 16;
    const particles: BurstParticle[] = Array.from({ length: count }).map(
      (_, i) => {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
        const distance = 70 + Math.random() * 130;
        const colors = ["#FFB46E", "#FF6B1A", "#FF9A3C", "#FFD8B4"];
        return {
          id: burstIdRef.current++,
          x,
          y,
          dx: Math.cos(angle) * distance,
          dy: Math.sin(angle) * distance,
          size: 4 + Math.random() * 6,
          delay: Math.random() * 0.1,
          duration: 0.9 + Math.random() * 0.6,
          color: colors[Math.floor(Math.random() * colors.length)],
        };
      },
    );

    setBursts((prev) => [...prev, ...particles]);

    const ids = new Set(particles.map((p) => p.id));
    setTimeout(() => {
      setBursts((prev) => prev.filter((p) => !ids.has(p.id)));
    }, 1800);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "touch") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    setSpotlight({ x, y, active: true });
    spawnBurst(x, y);

    if (spotTimeout.current) clearTimeout(spotTimeout.current);
    spotTimeout.current = setTimeout(() => {
      setSpotlight((s) => ({ ...s, active: false }));
    }, 1800);
  };

  useEffect(() => {
    return () => {
      if (spotTimeout.current) clearTimeout(spotTimeout.current);
    };
  }, []);

  /* فتح المحادثة من خارج الويدجت */
  const openChat = () => {
    haptic(12);
    window.dispatchEvent(new CustomEvent(OPEN_CHAT_EVENT));
  };

  /* ============================================================
     Render
     ============================================================ */
  return (
    <>
      {/* ============ NAVBAR ============ */}
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-white/70 border-b border-white/40 shadow-[0_8px_32px_-12px_rgba(15,27,45,0.12)]"
            : "bg-white/30 border-b border-white/20"
        }`}
        style={{
          WebkitBackdropFilter: scrolled
            ? "blur(28px) saturate(1.5)"
            : "blur(20px) saturate(1.5)",
          backdropFilter: scrolled
            ? "blur(28px) saturate(1.5)"
            : "blur(20px) saturate(1.5)",
        }}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 h-16 sm:h-20 flex items-center justify-between gap-6">
          <motion.a
            href="#"
            className="flex flex-col leading-none shrink-0"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.2 }}
          >
            <Brand lead={t.brandLead} suffix={t.brandSuffix} />
            <span className="hidden sm:block mt-1 text-[10px] tracking-[0.18em] uppercase text-[#5A6473]">
              {t.tagline}
            </span>
          </motion.a>

          <nav className="hidden md:flex items-center gap-8">
            {t.nav.map((item, i) => (
              <motion.a
                key={item.label + i}
                href={item.href}
                className="relative text-sm font-medium text-[#0F1B2D]/75 hover:text-[#0F1B2D] transition-colors duration-300 group"
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: 0.1 + i * 0.06,
                  duration: 0.5,
                  ease: EASE_EXPO,
                }}
              >
                {item.label}
                <span className="absolute -bottom-1 inset-x-0 h-px bg-[#FF6B1A] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-center" />
              </motion.a>
            ))}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            {/* Language Dropdown */}
            <div className="hidden sm:block relative" ref={langDropdownRef}>
              <motion.button
                onClick={() => setLangOpen((v) => !v)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full border border-[#0F1B2D]/12 bg-white/40 backdrop-blur-md text-xs font-semibold tracking-wider text-[#0F1B2D]/80 hover:bg-white/70 transition-colors duration-300 min-w-[64px] justify-center"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.95 }}
                aria-label="Choose language"
                aria-expanded={langOpen}
              >
                <Globe className="w-3.5 h-3.5" />
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={lang}
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.18 }}
                  >
                    {LANG_LABEL[lang]}
                  </motion.span>
                </AnimatePresence>
              </motion.button>

              <AnimatePresence>
                {langOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -6, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -6, scale: 0.96 }}
                    transition={{ duration: 0.18, ease: EASE_EXPO }}
                    className="absolute top-full mt-2 end-0 z-[70] min-w-[170px] rounded-2xl bg-white/95 backdrop-blur-xl border border-white/50 shadow-[0_18px_40px_-12px_rgba(15,27,45,0.2)] overflow-hidden p-1.5"
                  >
                    {LANGS.map((l) => {
                      const active = l === lang;
                      return (
                        <button
                          key={l}
                          onClick={() => {
                            haptic(12);
                            setLang(l);
                            setLangOpen(false);
                          }}
                          className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors duration-200 ${
                            active
                              ? "bg-[#FF6B1A]/10 text-[#C2410C]"
                              : "text-[#0F1B2D]/80 hover:bg-[#0F1B2D]/5"
                          }`}
                        >
                          <span className="flex items-center gap-2.5">
                            <span className="text-[10px] font-bold tracking-wider uppercase opacity-60 min-w-[26px] text-start">
                              {LANG_LABEL[l]}
                            </span>
                            <span>{LANG_NAME[l]}</span>
                          </span>
                          {active && (
                            <Check className="w-3.5 h-3.5 text-[#FF6B1A]" />
                          )}
                        </button>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <motion.a
              href="#contact"
              className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FF6B1A] text-white text-xs font-semibold tracking-wide shadow-[0_6px_20px_-8px_rgba(255,107,26,0.5)] hover:bg-[#E5570A] transition-colors duration-300"
              whileHover={hoverLift}
              whileTap={tapPress}
            >
              {t.ctaPrimary}
              <ArrowUpRight className="w-3.5 h-3.5" />
            </motion.a>

            <motion.button
              onClick={() => {
                haptic(8);
                setMenuOpen(true);
              }}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#0F1B2D]/12 bg-white/40 backdrop-blur-md text-[#0F1B2D]"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.92 }}
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </motion.button>
          </div>
        </div>
      </header>

      {/* ============ MOBILE MENU ============ */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: EASE_EXPO }}
            className="fixed inset-0 z-[60] md:hidden"
          >
            <div className="absolute inset-0 bg-[#FAFAF7]/98 backdrop-blur-2xl" />
            <div className="relative h-full flex flex-col px-6 pt-6 pb-10">
              <div className="flex items-center justify-between shrink-0">
                <Brand lead={t.brandLead} suffix={t.brandSuffix} size="xl" />
                <motion.button
                  onClick={() => {
                    haptic(6);
                    setMenuOpen(false);
                  }}
                  className="w-10 h-10 rounded-full border border-[#0F1B2D]/12 flex items-center justify-center"
                  whileHover={{ scale: 1.08, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  transition={{ duration: 0.25, ease: EASE_EXPO }}
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </motion.button>
              </div>

              <motion.nav
                className="flex-1 flex flex-col justify-center gap-6 py-10 min-h-0"
                initial="hidden"
                animate="visible"
                variants={{
                  hidden: {},
                  visible: {
                    transition: { staggerChildren: 0.08, delayChildren: 0.12 },
                  },
                }}
              >
                {t.nav.map((item, i) => (
                  <motion.a
                    key={item.label + i}
                    href={item.href}
                    onClick={() => {
                      haptic(10);
                      setMenuOpen(false);
                    }}
                    className="text-4xl font-bold text-[#0F1B2D] w-fit"
                    variants={{
                      hidden: { opacity: 0, y: 32 },
                      visible: {
                        opacity: 1,
                        y: 0,
                        transition: { duration: 0.55, ease: EASE_EXPO },
                      },
                    }}
                    whileHover={{ x: 6, color: "#FF6B1A" }}
                    transition={{ duration: 0.2 }}
                  >
                    {item.label}
                  </motion.a>
                ))}
              </motion.nav>

              <motion.div
                className="flex flex-col gap-3 mt-auto shrink-0"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45, duration: 0.5, ease: EASE_EXPO }}
              >
                <div className="w-full flex flex-col gap-2 mb-2">
                  <span className="text-[10px] tracking-[0.22em] uppercase text-[#5A6473] font-semibold px-2 mb-1">
                    {t.langLabel}
                  </span>
                  {LANGS.map((l) => {
                    const active = l === lang;
                    return (
                      <motion.button
                        key={l}
                        onClick={() => {
                          haptic(12);
                          setLang(l);
                        }}
                        className={`w-full inline-flex items-center justify-between gap-2 px-5 py-3 rounded-full border text-sm font-semibold transition-all duration-300 ${
                          active
                            ? "border-[#FF6B1A]/40 bg-[#FF6B1A]/10 text-[#C2410C]"
                            : "border-[#0F1B2D]/15 text-[#0F1B2D]/80 hover:bg-[#0F1B2D]/5"
                        }`}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.97 }}
                      >
                        <span className="flex items-center gap-3">
                          <span className="text-[10px] font-bold tracking-wider uppercase opacity-70 min-w-[26px] text-start">
                            {LANG_LABEL[l]}
                          </span>
                          <span>{LANG_NAME[l]}</span>
                        </span>
                        {active && <Check className="w-4 h-4 text-[#FF6B1A]" />}
                      </motion.button>
                    );
                  })}
                </div>

                <motion.a
                  href="#contact"
                  onClick={() => {
                    haptic(15);
                    setMenuOpen(false);
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-[#FF6B1A] text-white text-sm font-semibold shadow-[0_8px_24px_-10px_rgba(255,107,26,0.5)]"
                  whileHover={hoverLift}
                  whileTap={tapPress}
                >
                  {t.ctaPrimary}
                  <ArrowUpRight className="w-4 h-4" />
                </motion.a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ============ HERO ============ */}
      <section
        className="relative min-h-[100svh] w-full overflow-hidden flex flex-col"
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onPointerDown={handlePointerDown}
      >
        <div className="energy-grid" aria-hidden />

        <div
          aria-hidden
          className="absolute left-1/2 top-[55%] -translate-x-1/2 -translate-y-1/2 w-[900px] h-[600px] pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(255,107,26,0.10) 0%, rgba(255,107,26,0.04) 35%, transparent 70%)",
            filter: "blur(80px)",
          }}
        />

        <svg
          className="absolute inset-0 w-full h-full pointer-events-none"
          aria-hidden
        >
          <defs>
            <radialGradient id="dotGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FF6B1A" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#FF6B1A" stopOpacity="0" />
            </radialGradient>
          </defs>
          {[
            { x: "18%", y: "22%", d: "0s" },
            { x: "72%", y: "18%", d: "1.4s" },
            { x: "85%", y: "62%", d: "0.8s" },
            { x: "28%", y: "78%", d: "2.1s" },
            { x: "55%", y: "48%", d: "1.1s" },
          ].map((p, i) => (
            <circle
              key={i}
              cx={p.x}
              cy={p.y}
              r="3"
              fill="url(#dotGlow)"
              style={{
                animation: `pulseDot 3.6s ease-in-out ${p.d} infinite`,
              }}
            />
          ))}
        </svg>

        <div className="hero-image-wrap">
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse at 70% 60%, rgba(255,107,26,0.16) 0%, rgba(255,107,26,0.05) 45%, transparent 75%)",
              filter: "blur(90px)",
            }}
          />

          <div className="hero-image-mask absolute inset-0">
            <div className="hero-image-mask-v absolute inset-0">
              <img
                src="/imgs/Abuja-Solar-Energy-Company-in-Abuja-Nigeria-111111-2048x1143.webp"
                alt=""
                className="absolute inset-0 w-full h-full object-cover"
                style={{
                  filter: "grayscale(1) contrast(1.05) brightness(0.95)",
                  opacity: 0.22,
                }}
                loading="eager"
              />

              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(255,107,26,0.38) 0%, rgba(255,140,60,0.22) 40%, rgba(255,107,26,0.10) 70%, transparent 100%)",
                  mixBlendMode: "multiply",
                }}
              />

              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    "radial-gradient(ellipse at 65% 55%, rgba(255,107,26,0.22) 0%, rgba(255,140,60,0.10) 45%, transparent 75%)",
                  mixBlendMode: "overlay",
                }}
              />

              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    "linear-gradient(to top, rgba(255,180,120,0.10) 0%, transparent 45%)",
                  mixBlendMode: "screen",
                }}
              />
            </div>
          </div>

          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse at 70% 60%, transparent 30%, rgba(250,250,247,0.18) 70%, rgba(250,250,247,0.35) 100%)",
            }}
          />
        </div>

        <motion.div
          aria-hidden
          className="absolute inset-0 pointer-events-none z-[7]"
          animate={{ opacity: spotlight.active ? 1 : 0 }}
          transition={{
            duration: spotlight.active ? 0.25 : 1.1,
            ease: "easeOut",
          }}
          style={{
            background: `
              radial-gradient(circle 220px at ${spotlight.x}px ${spotlight.y}px, rgba(255,150,60,1) 0%, rgba(255,107,26,0.85) 18%, rgba(255,107,26,0.35) 42%, rgba(255,107,26,0.06) 62%, transparent 72%),
              radial-gradient(circle 480px at ${spotlight.x}px ${spotlight.y}px, rgba(255,107,26,0.28) 0%, rgba(255,107,26,0.08) 40%, transparent 65%)
            `,
            mixBlendMode: "screen",
          }}
        />

        {!isTouch && (
          <motion.div
            aria-hidden
            className="absolute top-0 left-0 pointer-events-none z-[8]"
            animate={{
              x: spotlight.x,
              y: spotlight.y,
              opacity: spotlight.active ? 1 : 0,
            }}
            transition={{
              x: { duration: 0.4, ease: "easeOut" },
              y: { duration: 0.4, ease: "easeOut" },
              opacity: { duration: 0.4 },
            }}
          >
            {ORBIT_FLOATERS.map((f) => (
              <motion.div
                key={f.id}
                className="absolute top-0 left-0"
                animate={{ rotate: 360 }}
                transition={{
                  duration: f.duration,
                  repeat: Infinity,
                  ease: "linear",
                }}
                style={{ transformOrigin: "0 0" }}
              >
                <div
                  className="absolute rounded-full"
                  style={{
                    width: f.size,
                    height: f.size,
                    background: `radial-gradient(circle, ${f.color} 0%, rgba(255,107,26,0.4) 70%, transparent 100%)`,
                    boxShadow: `0 0 10px ${f.color}, 0 0 20px rgba(255,107,26,0.5)`,
                    transform: `rotate(${f.angleOffset}deg) translateX(${f.radius}px)`,
                    marginLeft: -f.size / 2,
                    marginTop: -f.size / 2,
                    mixBlendMode: "screen",
                  }}
                />
              </motion.div>
            ))}
          </motion.div>
        )}

        <div
          aria-hidden
          className="absolute inset-0 pointer-events-none z-[8] overflow-hidden"
        >
          <AnimatePresence>
            {bursts.map((p) => (
              <motion.div
                key={p.id}
                className="absolute top-0 left-0 rounded-full"
                initial={{ x: p.x, y: p.y, opacity: 1, scale: 1 }}
                animate={{
                  x: p.x + p.dx,
                  y: p.y + p.dy,
                  opacity: 0,
                  scale: 0.3,
                }}
                exit={{ opacity: 0 }}
                transition={{
                  duration: p.duration,
                  ease: "easeOut",
                  delay: p.delay,
                }}
                style={{
                  width: p.size,
                  height: p.size,
                  marginLeft: -p.size / 2,
                  marginTop: -p.size / 2,
                  background: `radial-gradient(circle, ${p.color} 0%, rgba(255,107,26,0.4) 70%, transparent 100%)`,
                  boxShadow: `0 0 12px ${p.color}`,
                  mixBlendMode: "screen",
                }}
              />
            ))}
          </AnimatePresence>
        </div>

        {/* ============ الروبوت + الهالات (بدون الزر الآن) ============ */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: EASE_EXPO, delay: 0.4 }}
          className="hidden lg:flex absolute top-1/2 -translate-y-1/2 end-[4%] xl:end-[6%] z-[30] items-center justify-center w-[42%] max-w-[560px] pointer-events-none"
        >
          <motion.button
            onClick={openChat}
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9, ease: EASE_EXPO }}
            whileHover={{ y: -2, scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            className="absolute top-0 left-0 z-[50] pointer-events-auto inline-flex items-center gap-2.5 px-4 py-3 rounded-full bg-white/95 backdrop-blur-xl border border-[#FF6B1A]/25 shadow-[0_15px_40px_-10px_rgba(255,107,26,0.45)] text-[#0F1B2D] text-sm font-bold cursor-pointer group"
            aria-label={t.chatCta}
            type="button"
          >
            <span className="relative flex w-7 h-7 items-center justify-center shrink-0">
              <motion.span
                className="absolute inset-0 rounded-full bg-[#FF6B1A]/30"
                animate={{ scale: [1, 1.5, 1], opacity: [0.7, 0, 0.7] }}
                transition={{
                  duration: 2.4,
                  repeat: Infinity,
                  ease: "easeOut",
                }}
              />
              <span className="relative flex w-7 h-7 rounded-full bg-gradient-to-br from-[#FF8C42] to-[#E5570A] items-center justify-center shadow-[0_4px_12px_-3px_rgba(255,107,26,0.7)]">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="white"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                </svg>
              </span>
            </span>
            <span className="whitespace-nowrap pe-1">{t.chatCta}</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#FF6B1A] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </motion.button>

          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse 60% 60% at 50% 50%, rgba(255,107,26,0.22) 0%, rgba(255,107,26,0.08) 45%, transparent 75%)",
              filter: "blur(60px)",
            }}
          />

          <motion.div
            className="absolute rounded-full border border-[#FF6B1A]/15"
            style={{ width: "90%", aspectRatio: "1/1" }}
            animate={{ rotate: 360 }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          >
            <span className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-[#FF6B1A] shadow-[0_0_12px_#FF6B1A]" />
          </motion.div>

          <motion.div
            className="absolute rounded-full border border-[#FF6B1A]/10"
            style={{ width: "112%", aspectRatio: "1/1" }}
            animate={{ rotate: -360 }}
            transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          >
            <span className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-1.5 h-1.5 rounded-full bg-[#FF9A3C] shadow-[0_0_10px_#FF9A3C]" />
          </motion.div>

          <motion.img
            src="/imgs/robot.png"
            alt=""
            className="relative z-10 max-w-full max-h-[560px] w-auto object-contain select-none"
            style={{
              filter:
                "drop-shadow(0 30px 60px rgba(255,107,26,0.3)) drop-shadow(0 0 80px rgba(255,107,26,0.15))",
            }}
            draggable={false}
            animate={{ y: [0, -12, 0] }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </motion.div>

        <div className="relative z-10 flex-1 flex flex-col max-w-7xl w-full mx-auto px-5 sm:px-8 lg:px-12 pt-24 sm:pt-32 pb-[calc(1rem+env(safe-area-inset-bottom))] sm:pb-16">
          <div className="animate-fade-up mb-4">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 backdrop-blur-md border border-[#0F1B2D]/10">
              <span className="relative flex w-1.5 h-1.5">
                <span className="absolute inline-flex w-full h-full rounded-full bg-[#FF6B1A] opacity-60 animate-ping" />
                <span className="relative inline-flex w-1.5 h-1.5 rounded-full bg-[#FF6B1A]" />
              </span>
              <span className="text-[10px] sm:text-[11px] tracking-[0.18em] uppercase text-[#5A6473] font-semibold">
                {t.badge}
              </span>
            </div>
          </div>

          <h1
            className="animate-fade-up-1 font-bold tracking-tight leading-[1.2] max-w-3xl lg:max-w-[55%] min-h-[2.4em]"
            style={{ fontSize: "clamp(2rem, 5.4vw, 4.25rem)" }}
          >
            <TypewriterText text={typedText} />
            <span className="tw-cursor" aria-hidden />
          </h1>

          <p className="animate-fade-up-2 mt-6 max-w-lg lg:max-w-[45%] text-sm sm:text-base text-[#5A6473] leading-relaxed">
            {t.subtext}
          </p>

          {/* ===== نسخة الجوال: صورة الروبوت + زر التحدث ===== */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE_EXPO, delay: 0.5 }}
            className="relative z-[30] lg:hidden flex-1 flex flex-col items-center justify-center my-8 min-h-[180px]"
          >
            <motion.img
              src="/imgs/robot.png"
              alt=""
              className="max-h-[240px] w-auto object-contain select-none pointer-events-none"
              style={{
                filter: "drop-shadow(0 20px 40px rgba(255,107,26,0.25))",
              }}
              draggable={false}
              animate={{ y: [0, -8, 0] }}
              transition={{
                duration: 4.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />

            <motion.button
              onClick={openChat}
              initial={{ opacity: 0, y: 12, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6, delay: 1.1, ease: EASE_EXPO }}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.95 }}
              className="relative z-[50] mt-4 inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/95 backdrop-blur-xl border border-[#FF6B1A]/25 shadow-[0_10px_30px_-10px_rgba(255,107,26,0.45)] text-[#0F1B2D] text-xs font-bold pointer-events-auto cursor-pointer"
              aria-label={t.chatCta}
              type="button"
            >
              <span className="relative flex w-6 h-6 items-center justify-center shrink-0">
                <motion.span
                  className="absolute inset-0 rounded-full bg-[#FF6B1A]/30"
                  animate={{ scale: [1, 1.5, 1], opacity: [0.7, 0, 0.7] }}
                  transition={{
                    duration: 2.4,
                    repeat: Infinity,
                    ease: "easeOut",
                  }}
                />
                <span className="relative flex w-6 h-6 rounded-full bg-gradient-to-br from-[#FF8C42] to-[#E5570A] items-center justify-center">
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="white"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                  </svg>
                </span>
              </span>
              <span>{t.chatCta}</span>
            </motion.button>
          </motion.div>

          <div className="animate-fade-up-3 mt-auto lg:mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 w-full sm:w-auto">
            <motion.a
              href="#contact"
              onClick={() => haptic(15)}
              className="group inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3.5 sm:py-4 rounded-full bg-[#FF6B1A] text-white font-semibold text-sm sm:text-base w-full sm:w-auto shadow-[0_10px_25px_-5px_rgba(255,107,26,0.35)]"
              whileHover={{
                y: -2,
                boxShadow: "0 18px 34px -6px rgba(255,107,26,0.5)",
                backgroundColor: "#E5570A",
              }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.2, ease: "easeOut" as const }}
            >
              {t.ctaPrimary}
              <ArrowUpRight className="w-4 h-4" />
            </motion.a>

            <motion.a
              href="#products"
              onClick={() => haptic(10)}
              className="group inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3.5 sm:py-4 rounded-full bg-white/60 backdrop-blur-md border border-[#0F1B2D]/20 text-[#0F1B2D] font-semibold text-sm sm:text-base w-full sm:w-auto"
              whileHover={{
                y: -2,
                backgroundColor: "rgba(255,255,255,0.95)",
                borderColor: "rgba(15,27,45,0.32)",
              }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
            >
              {t.ctaSecondary}
              <ArrowDown className="w-4 h-4" />
            </motion.a>
          </div>
        </div>

        <div className="relative z-10 hidden sm:flex justify-center pb-6">
          <div className="flex flex-col items-center gap-2 text-[#5A6473]">
            <span className="text-[10px] tracking-[0.25em] uppercase">
              {t.scrollHint}
            </span>
            <span className="block w-px h-8 bg-gradient-to-b from-[#0F1B2D]/30 to-transparent" />
          </div>
        </div>
      </section>
    </>
  );
}
