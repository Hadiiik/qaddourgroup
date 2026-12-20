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
 * يقرأ اللغة من localStorage (تفضيل المستخدم).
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
 * يكتشف اللغة من لغة الجهاز/المتصفح.
 * navigator.languages أولاً (قائمة التفضيلات) ثم navigator.language.
 */
function detectBrowserLang(): Lang {
  if (typeof navigator === "undefined") return DEFAULT_LANG;

  const candidates: string[] = [];
  if (Array.isArray(navigator.languages)) {
    candidates.push(...navigator.languages);
  }
  if (navigator.language) candidates.push(navigator.language);

  for (const raw of candidates) {
    const code = raw.toLowerCase();
    if (code.startsWith("ar")) return "ar";
    if (code.startsWith("zh")) return "zh";
    if (code.startsWith("en")) return "en";
  }
  return DEFAULT_LANG;
}

/**
 * اللغة المفضّلة:
 * 1) localStorage (تفضيل المستخدم الصريح)
 * 2) navigator.languages / navigator.language (لغة الجهاز)
 * 3) "ar" (الافتراضي)
 */
function detectLang(): Lang {
  return readStoredLang() ?? detectBrowserLang();
}

function applyLangToHtml(lang: Lang) {
  if (typeof document === "undefined") return;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.documentElement.lang = lang;
}

function extractLangFromDetail(detail: unknown): Lang | null {
  if (typeof detail === "string" && isLang(detail)) return detail;
  if (detail && typeof detail === "object" && "lang" in detail) {
    const maybe = (detail as { lang?: unknown }).lang;
    if (isLang(maybe)) return maybe;
  }
  return null;
}

export function useLang(): Lang {
  // ⚠️ القيمة الأولية = "ar" دائماً (Hydration-safe)
  const [lang, setLangState] = useState<Lang>(DEFAULT_LANG);

  // بعد التركيب: اكتشف اللغة وطبّق
  useEffect(() => {
    const detected = detectLang();
    if (detected !== lang) setLangState(detected);
    applyLangToHtml(detected);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // استمع لتغييرات اللغة من أي مكوّن آخر
  useEffect(() => {
    const handler = (e: Event) => {
      const next = extractLangFromDetail((e as CustomEvent).detail);
      if (next) {
        setLangState(next);
        applyLangToHtml(next);
      }
    };
    window.addEventListener(LANG_EVENT, handler);
    return () => window.removeEventListener(LANG_EVENT, handler);
  }, []);

  return lang;
}

export function setLang(next: Lang) {
  if (!isLang(next)) return;
  if (typeof window === "undefined") return;

  try {
    window.localStorage.setItem(STORAGE_KEY, next);
  } catch {
    // تجاهل
  }

  applyLangToHtml(next);
  window.dispatchEvent(new CustomEvent<Lang>(LANG_EVENT, { detail: next }));
}