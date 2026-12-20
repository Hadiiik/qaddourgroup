"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ARTICLES,
  CATEGORY_IDS,
  type Article,
  type ArticleParagraph,
  type CategoryId,
} from "@/data/articles";
import { type Lang, useLang } from "@/hooks/useLang";

// ============================================================
// منحنى البراند الرسمي
// ============================================================
const EASE_EXPO = [0.16, 1, 0.3, 1] as const;

// ============================================================
// نصوص الواجهة
// ============================================================
const COPY: Record<
  Lang,
  {
    title: string;
    titleHighlight: string; // الكلمة/العبارة التي تظهر بالبرتقالي
    lead: string;
    open: string;
    close: string;
    share: string;
    categories: Record<CategoryId | "all", string>;
    empty: string;
  }
> = {
  ar: {
    title: "خلف الاسم التجاري: حقائق فنية تكشفها مجموعة قدور",
    titleHighlight: "خلف الاسم التجاري",
    lead: "أفكار مركّزة حول المحوّلات، الألواح، والبطاريات — بلغة تفهمها، وقرارات تستحقها.",
    open: "افتح المقال",
    close: "إغلاق",
    share: "مشاركة",
    empty: "لا توجد مقالات في هذه الفئة بعد.",
    categories: {
      all: "الكل",
      inverters: "المحوّلات",
      panels: "الألواح",
      batteries: "البطاريات",
    },
  },
  en: {
    title: "Behind the Brand: Technical Facts Revealed by Qaddour Group",
    titleHighlight: "Behind the Brand",
    lead: "Focused insights on inverters, panels, and batteries — in a language you understand, for decisions that matter.",
    open: "Open article",
    close: "Close",
    share: "Share",
    empty: "No articles in this category yet.",
    categories: {
      all: "All",
      inverters: "Inverters",
      panels: "Panels",
      batteries: "Batteries",
    },
  },
  zh: {
    title: "品牌背后：Qaddour 集团揭示的技术真相",
    titleHighlight: "品牌背后",
    lead: "关于逆变器、太阳能板和电池的深度洞察——用你听得懂的语言，为重要的决定而写。",
    open: "打开文章",
    close: "关闭",
    share: "分享",
    empty: "此分类下暂无文章。",
    categories: {
      all: "全部",
      inverters: "逆变器",
      panels: "太阳能板",
      batteries: "电池",
    },
  },
};

// ============================================================
// مساعد: تقسيم العنوان إلى أجزاء مع تمييز العبارة المطلوبة
// ============================================================
function splitTitle(title: string, highlight: string) {
  if (!highlight || !title.includes(highlight)) {
    return [{ text: title, highlight: false }];
  }
  const parts = title.split(highlight);
  const out: { text: string; highlight: boolean }[] = [];
  parts.forEach((part, i) => {
    if (part) out.push({ text: part, highlight: false });
    if (i < parts.length - 1) out.push({ text: highlight, highlight: true });
  });
  return out;
}

// ============================================================
// عرض فقرة ديناميكياً (text | quote | list)
// ============================================================
function Paragraph({ p }: { p: ArticleParagraph }) {
  if (p.type === "quote") {
    return (
      <blockquote className="relative border-s-[3px] border-[#FF6B1A] ps-4 text-[#0F1B2D] font-medium leading-relaxed">
        {p.content as string}
      </blockquote>
    );
  }
  if (p.type === "list" && Array.isArray(p.content)) {
    return (
      <ul className="space-y-2.5">
        {p.content.map((item, i) => (
          <li key={i} className="flex items-start gap-2.5">
            <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#FF6B1A] shrink-0" />
            <span className="font-normal">{item}</span>
          </li>
        ))}
      </ul>
    );
  }
  return <p className="font-normal">{p.content as string}</p>;
}

