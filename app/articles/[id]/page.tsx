import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ARTICLES, type Article, type Lang } from "@/data/articles";
import { ArticleClientShell } from "@/app/components/ArticleClientShell";

// ============================================================
// SITE CONFIG — عدّل النطاق هنا
// ============================================================
const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://qaddourgroup.vercel.app";
const SITE_NAME = "Qaddour Group";

// ============================================================
// اللغات
// ============================================================
const LANGS: Lang[] = ["ar", "en", "zh"];
const DEFAULT_LANG: Lang = "ar";

// ============================================================
// generateStaticParams — يبني كل الصفحات وقت البناء (SSG)
// ============================================================
export async function generateStaticParams() {
  const ids = new Set<string>();
  LANGS.forEach((l) => {
    ARTICLES[l].forEach((a) => ids.add(a.id));
  });
  return Array.from(ids).map((id) => ({ id }));
}

// ============================================================
// findArticle — يبحث بالـ id في جميع اللغات
// ============================================================
function findArticle(id: string, lang: Lang): Article | null {
  return ARTICLES[lang].find((a) => a.id === id) ?? null;
}

function findArticleAnyLang(id: string): Article | null {
  for (const l of LANGS) {
    const a = findArticle(id, l);
    if (a) return a;
  }
  return null;
}

// ============================================================
// generateMetadata — SEO كامل (يعتمد على العربية الافتراضية)
// ============================================================
export async function generateMetadata({
  params,
}: {
  params: { id: string };
}): Promise<Metadata> {
  // ⚠️ السيرفر لا يعرف لغة المستخدم — يستخدم الافتراضية للـ SEO
  const article =
    findArticle(params.id, DEFAULT_LANG) ?? findArticleAnyLang(params.id);

  if (!article) {
    return {
      title: "المقال غير موجود — Qaddour Group",
      robots: { index: false, follow: false },
    };
  }

  const articleText = article.paragraphs
    .map((p) =>
      Array.isArray(p.content) ? p.content.join(" ") : (p.content as string),
    )
    .join(" ")
    .slice(0, 160);

  const url = `${SITE_URL}/articles/${article.id}`;
  const image = `${SITE_URL}/og/article-${article.id}.png`;

  return {
    title: `${article.hook} | ${SITE_NAME}`,
    description: articleText,
    keywords: [
      "Qaddour Group",
      "مجموعة قدور",
      "طاقة شمسية",
      "solar energy",
      "انفرترات",
      "بطاريات",
      "ألواح شمسية",
      article.category,
    ],
    alternates: {
      canonical: url,
      languages: {
        "ar-SY": url,
        en: url,
        zh: url,
        "x-default": url,
      },
    },
    openGraph: {
      type: "article",
      url,
      siteName: SITE_NAME,
      title: article.hook,
      description: articleText,
      locale: "ar_SY",
      alternateLocale: ["en_US", "zh_CN"],
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: article.hook,
        },
      ],
      publishedTime: new Date().toISOString(),
    },
    twitter: {
      card: "summary_large_image",
      title: article.hook,
      description: articleText,
      images: [image],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    authors: [{ name: SITE_NAME, url: SITE_URL }],
    creator: SITE_NAME,
    publisher: SITE_NAME,
    category: article.category,
  };
}

// ============================================================
// الصفحة — Server Component
// ============================================================
export default function ArticlePage({ params }: { params: { id: string } }) {
  // ⚠️ السيرفر يعرض النسخة العربية الافتراضية للـ SEO
  const defaultArticle =
    findArticle(params.id, DEFAULT_LANG) ?? findArticleAnyLang(params.id);

  if (!defaultArticle) {
    notFound();
  }

  const url = `${SITE_URL}/articles/${defaultArticle.id}`;
  const articleText = defaultArticle.paragraphs
    .map((p) =>
      Array.isArray(p.content) ? p.content.join(" ") : (p.content as string),
    )
    .join(" ");

  // ============================================================
  // JSON-LD — Article + BreadcrumbList + Organization
  // (بالعربية الافتراضية — Googlebot يفهرس النسخة العربية)
  // ============================================================
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${url}#article`,
        headline: defaultArticle.hook,
        description: articleText.slice(0, 300),
        inLanguage: "ar",
        mainEntityOfPage: { "@type": "WebPage", "@id": url },
        author: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
        publisher: {
          "@type": "Organization",
          name: SITE_NAME,
          url: SITE_URL,
          logo: {
            "@type": "ImageObject",
            url: `${SITE_URL}/imgs/logo.png`,
          },
        },
        articleSection: defaultArticle.category,
        wordCount: articleText.split(/\s+/).length,
        datePublished: new Date().toISOString(),
        dateModified: new Date().toISOString(),
        image: `${SITE_URL}/og/article-${defaultArticle.id}.png`,
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "الرئيسية",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "المقالات",
            item: `${SITE_URL}/#articles`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: defaultArticle.hook,
            item: url,
          },
        ],
      },
      {
        "@type": "Organization",
        "@id": `${SITE_URL}#organization`,
        name: SITE_NAME,
        url: SITE_URL,
        logo: `${SITE_URL}/imgs/logo.png`,
        sameAs: [`https://wa.me/963997533246`],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* الـ Shell العميل: يكتشف اللغة ويعرض النسخة الصحيحة */}
      <ArticleClientShell articleId={defaultArticle.id} />
    </>
  );
}
