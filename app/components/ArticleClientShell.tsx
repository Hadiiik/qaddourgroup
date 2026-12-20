"use client";

import { useLang } from "@/hooks/useLang";
import { ARTICLES, type Article, type Lang } from "@/data/articles";
import { ArticlePageContent } from "@/app/components/ArticlePageContent";

const LANGS: Lang[] = ["ar", "en", "zh"];

function findArticleAnyLang(id: string): Article | null {
  for (const l of LANGS) {
    const a = ARTICLES[l].find((x) => x.id === id);
    if (a) return a;
  }
  return null;
}

/**
 * Shell العميل:
 * - يستخدم useLang (المشترك، Hydration-safe، يكتشف localStorage → navigator → ar)
 * - يعيد render ArticlePageContent باللغة الصحيحة فوراً
 * - أثناء التهيئة (أول render) يعرض العربية (نفس ما في HTML الخادم) → لا mismatch
 */
export function ArticleClientShell({ articleId }: { articleId: string }) {
  const lang = useLang();

  // ابحث في اللغة الحالية، وإن لم يوجد fallback لأي لغة
  const article =
    ARTICLES[lang].find((a) => a.id === articleId) ??
    findArticleAnyLang(articleId);

  if (!article) {
    // نظرياً مستحيل — السيرفر تحقق من الوجود قبل الوصول هنا
    return null;
  }

  return <ArticlePageContent article={article} lang={lang} />;
}