// ============================================================
// صف الهوك — السطح الوحيد الظاهر
// ============================================================
function HookRow({
  article,
  lang,
  onOpen,
  registerTrigger,
}: {
  article: Article;
  lang: Lang;
  onOpen: (id: string) => void;
  registerTrigger: (id: string, el: HTMLButtonElement | null) => void;
}) {
  const copy = COPY[lang];

  return (
    <motion.button
      type="button"
      ref={(el) => registerTrigger(article.id, el)}
      onClick={() => onOpen(article.id)}
      variants={{
        hidden: { opacity: 0, y: 20 },
        show: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.6, ease: EASE_EXPO },
        },
      }}
      whileHover={{ y: -2, transition: { duration: 0.2, ease: "easeOut" } }}
      whileTap={{ scale: 0.99 }}
      className="group w-full text-start rounded-2xl border border-[#0F1B2D]/8 bg-white/70 backdrop-blur px-6 sm:px-8 py-7 sm:py-8 transition-colors duration-200 hover:border-[#FF6B1A]/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B1A]/50"
      aria-label={`${copy.open}: ${article.hook}`}
    >
      <span
        className="block font-semibold tracking-tight text-[#0F1B2D]"
        style={{ fontSize: "clamp(1.25rem, 2.4vw, 1.85rem)", lineHeight: 1.25 }}
      >
        {article.hook}
      </span>

      <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#5A6473] group-hover:text-[#FF6B1A] transition-colors duration-200">
        {copy.open}
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden="true"
          className="transition-transform duration-200 group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5"
        >
          <path
            d="M6 3l5 5-5 5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    </motion.button>
  );
}

// ============================================================
// عرض المقال الكامل — يملأ الصفحة
// ============================================================
function ArticleOverlay({
  article,
  lang,
  onClose,
}: {
  article: Article;
  lang: Lang;
  onClose: () => void;
}) {
  const copy = COPY[lang];
  const closeRef = useRef<HTMLButtonElement>(null);

  const shareArticle = async () => {
    const url = new URL(
      `/articles/${encodeURIComponent(article.id)}`,
      window.location.origin,
    ).toString();
    const articleText = article.paragraphs
      .map((paragraph) =>
        Array.isArray(paragraph.content)
          ? paragraph.content.join("\n")
          : paragraph.content,
      )
      .join("\n\n");

    if (navigator.share) {
      try {
        await navigator.share({
          title: article.hook,
          text: articleText,
          url,
        });
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError")
          return;
      }
    }

    try {
      await navigator.clipboard.writeText(
        `${article.hook}\n\n${articleText}\n\n${url}`,
      );
    } catch {
      // Sharing and clipboard access may be unavailable in the current browser.
    }
  };

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  return (
    <motion.div
      className="fixed inset-0 z-50 bg-[#FAFAF7] overflow-x-hidden overflow-y-auto overscroll-contain"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 24 }}
      transition={{ duration: 0.5, ease: EASE_EXPO }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="article-hook-title"
      dir={lang === "ar" ? "rtl" : "ltr"}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 mx-auto w-[600px] h-[600px] rounded-full bg-[#FF6B1A]/[0.08] blur-[100px]"
      />

      <div className="relative max-w-3xl mx-auto px-5 sm:px-8 lg:px-12 py-10 sm:py-16">
        <div className="flex items-center justify-between gap-4 mb-10">
          <button
            type="button"
            onClick={shareArticle}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#0F1B2D] hover:text-[#FF6B1A] transition-colors duration-200"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M10.5 5.5 5.5 8l5 2.5M13 4a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0ZM7 8a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0Zm6 4a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0Z"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            {copy.share}
          </button>

          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label={copy.close}
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/80 backdrop-blur border border-[#0F1B2D]/10 text-[#0F1B2D] hover:border-[#0F1B2D]/25 transition-colors duration-200"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M4 4l8 8M12 4l-8 8"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        <motion.h1
          id="article-hook-title"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE_EXPO, delay: 0.05 }}
          className="font-bold tracking-tight text-[#0F1B2D]"
          style={{
            fontSize: "clamp(1.75rem, 4.5vw, 3.25rem)",
            lineHeight: 1.15,
          }}
        >
          {article.hook}
        </motion.h1>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.6, ease: EASE_EXPO, delay: 0.15 }}
          className="mt-8 mb-10 h-[2px] w-16 bg-[#FF6B1A] rounded-full origin-start rtl:origin-right"
        />

        <motion.div
          initial="hidden"
          animate="show"
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.08, delayChildren: 0.2 } },
          }}
          className="space-y-6 text-[#5A6473] text-base sm:text-lg leading-relaxed font-normal"
        >
          {article.paragraphs.map((p, i) => (
            <motion.div
              key={i}
              variants={{
                hidden: { opacity: 0, y: 16 },
                show: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.6, ease: EASE_EXPO },
                },
              }}
            >
              <Paragraph p={p} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.div>
  );
}

