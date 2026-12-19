"use client";

import { useEffect, useState } from "react";

export type Lang = "ar" | "en" | "zh";
export const LANGS: Lang[] = ["ar", "en", "zh"];
export const STORAGE_KEY = "qaddour-lang";
export const LANG_EVENT = "qaddour-lang-change";

const DEFAULT_LANG: Lang = "ar";

function isLang(v: unknown): v is Lang {
  return typeof v === "string" && (LANGS as string[]).includes(v);
}

/**
 * يقرأ اللغة من localStorage — للعميل فقط.
 * لا يُستدعى أثناء SSR.
 */
function readStoredLang(): Lang | null {
  if (typeof window === "undefined") return null;
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return isLang(stored) ? stored : null;
  } catch {
    return null;
  }
}

/**
 * يطبّق اللغة على <html> (dir + lang).
 */
function applyLangToHtml(lang: Lang) {
  if (typeof document === "undefined") return;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.documentElement.lang = lang;
}

/**
 * Hook اللغة — يبدأ دائماً بـ "ar" على الخادم والعميل (لتجنب Hydration mismatch)،
 * ثم يقرأ localStorage بعد التركيب ويحدّث الحالة إن لزم.
 * يستمع لحدث qaddour-lang-change لتحديث فوري عبر كل المكوّنات.
 */
export function useLang(): Lang {
  // ⚠️ القيمة الأولية ثابتة = "ar" — لا تقرأ localStorage هنا
  const [lang, setLangState] = useState<Lang>(DEFAULT_LANG);

  // بعد التركيب: اقرأ localStorage وطبّق اللغة
  useEffect(() => {
    const stored = readStoredLang();
    if (stored && stored !== lang) {
      setLangState(stored);
    }
    applyLangToHtml(stored ?? lang);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // استمع لتغييرات اللغة من أي مكوّن آخر
  useEffect(() => {
    const handler = (e: Event) => {
      const next = (e as CustomEvent<Lang>).detail;
      if (isLang(next)) {
        setLangState(next);
        applyLangToHtml(next);
      }
    };
    window.addEventListener(LANG_EVENT, handler);
    return () => window.removeEventListener(LANG_EVENT, handler);
  }, []);

  return lang;
}

/**
 * تبديل اللغة — يحدّث localStorage + يطلق الحدث + يطبّق على <html>.
 * كل المكوّنات التي تستخدم useLang ستتحدّث فوراً.
 */
export function setLang(next: Lang) {
  if (!isLang(next)) return;
  if (typeof window === "undefined") return;

  try {
    window.localStorage.setItem(STORAGE_KEY, next);
  } catch {
    // تجاهل أخطاء التخزين (وضع خاص، حصة ممتلئة…)
  }

  applyLangToHtml(next);
  window.dispatchEvent(new CustomEvent<Lang>(LANG_EVENT, { detail: next }));
}