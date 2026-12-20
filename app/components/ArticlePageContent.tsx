import Link from "next/link";
import { type Lang } from "@/hooks/useLang";
import { type Article, type ArticleParagraph } from "@/data/articles";

const COPY: Record<
  Lang,
  {
    back: string;
    moreArticles: string;
    backAria: string;
    moreAria: string;
  }
> = {
  ar: {
    back: "العودة إلى الموقع",
    moreArticles: "اقرأ مقالات أخرى",
    backAria: "العودة إلى الصفحة الرئيسية",
    moreAria: "الانتقال إلى قسم المقالات",
  },
  en: {
    back: "Back to website",
    moreArticles: "Read more articles",
    backAria: "Back to the homepage",
    moreAria: "Go to the articles section",
  },
  zh: {
    back: "返回网站",
    moreArticles: "阅读更多文章",
    backAria: "返回主页",
    moreAria: "前往文章区",
  },
};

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

export function ArticlePageContent({
  article,
  lang,
}: {
  article: Article;
  lang: Lang;
}) {
  const copy = COPY[lang];

  return (
    <main
      dir={lang === "ar" ? "rtl" : "ltr"}
      lang={lang}
      className="relative min-h-[100svh] bg-[#FAFAF7] overflow-x-hidden"
    >
      {/* توهج برتقالي هادئ — مطابق للأوفيرلاي */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 mx-auto w-[600px] h-[600px] rounded-full bg-[#FF6B1A]/[0.08] blur-[100px]"
      />

      <div className="relative max-w-3xl mx-auto px-5 sm:px-8 lg:px-12 py-10 sm:py-16">
        {/* شريط الإجراءات: العودة للرئيسية + اقرأ مقالات أخرى */}
        <nav
          aria-label={copy.backAria}
          className="flex flex-wrap items-center justify-between gap-3 mb-10"
        >
          <Link
            href="/"
            aria-label={copy.backAria}
            className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-[#0F1B2D] hover:text-[#FF6B1A] border border-transparent hover:border-[#0F1B2D]/10 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B1A]/50"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
              className="rtl:rotate-180"
            >
              <path
                d="M10 3L5 8l5 5"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            {copy.back}
          </Link>

          <Link
            href="/#articles"
            aria-label={copy.moreAria}
            className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium bg-white/80 backdrop-blur border border-[#0F1B2D]/10 text-[#0F1B2D] hover:border-[#0F1B2D]/25 hover:text-[#FF6B1A] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B1A]/50"
          >
            {copy.moreArticles}
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
              className="rtl:rotate-180"
            >
              <path
                d="M6 3l5 5-5 5"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        </nav>

        {/* الهوك — H1 */}
        <h1
          className="font-bold tracking-tight text-[#0F1B2D] animate-[fadeUp_0.7s_cubic-bezier(0.16,1,0.3,1)_both]"
          style={{
            fontSize: "clamp(1.75rem, 4.5vw, 3.25rem)",
            lineHeight: 1.15,
          }}
        >
          {article.hook}
        </h1>

        {/* الفاصل البرتقالي */}
        <div
          aria-hidden="true"
          className="mt-8 mb-10 h-[2px] w-16 bg-[#FF6B1A] rounded-full origin-start rtl:origin-right animate-[lineGrow_0.6s_cubic-bezier(0.16,1,0.3,1)_0.15s_both]"
        />

        {/* جسم المقال */}
        <article className="space-y-6 text-[#5A6473] text-base sm:text-lg leading-relaxed font-normal">
          {article.paragraphs.map((p, i) => (
            <div
              key={i}
              className="animate-[fadeUp_0.6s_cubic-bezier(0.16,1,0.3,1)_both]"
              style={{ animationDelay: `${0.2 + i * 0.08}s` }}
            >
              <Paragraph p={p} />
            </div>
          ))}
        </article>

        {/* إجراء سفلي — نفس الزرين لسهولة الوصول */}
        <div className="mt-14 pt-8 border-t border-[#0F1B2D]/8 flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#0F1B2D] hover:text-[#FF6B1A] transition-colors duration-200"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
              className="rtl:rotate-180"
            >
              <path
                d="M10 3L5 8l5 5"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            {copy.back}
          </Link>

          <Link
            href="/#articles"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#0F1B2D] hover:text-[#FF6B1A] transition-colors duration-200"
          >
            {copy.moreArticles}
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
              className="rtl:rotate-180"
            >
              <path
                d="M6 3l5 5-5 5"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        </div>
      </div>
    </main>
  );
}