// ============================================================
// القسم الرئيسي
// ============================================================
export function ArticlesSection() {
  const lang = useLang();
  const [activeCategory, setActiveCategory] = useState<CategoryId | "all">(
    "all",
  );
  const [openId, setOpenId] = useState<string | null>(null);

  const copy = COPY[lang];

  const triggersRef = useRef<Map<string, HTMLButtonElement>>(new Map());
  const registerTrigger = useCallback(
    (id: string, el: HTMLButtonElement | null) => {
      if (el) triggersRef.current.set(id, el);
      else triggersRef.current.delete(id);
    },
    [],
  );

  const filtered = useMemo(
    () =>
      activeCategory === "all"
        ? ARTICLES[lang]
        : ARTICLES[lang].filter((a) => a.category === activeCategory),
    [activeCategory, lang],
  );

  const openArticle = useCallback((id: string) => {
    setOpenId(id);
    window.history.pushState({ articleOpen: id }, "");
  }, []);

  const closeArticle = useCallback(() => {
    setOpenId(null);
    if (window.history.state?.articleOpen) {
      window.history.back();
    }
  }, []);

  useEffect(() => {
    const onPop = () => {
      setOpenId((current) => {
        if (current) {
          requestAnimationFrame(() => {
            triggersRef.current.get(current)?.focus();
          });
        }
        return null;
      });
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const openArticleObj = openId
    ? (ARTICLES[lang].find((a) => a.id === openId) ?? null)
    : null;

  // تقسيم العنوان: الكلمة المحددة برتقالي، والباقي كحلي
  const titleParts = splitTitle(copy.title, copy.titleHighlight);

  return (
    <section
      dir={lang === "ar" ? "rtl" : "ltr"}
      className="relative bg-[#FAFAF7] py-20 sm:py-28 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 mx-auto w-[600px] h-[600px] rounded-full bg-[#FF6B1A]/[0.08] blur-[100px]"
      />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* الرأس — العنوان: "خلف الاسم التجاري" برتقالي فقط */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: EASE_EXPO }}
          className="max-w-3xl mb-12 sm:mb-16"
        >
          <h2
            className="font-bold tracking-tight"
            style={{
              fontSize: "clamp(1.75rem, 4.5vw, 3.25rem)",
              lineHeight: 1.15,
            }}
          >
            {titleParts.map((part, i) =>
              part.highlight ? (
                <span key={i} className="text-[#FF6B1A]">
                  {part.text}
                </span>
              ) : (
                <span key={i} className="text-[#0F1B2D]">
                  {part.text}
                </span>
              ),
            )}
          </h2>
        </motion.div>

        {/* فلاتر الفئات */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: EASE_EXPO, delay: 0.1 }}
          className="flex flex-wrap gap-2 sm:gap-3 mb-10 sm:mb-12"
        >
          {CATEGORY_IDS.map((id) => {
            const active = activeCategory === id;
            return (
              <motion.button
                key={id}
                type="button"
                whileTap={{ scale: 0.97 }}
                onClick={() => setActiveCategory(id)}
                className={[
                  "rounded-full px-4 sm:px-5 py-2 text-[11px] sm:text-xs font-medium uppercase tracking-[0.18em]",
                  "transition-colors duration-200",
                  active
                    ? "bg-[#FF6B1A]/10 text-[#C2410C] border border-[#FF6B1A]/30"
                    : "bg-white/80 backdrop-blur border border-[#0F1B2D]/10 text-[#5A6473] hover:text-[#0F1B2D] hover:border-[#0F1B2D]/20",
                ].join(" ")}
              >
                {copy.categories[id]}
              </motion.button>
            );
          })}
        </motion.div>

        {/* قائمة الهوكات */}
        {filtered.length === 0 ? (
          <p className="text-[#5A6473] text-base font-normal">{copy.empty}</p>
        ) : (
          <motion.div
            key={`${lang}-${activeCategory}`}
            variants={{
              hidden: {},
              show: {
                transition: { staggerChildren: 0.1, delayChildren: 0.15 },
              },
            }}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid gap-4 sm:gap-5 lg:grid-cols-2"
          >
            {filtered.map((article) => (
              <HookRow
                key={article.id}
                article={article}
                lang={lang}
                onOpen={openArticle}
                registerTrigger={registerTrigger}
              />
            ))}
          </motion.div>
        )}
      </div>

      <AnimatePresence>
        {openArticleObj && (
          <ArticleOverlay
            key={openArticleObj.id}
            article={openArticleObj}
            lang={lang}
            onClose={closeArticle}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
