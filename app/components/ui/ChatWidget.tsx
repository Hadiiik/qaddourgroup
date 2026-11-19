"use client";

import { useEffect, useRef, useState, useCallback, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Send,
  Trash2,
  Maximize2,
  Minimize2,
  Sparkles,
  Phone,
  Mic,
  Volume2,
  VolumeX,
  ChevronUp,
  ChevronDown,
  AlertTriangle,
} from "lucide-react";
import ReactMarkdown from "react-markdown";
import type { Components } from "react-markdown";

/* ============================================================
   إعدادات
   ============================================================ */
type Lang = "ar" | "en" | "zh";
const STORAGE_KEY_CHAT = "qaddour-chat-history";
const STORAGE_KEY_LANG = "qaddour-lang";
const OPEN_CHAT_EVENT = "qaddour-open-chat";
const MAX_SEND_HISTORY = 10;
const WIDGET_APPEAR_DELAY = 13000;
const HIDE_DURATION_MS = 8000;
const SCROLL_IDLE_DELAY = 800;
const WANDER_INTERVAL_MS = 12000;

const COPY = {
  ar: {
    title: "مساعد قدور جروب",
    subtitle: "متصل الآن",
    placeholder: "اكتب سؤالك...",
    placeholderThinking: "أفكر... الرجاء الانتظار",
    placeholderRecording: "جاري التسجيل...",
    send: "إرسال",
    clear: "مسح المحادثة",
    welcome: "مرحباً! أنا مساعد قدور جروب. كيف أقدر أساعدك اليوم؟",
    error: "عذراً، حدث خطأ. حاول مرة أخرى.",
    thinking: "أفكر",
    fullscreen: "ملء الشاشة",
    exitFullscreen: "خروج من ملء الشاشة",
    poweredBy: "مدعوم بالذكاء الاصطناعي",
    me: "أنا",
    startRecording: "بدء التسجيل الصوتي",
    stopAndSend: "إيقاف وإرسال",
    cancel: "إلغاء",
    listening: "أستمع إليك...",
    speechNotSupported: "التسجيل الصوتي غير مدعوم في متصفحك",
    speakMessage: "استمع للرد",
    stopSpeaking: "إيقاف القراءة",
    scrollToTop: "أعلى",
    scrollToBottom: "أسفل",
    noSpeechDetected: "لم يتم التقاط صوت",
    suggestionsTitle: "جرّب أحد هذه الأسئلة",
    clearConfirmTitle: "حذف المحادثة؟",
    clearConfirmMessage: "سيتم حذف جميع الرسائل نهائياً. هل أنت متأكد؟",
    clearConfirmYes: "نعم، احذف",
    clearConfirmNo: "إلغاء",
    suggestions: [
      "ما هي منتجاتكم؟",
      "بدي بطارية 5 كيلو",
      "كم سعر الألواح؟",
      "في وكيل عندكم بدمشق؟",
      "بدي أشتري بالجملة",
    ],
    robotPhrases: [
      "كيف أقدر أساعدك؟",
      "استفسار عن منتجاتنا؟",
      "هل تحتاج عرض سعر؟",
      "اسألني أي شيء",
    ],
  },
  en: {
    title: "Qaddour Assistant",
    subtitle: "Online now",
    placeholder: "Type your question...",
    placeholderThinking: "Thinking... please wait",
    placeholderRecording: "Recording...",
    send: "Send",
    clear: "Clear chat",
    welcome: "Hi! I'm the Qaddour assistant. How can I help you today?",
    error: "Sorry, an error occurred. Please try again.",
    thinking: "Thinking",
    fullscreen: "Fullscreen",
    exitFullscreen: "Exit fullscreen",
    poweredBy: "AI-powered",
    me: "Me",
    startRecording: "Start voice recording",
    stopAndSend: "Stop and send",
    cancel: "Cancel",
    listening: "Listening...",
    speechNotSupported: "Voice input is not supported in your browser",
    speakMessage: "Listen to reply",
    stopSpeaking: "Stop speaking",
    scrollToTop: "Top",
    scrollToBottom: "Bottom",
    noSpeechDetected: "No speech detected",
    suggestionsTitle: "Try one of these",
    clearConfirmTitle: "Clear conversation?",
    clearConfirmMessage:
      "All messages will be permanently deleted. Are you sure?",
    clearConfirmYes: "Yes, clear",
    clearConfirmNo: "Cancel",
    suggestions: [
      "What products do you have?",
      "I need a 5 kWh battery",
      "How much for solar panels?",
      "Do you have an agent in Damascus?",
      "I want to buy wholesale",
    ],
    robotPhrases: [
      "How can I help?",
      "Ask me anything",
      "Need a quote?",
      "Curious about our products?",
    ],
  },
  zh: {
    title: "卡杜尔助手",
    subtitle: "在线",
    placeholder: "输入您的问题...",
    placeholderThinking: "思考中...请稍候",
    placeholderRecording: "录音中...",
    send: "发送",
    clear: "清除对话",
    welcome: "您好！我是卡杜尔助手。今天有什么可以帮您的？",
    error: "抱歉，出现错误。请重试。",
    thinking: "思考中",
    fullscreen: "全屏",
    exitFullscreen: "退出全屏",
    poweredBy: "AI 支持",
    me: "我",
    startRecording: "开始语音录制",
    stopAndSend: "停止并发送",
    cancel: "取消",
    listening: "正在聆听...",
    speechNotSupported: "您的浏览器不支持语音输入",
    speakMessage: "收听回复",
    stopSpeaking: "停止朗读",
    scrollToTop: "顶部",
    scrollToBottom: "底部",
    noSpeechDetected: "未检测到语音",
    suggestionsTitle: "试试这些问题",
    clearConfirmTitle: "清除对话？",
    clearConfirmMessage: "所有消息将被永久删除。您确定吗？",
    clearConfirmYes: "确定清除",
    clearConfirmNo: "取消",
    suggestions: [
      "你们有什么产品？",
      "我需要 5 kWh 电池",
      "太阳能板多少钱？",
      "大马士革有代理吗？",
      "我想批发",
    ],
    robotPhrases: [
      "有什么可以帮您？",
      "随便问我",
      "需要报价吗？",
      "对我们的产品感兴趣？",
    ],
  },
} as const;

type ChatRole = "user" | "assistant";
type ChatMessage = {
  id: string;
  role: ChatRole;
  content: string;
  timestamp: number;
  isTyping?: boolean;
};

/* ============================================================
   Hooks
   ============================================================ */
function useQaddourLang(): Lang {
  const [lang, setLang] = useState<Lang>("ar");
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_LANG) as Lang | null;
      if (saved && ["ar", "en", "zh"].includes(saved)) setLang(saved);
    } catch {}
    const handler = (e: Event) => {
      const detail = (e as CustomEvent<{ lang: Lang }>).detail;
      if (detail?.lang) setLang(detail.lang);
    };
    window.addEventListener("qaddour-lang-change", handler as EventListener);
    return () =>
      window.removeEventListener(
        "qaddour-lang-change",
        handler as EventListener,
      );
  }, []);
  return lang;
}

function useIsMobile(breakpoint = 768): boolean {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const mql = window.matchMedia(`(max-width: ${breakpoint - 1}px)`);
    const update = () => setIsMobile(mql.matches);
    update();
    mql.addEventListener("change", update);
    return () => mql.removeEventListener("change", update);
  }, [breakpoint]);
  return isMobile;
}

/* ============================================================
   Speech Recognition
   ============================================================ */
type SpeechRecognitionAlternativeLike = { transcript: string };
type SpeechRecognitionResultLike = {
  readonly 0: SpeechRecognitionAlternativeLike;
};
type SpeechRecognitionEventLike = {
  results: ArrayLike<SpeechRecognitionResultLike>;
};
type SpeechRecognitionLike = {
  continuous: boolean;
  interimResults: boolean;
  maxAlternatives: number;
  lang: string;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onend: (() => void) | null;
  onerror: ((event: { error?: string }) => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
};
type SpeechRecognitionConstructor = new () => SpeechRecognitionLike;

function useSpeechRecognition(lang: Lang) {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [supported, setSupported] = useState(false);

  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const transcriptRef = useRef("");
  const shouldRestartRef = useRef(false);
  const finalResolveRef = useRef<((text: string) => void) | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const speechWindow = window as Window & {
      SpeechRecognition?: SpeechRecognitionConstructor;
      webkitSpeechRecognition?: SpeechRecognitionConstructor;
    };
    const SR =
      speechWindow.SpeechRecognition || speechWindow.webkitSpeechRecognition;

    if (!SR) {
      setSupported(false);
      return;
    }

    setSupported(true);

    const recognition = new SR();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.maxAlternatives = 1;
    recognition.lang =
      lang === "ar" ? "ar-SA" : lang === "zh" ? "zh-CN" : "en-US";

    recognition.onresult = (event: SpeechRecognitionEventLike) => {
      let full = "";
      for (let i = 0; i < event.results.length; i++) {
        full += event.results[i][0].transcript;
      }
      transcriptRef.current = full;
      setTranscript(full);
    };

    recognition.onend = () => {
      if (finalResolveRef.current) {
        finalResolveRef.current(transcriptRef.current);
        finalResolveRef.current = null;
      }
      if (shouldRestartRef.current) {
        try {
          recognition.start();
        } catch {
          setIsListening(false);
        }
      } else {
        setIsListening(false);
      }
    };

    recognition.onerror = (e: { error?: string }) => {
      if (e?.error === "no-speech" || e?.error === "aborted") return;
      setIsListening(false);
      shouldRestartRef.current = false;
      if (finalResolveRef.current) {
        finalResolveRef.current(transcriptRef.current);
        finalResolveRef.current = null;
      }
    };

    recognitionRef.current = recognition;

    return () => {
      shouldRestartRef.current = false;
      finalResolveRef.current = null;
      try {
        recognition.abort();
      } catch {}
    };
  }, [lang]);

  const start = useCallback(() => {
    if (!recognitionRef.current) return;
    transcriptRef.current = "";
    setTranscript("");
    shouldRestartRef.current = true;
    try {
      recognitionRef.current.start();
      setIsListening(true);
    } catch {}
  }, []);

  const stop = useCallback((): Promise<string> => {
    shouldRestartRef.current = false;
    setIsListening(false);

    return new Promise<string>((resolve) => {
      const rec = recognitionRef.current;
      if (!rec) {
        resolve(transcriptRef.current);
        return;
      }
      finalResolveRef.current = resolve;

      try {
        rec.stop();
      } catch {
        if (finalResolveRef.current) {
          finalResolveRef.current(transcriptRef.current);
          finalResolveRef.current = null;
        }
      }

      setTimeout(() => {
        if (finalResolveRef.current) {
          finalResolveRef.current(transcriptRef.current);
          finalResolveRef.current = null;
        }
      }, 800);
    });
  }, []);

  const reset = useCallback(() => {
    transcriptRef.current = "";
    setTranscript("");
  }, []);

  return { isListening, transcript, supported, start, stop, reset };
}

/* ============================================================
   Speech Synthesis
   ============================================================ */
function stripMarkdown(text: string): string {
  return text
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\*([^*]+)\*/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/#+\s/g, "")
    .replace(/\n+/g, ". ");
}

function pickBestVoice(lang: Lang): SpeechSynthesisVoice | null {
  if (typeof window === "undefined") return null;
  if (!("speechSynthesis" in window)) return null;

  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;

  const prefix = lang === "ar" ? "ar" : lang === "zh" ? "zh" : "en";
  const matching = voices.filter((v) =>
    v.lang.toLowerCase().startsWith(prefix),
  );
  if (!matching.length) return null;

  return (
    matching.find((v) => /natural|neural|premium|enhanced/i.test(v.name)) ||
    matching.find((v) => /google/i.test(v.name)) ||
    matching.find((v) => /microsoft/i.test(v.name)) ||
    matching[0]
  );
}

function speak(text: string, lang: Lang, onEnd?: () => void): void {
  if (typeof window === "undefined") return;
  if (!("speechSynthesis" in window)) return;

  window.speechSynthesis.cancel();

  const cleanText = stripMarkdown(text);
  if (!cleanText.trim()) {
    onEnd?.();
    return;
  }

  const utterance = new SpeechSynthesisUtterance(cleanText);
  utterance.lang = lang === "ar" ? "ar-SA" : lang === "zh" ? "zh-CN" : "en-US";
  utterance.rate = 1.15;
  utterance.pitch = 1.02;
  utterance.volume = 1;

  const best = pickBestVoice(lang);
  if (best) utterance.voice = best;

  if (onEnd) {
    utterance.onend = onEnd;
    utterance.onerror = onEnd;
  }

  window.speechSynthesis.speak(utterance);
}

function stopSpeaking(): void {
  if (typeof window === "undefined") return;
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
}

/* ============================================================
   Helpers
   ============================================================ */
function normalizePhone(raw: string): string | null {
  const cleaned = raw.replace(/[^\d+]/g, "");
  if (!cleaned) return null;
  const digitsOnly = cleaned.replace(/\D/g, "");
  if (digitsOnly.length < 8) return null;

  if (cleaned.startsWith("+")) return cleaned;
  if (cleaned.startsWith("963")) return `+${cleaned}`;
  if (cleaned.startsWith("0")) return `+963${cleaned.slice(1)}`;
  return `+963${cleaned}`;
}

function isPhoneLike(text: string): string | null {
  const trimmed = text.trim();
  if (!/^[+\d][\d\s\-()]{7,}$/.test(trimmed)) return null;
  return normalizePhone(trimmed);
}

function openWhatsApp(phone: string, text?: string) {
  const cleanPhone = phone.replace(/\D/g, "");
  const url = text
    ? `https://wa.me/${cleanPhone}?text=${encodeURIComponent(text)}`
    : `https://wa.me/${cleanPhone}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

function renderTextWithPhones(text: string): React.ReactNode {
  const phoneRegex = /(\+?\d[\d\s\-()]{7,}\d)/g;
  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = phoneRegex.exec(text)) !== null) {
    const before = text.slice(lastIndex, match.index);
    const phoneRaw = match[0];
    const phone = isPhoneLike(phoneRaw);

    if (before) parts.push(before);

    if (phone) {
      parts.push(
        <button
          key={`phone-${match.index}`}
          onClick={() => openWhatsApp(phone)}
          className="inline-flex items-center gap-1 mx-0.5 px-2 py-0.5 rounded-md bg-[#25D366]/10 border border-[#25D366]/30 text-[#0F1B2D] font-semibold text-[13px] hover:bg-[#25D366]/20 hover:border-[#25D366]/50 transition-all duration-200 align-baseline"
          dir="ltr"
          title="WhatsApp"
          type="button"
        >
          <Phone className="w-3 h-3 text-[#25D366]" strokeWidth={2.4} />
          <span>{phoneRaw}</span>
        </button>,
      );
    } else {
      parts.push(phoneRaw);
    }

    lastIndex = match.index + phoneRaw.length;
  }

  const rest = text.slice(lastIndex);
  if (rest) parts.push(rest);

  return parts.length > 0 ? parts : text;
}

function processChildren(children: React.ReactNode): React.ReactNode {
  if (typeof children === "string") return renderTextWithPhones(children);
  if (Array.isArray(children)) {
    return children.map((child, i) =>
      typeof child === "string" ? (
        <span key={i}>{renderTextWithPhones(child)}</span>
      ) : (
        child
      ),
    );
  }
  return children;
}

/* ============================================================
   Markdown Components
   ============================================================ */
const markdownComponents: Components = {
  p: ({ children }) => (
    <p className="mb-2 last:mb-0 leading-relaxed">
      {processChildren(children)}
    </p>
  ),
  strong: ({ children }) => (
    <strong className="font-bold text-[#0F1B2D]">{children}</strong>
  ),
  em: ({ children }) => (
    <em className="italic text-[#0F1B2D]/90">{children}</em>
  ),
  code: ({ children }) => (
    <code className="px-1.5 py-0.5 rounded-md bg-[#0F1B2D]/[0.08] text-[#C2410C] font-mono text-[12px]">
      {children}
    </code>
  ),
  pre: ({ children }) => (
    <pre className="my-2 p-3 rounded-xl bg-[#0F1B2D] text-white font-mono text-[12px] overflow-x-auto">
      {children}
    </pre>
  ),
  ul: ({ children }) => <ul className="my-2 space-y-1">{children}</ul>,
  ol: ({ children }) => (
    <ol className="my-2 space-y-1 ps-5 list-decimal marker:text-[#FF6B1A] marker:font-bold">
      {children}
    </ol>
  ),
  li: ({ children }) => (
    <li className="relative ps-4 leading-relaxed before:content-[''] before:absolute before:start-0 before:top-[0.65em] before:w-1.5 before:h-1.5 before:rounded-full before:bg-[#FF6B1A]">
      {processChildren(children)}
    </li>
  ),
  h1: ({ children }) => (
    <h1 className="text-base font-bold text-[#0F1B2D] mt-2 mb-1.5">
      {children}
    </h1>
  ),
  h2: ({ children }) => (
    <h2 className="text-[15px] font-bold text-[#0F1B2D] mt-2 mb-1.5">
      {children}
    </h2>
  ),
  h3: ({ children }) => (
    <h3 className="text-sm font-bold text-[#0F1B2D] mt-2 mb-1">{children}</h3>
  ),
  a: ({ href, children }) => {
    const isWhatsApp = href?.includes("wa.me") || href?.includes("whatsapp");
    const isInternal = href?.startsWith("/");
    return (
      <a
        href={href}
        target={isInternal ? undefined : "_blank"}
        rel={isInternal ? undefined : "noopener noreferrer"}
        className="inline-flex items-center gap-1 text-[#FF6B1A] font-semibold underline underline-offset-2 decoration-[#FF6B1A]/40 hover:decoration-[#FF6B1A] transition-all"
      >
        {isWhatsApp && (
          <Phone className="w-3 h-3 text-[#25D366]" strokeWidth={2.4} />
        )}
        {children}
      </a>
    );
  },
  hr: () => <hr className="my-3 border-[#0F1B2D]/[0.08]" />,
  blockquote: ({ children }) => (
    <blockquote className="my-2 ps-3 border-s-2 border-[#FF6B1A]/40 text-[#5A6473] italic">
      {children}
    </blockquote>
  ),
};

/* ============================================================
   RobotFace
   ============================================================ */
function RobotFace({
  size = 42,
  wave = false,
  talking = false,
  excited = false,
}: {
  size?: number;
  wave?: boolean;
  talking?: boolean;
  excited?: boolean;
}) {
  const [blink, setBlink] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let t1: ReturnType<typeof setTimeout>;
    let t2: ReturnType<typeof setTimeout>;
    const loop = () => {
      const next = 2400 + Math.random() * 2600;
      t1 = setTimeout(() => {
        if (cancelled) return;
        setBlink(true);
        t2 = setTimeout(() => {
          if (cancelled) return;
          setBlink(false);
          loop();
        }, 130);
      }, next);
    };
    loop();
    return () => {
      cancelled = true;
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  return (
    <div
      className="relative"
      style={{ width: size, height: size, overflow: "visible" }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        style={{ overflow: "visible" }}
      >
        <defs>
          <linearGradient id="robotGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FF8C42" />
            <stop offset="100%" stopColor="#E5570A" />
          </linearGradient>
          <radialGradient id="robotGlow" cx="50%" cy="40%" r="55%">
            <stop offset="0%" stopColor="#FFB07C" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#FFB07C" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="24" cy="24" r="22" fill="url(#robotGlow)" />
        <circle cx="24" cy="24" r="18" fill="url(#robotGrad)" />
        <ellipse cx="24" cy="15" rx="12" ry="7" fill="white" opacity="0.18" />

        {blink ? (
          <>
            <line
              x1="17"
              y1="24"
              x2="21"
              y2="24"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <line
              x1="27"
              y1="24"
              x2="31"
              y2="24"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </>
        ) : (
          <>
            <circle cx="19" cy="24" r="2.4" fill="white" />
            <circle cx="29" cy="24" r="2.4" fill="white" />
            <circle cx="19.8" cy="23.2" r="0.8" fill="white" opacity="0.95" />
            <circle cx="29.8" cy="23.2" r="0.8" fill="white" opacity="0.95" />
          </>
        )}

        {talking ? (
          <motion.ellipse
            cx="24"
            cy="32"
            rx="3.5"
            ry="2.8"
            fill="white"
            opacity="0.95"
            animate={{ ry: [2.2, 3.4, 2.2] }}
            transition={{ duration: 0.35, repeat: Infinity }}
          />
        ) : excited ? (
          <motion.ellipse
            cx="24"
            cy="32"
            rx="4.5"
            ry="3.5"
            fill="white"
            opacity="0.95"
            animate={{ ry: [3, 4.5, 3] }}
            transition={{ duration: 0.6, repeat: Infinity }}
          />
        ) : (
          <path
            d="M 20 32 Q 24 35 28 32"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
          />
        )}
      </svg>

      <AnimatePresence>
        {wave && (
          <motion.div
            className="absolute pointer-events-none"
            style={{
              bottom: -6,
              insetInlineEnd: -14,
              transformOrigin: "bottom left",
            }}
            initial={{ opacity: 0, scale: 0.4, rotate: 0 }}
            animate={{
              opacity: 1,
              scale: 1,
              rotate: [0, 20, -10, 20, -10, 20, 0],
            }}
            exit={{ opacity: 0, scale: 0.4 }}
            transition={{
              opacity: { duration: 0.25 },
              scale: { duration: 0.25 },
              rotate: { duration: 1.1, repeat: 0 },
            }}
          >
            <svg
              width={size * 0.55}
              height={size * 0.55}
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M 4 14 L 4 12 C 4 10 5 9 6 9 L 6 6.5 C 6 5.7 6.7 5 7.5 5 C 8.3 5 9 5.7 9 6.5 L 9 10 L 10 10 L 10 5.5 C 10 4.7 10.7 4 11.5 4 C 12.3 4 13 4.7 13 5.5 L 13 10 L 14 10 L 14 6.5 C 14 5.7 14.7 5 15.5 5 C 16.3 5 17 5.7 17 6.5 L 17 14 C 17 17.3 14.3 20 11 20 C 7.5 20 4 17 4 14 Z"
                fill="#FFFFFF"
                stroke="#FF6B1A"
                strokeWidth="0.6"
              />
            </svg>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ============================================================
   FloatingWidget
   ============================================================ */
const WANDER_POSITIONS = [
  { x: 0, y: 0 },
  { x: -6, y: -8 },
  { x: 0, y: -14 },
  { x: -8, y: -4 },
  { x: -4, y: -10 },
];

const clampX = (v: number) => Math.max(-10, Math.min(10, v));
const clampY = (v: number) => Math.max(-20, Math.min(0, v));

function FloatingWidget({
  visible,
  onOpen,
  phrases,
}: {
  visible: boolean;
  onOpen: () => void;
  phrases: readonly string[];
  lang?: Lang;
}) {
  const [hasEntered, setHasEntered] = useState(false);
  const [isHiddenByScroll, setIsHiddenByScroll] = useState(false);
  const [isHiddenByCycle, setIsHiddenByCycle] = useState(false);

  const [wave, setWave] = useState(false);
  const [talking, setTalking] = useState(false);
  const [excited, setExcited] = useState(false);
  const [wiggle, setWiggle] = useState(false);

  const [posIndex, setPosIndex] = useState(0);

  const [currentPhrase, setCurrentPhrase] = useState("");
  const [showPhrase, setShowPhrase] = useState(false);

  const scrollIdleTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastScrollY = useRef(0);
  const isScrollingRef = useRef(false);

  const waveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const wiggleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const excitedTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const wanderTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const phraseTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const cycleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!visible) return;
    const t = setTimeout(() => setHasEntered(true), 2400);
    return () => clearTimeout(t);
  }, [visible]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    lastScrollY.current = window.scrollY;

    const onScroll = () => {
      const currentY = window.scrollY;
      const delta = Math.abs(currentY - lastScrollY.current);
      lastScrollY.current = currentY;

      if (delta < 4) return;

      if (!isScrollingRef.current) {
        isScrollingRef.current = true;
        setIsHiddenByScroll(true);
      }

      if (scrollIdleTimer.current) clearTimeout(scrollIdleTimer.current);
      scrollIdleTimer.current = setTimeout(() => {
        isScrollingRef.current = false;
        setIsHiddenByScroll(false);
      }, SCROLL_IDLE_DELAY);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (scrollIdleTimer.current) clearTimeout(scrollIdleTimer.current);
    };
  }, []);

  useEffect(() => {
    if (!visible || !hasEntered) return;
    let cancelled = false;
    const cycle = () => {
      cycleTimerRef.current = setTimeout(
        () => {
          if (cancelled) return;
          setIsHiddenByCycle(true);
          cycleTimerRef.current = setTimeout(() => {
            if (cancelled) return;
            setIsHiddenByCycle(false);
            cycle();
          }, HIDE_DURATION_MS);
        },
        90000 + Math.random() * 30000,
      );
    };
    cycle();
    return () => {
      cancelled = true;
      if (cycleTimerRef.current) clearTimeout(cycleTimerRef.current);
    };
  }, [visible, hasEntered]);

  useEffect(() => {
    if (!visible || !hasEntered) return;
    let cancelled = false;
    const loop = () => {
      waveTimerRef.current = setTimeout(
        () => {
          if (cancelled) return;
          setWave(true);
          waveTimerRef.current = setTimeout(() => {
            if (cancelled) return;
            setWave(false);
            loop();
          }, 1300);
        },
        7000 + Math.random() * 5000,
      );
    };
    loop();
    return () => {
      cancelled = true;
      if (waveTimerRef.current) clearTimeout(waveTimerRef.current);
    };
  }, [visible, hasEntered]);

  useEffect(() => {
    if (!visible || !hasEntered) return;
    let cancelled = false;
    const loop = () => {
      wiggleTimerRef.current = setTimeout(
        () => {
          if (cancelled) return;
          setWiggle(true);
          wiggleTimerRef.current = setTimeout(() => {
            if (cancelled) return;
            setWiggle(false);
            loop();
          }, 600);
        },
        10000 + Math.random() * 8000,
      );
    };
    loop();
    return () => {
      cancelled = true;
      if (wiggleTimerRef.current) clearTimeout(wiggleTimerRef.current);
    };
  }, [visible, hasEntered]);

  useEffect(() => {
    if (!visible || !hasEntered) return;
    let cancelled = false;
    const loop = () => {
      excitedTimerRef.current = setTimeout(
        () => {
          if (cancelled) return;
          setExcited(true);
          excitedTimerRef.current = setTimeout(() => {
            if (cancelled) return;
            setExcited(false);
            loop();
          }, 2000);
        },
        14000 + Math.random() * 10000,
      );
    };
    loop();
    return () => {
      cancelled = true;
      if (excitedTimerRef.current) clearTimeout(excitedTimerRef.current);
    };
  }, [visible, hasEntered]);

  useEffect(() => {
    if (!visible || !hasEntered) return;
    let cancelled = false;
    const loop = () => {
      wanderTimerRef.current = setTimeout(
        () => {
          if (cancelled) return;
          setPosIndex((i) => (i + 1) % WANDER_POSITIONS.length);
          loop();
        },
        WANDER_INTERVAL_MS + Math.random() * 6000,
      );
    };
    loop();
    return () => {
      cancelled = true;
      if (wanderTimerRef.current) clearTimeout(wanderTimerRef.current);
    };
  }, [visible, hasEntered]);

  useEffect(() => {
    if (!visible || !hasEntered) return;
    let cancelled = false;
    const loop = () => {
      phraseTimerRef.current = setTimeout(
        () => {
          if (cancelled) return;
          const phrase = phrases[Math.floor(Math.random() * phrases.length)];
          setCurrentPhrase(phrase);
          setShowPhrase(true);
          setTalking(true);
          phraseTimerRef.current = setTimeout(() => {
            if (cancelled) return;
            setShowPhrase(false);
            setTalking(false);
            loop();
          }, 4000);
        },
        14000 + Math.random() * 10000,
      );
    };
    loop();
    return () => {
      cancelled = true;
      if (phraseTimerRef.current) clearTimeout(phraseTimerRef.current);
    };
  }, [visible, hasEntered, phrases]);

  const currentPos = WANDER_POSITIONS[posIndex];
  const safeX = clampX(currentPos.x);
  const safeY = clampY(currentPos.y);

  const isHidden = isHiddenByScroll || isHiddenByCycle;
  const isEntering = !hasEntered;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{
            y: "-90vh",
            x: "20vw",
            opacity: 0,
            scale: 0.7,
            rotate: -12,
          }}
          animate={{
            y: isEntering
              ? ["-90vh", "-24vh", "-4vh", "0vh"]
              : isHidden
                ? "20vh"
                : `${safeY}vh`,
            x: isEntering
              ? ["20vw", "-4vw", "0vw"]
              : isHidden
                ? "0vw"
                : `${safeX}vw`,
            opacity: isEntering ? 1 : isHidden ? 0 : 1,
            scale: isEntering ? [0.7, 1.02, 1] : isHidden ? 0.5 : 1,
            rotate: isEntering ? [-12, 3, 0] : isHidden ? 12 : 0,
          }}
          exit={{
            y: "20vh",
            x: "0vw",
            opacity: 0,
            scale: 0.5,
            rotate: 12,
            transition: {
              duration: 0.7,
              ease: [0.32, 0.72, 0, 1],
            },
          }}
          transition={
            isEntering
              ? {
                  duration: 1.8,
                  times: [0, 0.4, 0.72, 1],
                  ease: [0.34, 1.15, 0.64, 1],
                }
              : isHidden
                ? {
                    duration: 0.65,
                    ease: [0.32, 0.72, 0, 1],
                  }
                : {
                    y: { duration: 1.1, ease: [0.22, 1, 0.36, 1] },
                    x: { duration: 1.4, ease: [0.22, 1, 0.36, 1] },
                    scale: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
                    rotate: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
                  }
          }
          className="fixed bottom-6 end-5 sm:bottom-8 sm:end-8 z-[80] flex items-center gap-3"
          style={{
            pointerEvents: isHidden ? "none" : "auto",
            willChange: "transform, opacity",
          }}
        >
          <AnimatePresence>
            {showPhrase && currentPhrase && !isHidden && (
              <motion.div
                initial={{ opacity: 0, x: 30, scale: 0.7, rotate: 6 }}
                animate={{ opacity: 1, x: 0, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, x: 20, scale: 0.8, rotate: -3 }}
                transition={{
                  type: "spring",
                  stiffness: 400,
                  damping: 24,
                }}
                className="hidden sm:block px-4 py-2.5 rounded-2xl text-xs font-semibold text-[#0F1B2D] whitespace-nowrap max-w-[240px]"
                style={{
                  background: "rgba(255,255,255,0.98)",
                  backdropFilter: "blur(16px)",
                  border: "1px solid rgba(15,27,45,0.08)",
                  boxShadow: "0 12px 32px -12px rgba(15,27,45,0.22)",
                }}
              >
                <span className="relative">
                  {currentPhrase}
                  <span
                    className="absolute top-1/2 -end-3 -translate-y-1/2 w-0 h-0"
                    style={{
                      borderTop: "6px solid transparent",
                      borderBottom: "6px solid transparent",
                      borderInlineStart: "8px solid rgba(255,255,255,0.98)",
                    }}
                  />
                </span>
              </motion.div>
            )}
          </AnimatePresence>

          <motion.button
            onClick={onOpen}
            className="relative flex items-center justify-center rounded-full"
            style={{
              background: "linear-gradient(135deg, #FF6B1A 0%, #E5570A 100%)",
              boxShadow:
                "0 15px 40px -10px rgba(255,107,26,0.6), 0 0 0 4px rgba(255,255,255,0.95)",
              overflow: "visible",
              width: 72,
              height: 72,
            }}
            animate={
              wiggle
                ? {
                    rotate: [0, -10, 10, -8, 8, -5, 5, 0],
                    scale: [1, 1.06, 1.06, 1.05, 1.05, 1.03, 1.03, 1],
                  }
                : wave
                  ? {
                      rotate: [0, -4, 4, -4, 4, 0],
                      scale: [1, 1.04, 1.04, 1.04, 1.04, 1],
                    }
                  : excited
                    ? {
                        y: [0, -5, 0, -3, 0],
                        scale: [1, 1.03, 1, 1.02, 1],
                      }
                    : { y: [0, -3, 0], rotate: 0, scale: 1 }
            }
            transition={
              wiggle
                ? { duration: 0.9, ease: "easeInOut" }
                : wave
                  ? { duration: 0.8, ease: "easeInOut" }
                  : excited
                    ? { duration: 1.4, repeat: 0, ease: "easeInOut" }
                    : {
                        y: {
                          duration: 2.8,
                          repeat: Infinity,
                          ease: "easeInOut",
                        },
                      }
            }
            whileHover={{
              scale: 1.1,
              rotate: 3,
              transition: { duration: 0.2 },
            }}
            whileTap={{ scale: 0.92, rotate: -3 }}
            aria-label="Chat"
            type="button"
          >
            <motion.span
              className="absolute inset-0 rounded-full pointer-events-none"
              style={{ background: "rgba(255,107,26,0.45)" }}
              animate={{
                scale: [1, 1.6, 1],
                opacity: [0.6, 0, 0.6],
              }}
              transition={{
                duration: 2.8,
                repeat: Infinity,
                ease: "easeOut",
              }}
            />

            {excited && (
              <motion.span
                className="absolute inset-0 rounded-full pointer-events-none"
                style={{ background: "rgba(255,200,100,0.5)" }}
                initial={{ scale: 1, opacity: 0.7 }}
                animate={{ scale: 2, opacity: 0 }}
                transition={{ duration: 1, repeat: Infinity }}
              />
            )}

            <div className="relative" style={{ overflow: "visible" }}>
              <RobotFace
                size={46}
                wave={wave}
                talking={talking}
                excited={excited}
              />
            </div>

            <motion.span
              className="absolute top-2.5 end-2.5 w-3.5 h-3.5 rounded-full bg-[#22C55E] border-2 border-white"
              animate={{
                scale: excited ? [1, 1.4, 1] : [1, 1.15, 1],
                boxShadow: excited
                  ? [
                      "0 0 0 0 rgba(34,197,94,0.7)",
                      "0 0 0 8px rgba(34,197,94,0)",
                      "0 0 0 0 rgba(34,197,94,0)",
                    ]
                  : "0 0 0 0 rgba(34,197,94,0)",
              }}
              transition={{
                duration: excited ? 1.2 : 2,
                repeat: Infinity,
              }}
            />
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ============================================================
   TypingBubble
   ============================================================ */
function TypingBubble({
  text,
  onComplete,
}: {
  text: string;
  onComplete?: () => void;
}) {
  const [displayed, setDisplayed] = useState("");
  const indexRef = useRef(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const completedRef = useRef(false);
  const onCompleteRef = useRef(onComplete);

  onCompleteRef.current = onComplete;

  useEffect(() => {
    indexRef.current = 0;
    completedRef.current = false;
    setDisplayed("");

    const tick = () => {
      const i = indexRef.current;
      if (i >= text.length) {
        if (!completedRef.current) {
          completedRef.current = true;
          onCompleteRef.current?.();
        }
        return;
      }
      const char = text[i];
      indexRef.current = i + 1;
      setDisplayed(text.slice(0, i + 1));

      let delay = 18;
      if (char === "." || char === "؟" || char === "!" || char === "?")
        delay = 200;
      else if (char === "،" || char === ",") delay = 100;
      else if (char === "\n") delay = 250;
      else if (char === " ") delay = 30;
      else if (/[0-9]/.test(char)) delay = 45;

      timerRef.current = setTimeout(tick, delay);
    };

    timerRef.current = setTimeout(tick, 100);
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [text]);

  return (
    <span className="whitespace-pre-wrap break-words [overflow-wrap:anywhere]">
      {displayed}
      <motion.span
        className="inline-block w-[2px] h-[1em] bg-[#FF6B1A] align-middle ms-0.5"
        animate={{ opacity: [1, 0, 1] }}
        transition={{ duration: 0.9, repeat: Infinity }}
      />
    </span>
  );
}

/* ============================================================
   ThinkingIndicator
   ============================================================ */
function ThinkingIndicator({ label }: { label: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 8 }}
      className="flex items-center gap-2.5"
    >
      <div className="shrink-0">
        <RobotFace size={32} talking />
      </div>

      <div
        className="relative flex items-center gap-3 px-4 py-2.5 rounded-2xl overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, rgba(255,107,26,0.08) 0%, rgba(255,107,26,0.02) 100%)",
          border: "1px solid rgba(255,107,26,0.15)",
        }}
      >
        <motion.div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(90deg, transparent 0%, rgba(255,107,26,0.15) 50%, transparent 100%)",
          }}
          animate={{ x: ["-100%", "200%"] }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        />

        <span
          className="relative text-xs font-medium text-[#0F1B2D]"
          dir="auto"
        >
          {label}
        </span>

        <div className="relative flex items-center gap-1">
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              className="block w-1.5 h-1.5 rounded-full bg-[#FF6B1A]"
              animate={{ scale: [1, 1.5, 1], opacity: [0.4, 1, 0.4] }}
              transition={{
                duration: 1.2,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.15,
              }}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
}

/* ============================================================
   ChatBubble
   ============================================================ */
function ChatBubble({
  message,
  onTypingComplete,
  meLabel,
  t,
  isSpeaking,
  onToggleSpeak,
}: {
  message: ChatMessage;
  onTypingComplete: (id: string) => void;
  meLabel: string;
  t: (typeof COPY)[Lang];
  isSpeaking: boolean;
  onToggleSpeak: (id: string, content: string) => void;
}) {
  const isUser = message.role === "user";
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className={`flex items-end gap-2.5 ${isUser ? "flex-row-reverse" : ""}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {!isUser && (
        <div className="shrink-0 mb-0.5">
          <RobotFace size={28} talking={!!message.isTyping} wave={false} />
        </div>
      )}

      {isUser && (
        <span
          className="shrink-0 flex items-center justify-center w-7 h-7 rounded-full mb-0.5"
          style={{ background: "rgba(15,27,45,0.08)" }}
        >
          <span className="text-[10px] font-bold text-[#0F1B2D]">
            {meLabel}
          </span>
        </span>
      )}

      <div className="flex flex-col gap-1 max-w-[82%] min-w-0">
        <div
          className={`px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed break-words [overflow-wrap:anywhere] ${
            isUser ? "text-white rounded-tr-md" : "text-[#0F1B2D] rounded-tl-md"
          }`}
          style={{
            background: isUser
              ? "linear-gradient(135deg, #FF6B1A 0%, #E5570A 100%)"
              : "rgba(15,27,45,0.05)",
            border: isUser ? "none" : "1px solid rgba(15,27,45,0.06)",
            boxShadow: isUser ? "0 6px 16px -8px rgba(255,107,26,0.5)" : "none",
          }}
        >
          {message.isTyping ? (
            <TypingBubble
              text={message.content}
              onComplete={() => onTypingComplete(message.id)}
            />
          ) : isUser ? (
            <span className="whitespace-pre-wrap break-words">
              {renderTextWithPhones(message.content)}
            </span>
          ) : (
            <div className="md-content" dir="auto">
              <ReactMarkdown components={markdownComponents}>
                {message.content}
              </ReactMarkdown>
            </div>
          )}
        </div>

        {!isUser && !message.isTyping && message.content.length > 5 && (
          <AnimatePresence>
            {(hovered || isSpeaking) && (
              <motion.button
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                onClick={() => onToggleSpeak(message.id, message.content)}
                className="self-start inline-flex items-center gap-1 px-2 py-1 rounded-md text-[10px] font-semibold transition-all"
                style={{
                  background: isSpeaking
                    ? "rgba(255,107,26,0.12)"
                    : "rgba(15,27,45,0.04)",
                  color: isSpeaking ? "#FF6B1A" : "#5A6473",
                }}
                whileTap={{ scale: 0.95 }}
                title={isSpeaking ? t.stopSpeaking : t.speakMessage}
                type="button"
              >
                {isSpeaking ? (
                  <>
                    <VolumeX className="w-3 h-3" />
                    <span>{t.stopSpeaking}</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="w-3 h-3" />
                    <span>{t.speakMessage}</span>
                  </>
                )}
              </motion.button>
            )}
          </AnimatePresence>
        )}
      </div>
    </motion.div>
  );
}

/* ============================================================
   SuggestionChips
   ============================================================ */
function SuggestionChips({
  suggestions,
  title,
  onSelect,
}: {
  suggestions: readonly string[];
  title: string;
  onSelect: (s: string) => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="mt-1 space-y-2"
    >
      <div className="flex items-center gap-2 px-1">
        <Sparkles className="w-3 h-3 text-[#FF6B1A]" strokeWidth={2.4} />
        <span className="text-[10px] font-bold tracking-[0.14em] uppercase text-[#5A6473]">
          {title}
        </span>
        <span className="h-px flex-1 bg-[#0F1B2D]/[0.06]" />
      </div>

      <div className="flex flex-wrap gap-1.5">
        {suggestions.map((s, i) => (
          <motion.button
            key={i}
            onClick={() => onSelect(s)}
            initial={{ opacity: 0, y: 6, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
              duration: 0.3,
              delay: i * 0.06,
              ease: [0.16, 1, 0.3, 1],
            }}
            whileHover={{ y: -2, scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            className="group inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-colors"
            style={{
              background: "rgba(255,255,255,0.95)",
              border: "1px solid rgba(255,107,26,0.22)",
              color: "#0F1B2D",
              boxShadow: "0 4px 12px -6px rgba(255,107,26,0.18)",
            }}
            type="button"
          >
            <span
              className="w-1 h-1 rounded-full bg-[#FF6B1A] group-hover:scale-150 transition-transform"
              aria-hidden
            />
            {s}
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
}

/* ============================================================
   ClearConfirmModal
   ============================================================ */
function ClearConfirmModal({
  open,
  onCancel,
  onConfirm,
  t,
  dir,
  radius,
}: {
  open: boolean;
  onCancel: () => void;
  onConfirm: () => void;
  t: (typeof COPY)[Lang];
  dir: "rtl" | "ltr";
  radius: string;
}) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="absolute inset-0 z-[60] flex items-center justify-center p-4"
          style={{
            background: "rgba(15,27,45,0.45)",
            backdropFilter: "blur(6px)",
            WebkitBackdropFilter: "blur(6px)",
            borderRadius: radius,
          }}
          onClick={onCancel}
          dir={dir}
        >
          <motion.div
            initial={{ scale: 0.9, y: 14, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.9, y: 14, opacity: 0 }}
            transition={{ type: "spring", stiffness: 420, damping: 26 }}
            className="w-full max-w-[320px] rounded-2xl bg-white p-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-col items-center text-center gap-3">
              <div
                className="flex items-center justify-center w-12 h-12 rounded-full"
                style={{ background: "rgba(239,68,68,0.1)" }}
              >
                <AlertTriangle
                  className="w-5 h-5 text-[#EF4444]"
                  strokeWidth={2.2}
                />
              </div>
              <h3 className="text-base font-bold text-[#0F1B2D]">
                {t.clearConfirmTitle}
              </h3>
              <p className="text-xs text-[#5A6473] leading-relaxed">
                {t.clearConfirmMessage}
              </p>
              <div className="flex gap-2 w-full mt-2">
                <button
                  onClick={onCancel}
                  className="flex-1 py-2.5 rounded-xl text-sm font-semibold text-[#0F1B2D] bg-[#0F1B2D]/5 hover:bg-[#0F1B2D]/10 transition-colors"
                  type="button"
                >
                  {t.clearConfirmNo}
                </button>
                <button
                  onClick={onConfirm}
                  className="flex-1 py-2.5 rounded-xl text-sm font-semibold text-white transition-colors"
                  style={{
                    background:
                      "linear-gradient(135deg, #EF4444 0%, #DC2626 100%)",
                    boxShadow: "0 6px 16px -6px rgba(239,68,68,0.5)",
                  }}
                  type="button"
                >
                  {t.clearConfirmYes}
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ============================================================
   ChatWidget
   ============================================================ */
export default function ChatWidget() {
  const lang = useQaddourLang();
  const t = COPY[lang];
  const isMobile = useIsMobile();

  const [visible, setVisible] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const [showScrollButtons, setShowScrollButtons] = useState(false);
  const [isAtBottom, setIsAtBottom] = useState(true);
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [inputFocused, setInputFocused] = useState(false);
  const [recordingDuration, setRecordingDuration] = useState(0);
  const [voiceError, setVoiceError] = useState<string | null>(null);
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  const scrollRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const scrollRAF = useRef<number | null>(null);
  const voiceErrorTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const {
    isListening,
    transcript,
    supported: speechSupported,
    start: startListening,
    stop: stopListening,
    reset: resetTranscript,
  } = useSpeechRecognition(lang);

  /* 0. فتح المحادثة عبر الحدث الخارجي */
  useEffect(() => {
    const onOpenChat = () => setIsOpen(true);
    window.addEventListener(OPEN_CHAT_EVENT, onOpenChat);
    return () => {
      window.removeEventListener(OPEN_CHAT_EVENT, onOpenChat);
    };
  }, []);

  /* 1. ظهور متأخر */
  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), WIDGET_APPEAR_DELAY);
    return () => clearTimeout(timer);
  }, []);

  /* 2. Auto-fullscreen */
  useEffect(() => {
    if (isMobile && isOpen) setIsFullscreen(true);
    if (isMobile && !isOpen) setIsFullscreen(false);
  }, [isMobile, isOpen]);

  /* 3. Body scroll lock */
  useEffect(() => {
    if (!isOpen) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = original;
    };
  }, [isOpen]);

  /* 4. History */
  useEffect(() => {
    if (!isOpen) return;
    try {
      window.history.pushState({ chatOpen: true }, "");
    } catch {}

    const onPop = () => {
      setIsOpen(false);
      setIsFullscreen(false);
      setShowClearConfirm(false);
      stopSpeaking();
      setSpeakingId(null);
    };

    window.addEventListener("popstate", onPop);
    return () => {
      window.removeEventListener("popstate", onPop);
    };
  }, [isOpen]);

  /* 5. Load */
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_CHAT);
      if (saved) {
        const parsed = JSON.parse(saved) as ChatMessage[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          setMessages(parsed);
          setHydrated(true);
          return;
        }
      }
    } catch {}
    setMessages([
      {
        id: "welcome",
        role: "assistant",
        content: t.welcome,
        timestamp: Date.now(),
      },
    ]);
    setHydrated(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* 6. Save */
  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(
        STORAGE_KEY_CHAT,
        JSON.stringify(messages, (key, value) =>
          key === "isTyping" ? undefined : value,
        ),
      );
    } catch {}
  }, [messages, hydrated]);

  /* 7. Auto-scroll */
  useEffect(() => {
    if (!scrollRef.current) return;
    if (isAtBottom) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading, isAtBottom]);

  /* 8. Focus */
  useEffect(() => {
    if (isOpen && textareaRef.current) {
      setTimeout(() => {
        textareaRef.current?.focus();
        scrollToBottom();
      }, 350);
    }
  }, [isOpen]);

  /* 9. Esc */
  useEffect(() => {
    if (!isFullscreen && !showClearConfirm) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (showClearConfirm) setShowClearConfirm(false);
        else setIsFullscreen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isFullscreen, showClearConfirm]);

  /* 10. Mobile viewport */
  useEffect(() => {
    if (!isMobile || !isOpen) return;
    if (typeof window === "undefined" || !window.visualViewport) return;

    const onResize = () => setTimeout(scrollToBottom, 100);
    window.visualViewport.addEventListener("resize", onResize);
    return () => window.visualViewport?.removeEventListener("resize", onResize);
  }, [isMobile, isOpen]);

  /* 11. transcript → input */
  useEffect(() => {
    if (isListening) setInput(transcript);
  }, [transcript, isListening]);

  /* 12. Auto textarea */
  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = Math.min(el.scrollHeight, 120) + "px";
  }, [input]);

  /* 13. Recording timer */
  useEffect(() => {
    if (!isListening) {
      setRecordingDuration(0);
      return;
    }
    const start = Date.now();
    const id = setInterval(() => setRecordingDuration(Date.now() - start), 100);
    return () => clearInterval(id);
  }, [isListening]);

  /* 14. Cleanup */
  useEffect(() => {
    return () => {
      if (voiceErrorTimer.current) clearTimeout(voiceErrorTimer.current);
    };
  }, []);

  /* Handlers */
  const scrollToBottom = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  };

  const scrollToTop = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleScroll = () => {
    if (scrollRAF.current != null) return;
    scrollRAF.current = requestAnimationFrame(() => {
      scrollRAF.current = null;
      if (!scrollRef.current) return;
      const { scrollTop, scrollHeight, clientHeight } = scrollRef.current;
      const atBottom = scrollHeight - scrollTop - clientHeight < 60;
      const hasScroll = scrollHeight > clientHeight + 100;
      setIsAtBottom(atBottom);
      setShowScrollButtons(hasScroll);
    });
  };

  const handleOpen = () => {
    setIsOpen(true);
  };

  const handleClose = () => {
    stopSpeaking();
    setSpeakingId(null);
    if (isListening) stopListening().catch(() => {});
    setShowClearConfirm(false);
    setIsOpen(false);
    setIsFullscreen(false);
  };

  const handleTextareaInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInput(e.target.value);
  };

  const handleToggleSpeak = useCallback(
    (id: string, content: string) => {
      if (speakingId === id) {
        stopSpeaking();
        setSpeakingId(null);
        return;
      }
      stopSpeaking();
      setSpeakingId(id);
      speak(content, lang, () => {
        setSpeakingId((curr) => (curr === id ? null : curr));
      });
    },
    [speakingId, lang],
  );

  const showVoiceError = (msg: string) => {
    setVoiceError(msg);
    if (voiceErrorTimer.current) clearTimeout(voiceErrorTimer.current);
    voiceErrorTimer.current = setTimeout(() => setVoiceError(null), 2500);
  };

  const handleSend = async (textOverride?: string) => {
    const text = (textOverride ?? input).trim();
    if (!text || isLoading) return;

    if (isListening) {
      try {
        await stopListening();
      } catch {}
    }
    stopSpeaking();
    setSpeakingId(null);

    const userMessage: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      content: text,
      timestamp: Date.now(),
    };

    const updated = [...messages, userMessage];
    setMessages(updated);

    setInput("");
    resetTranscript();
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.focus();
    }

    setIsLoading(true);

    try {
      const sliced = updated.slice(-MAX_SEND_HISTORY).map((m) => ({
        role: m.role,
        content: m.content,
      }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: sliced }),
      });

      const data = await res.json();
      if (!res.ok || !data?.reply) throw new Error(data?.error);

      const assistantId = `a-${Date.now()}`;
      setMessages((prev) => [
        ...prev,
        {
          id: assistantId,
          role: "assistant",
          content: data.reply,
          timestamp: Date.now(),
          isTyping: true,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `e-${Date.now()}`,
          role: "assistant",
          content: t.error,
          timestamp: Date.now(),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleTypingComplete = useCallback((id: string) => {
    setMessages((prev) =>
      prev.map((m) => (m.id === id ? { ...m, isTyping: false } : m)),
    );
  }, []);

  const handleClearRequest = () => {
    setShowClearConfirm(true);
  };

  const handleClearConfirm = () => {
    stopSpeaking();
    setSpeakingId(null);
    setMessages([
      {
        id: `welcome-${Date.now()}`,
        role: "assistant",
        content: t.welcome,
        timestamp: Date.now(),
      },
    ]);
    setShowClearConfirm(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleMicClick = () => {
    if (isLoading || isListening) return;
    resetTranscript();
    setInput("");
    setVoiceError(null);
    startListening();
  };

  const handleVoiceSend = async () => {
    const finalText = (await stopListening()).trim();
    resetTranscript();

    if (!finalText) {
      setInput("");
      showVoiceError(t.noSpeechDetected);
      return;
    }

    setInput("");
    await handleSend(finalText);
  };

  const handleVoiceCancel = async () => {
    await stopListening();
    resetTranscript();
    setInput("");
  };

  const userHasNeverSent = useMemo(
    () => !messages.some((m) => m.role === "user"),
    [messages],
  );
  const showSuggestions =
    userHasNeverSent && !isLoading && !isListening && messages.length <= 2;

  const wrapperClasses = isFullscreen
    ? "fixed inset-0 z-[90]"
    : isMobile
      ? "fixed bottom-3 inset-x-3 z-[90] h-[min(76dvh,560px)] max-w-[calc(100vw-1.5rem)]"
      : "fixed bottom-24 end-5 sm:bottom-28 sm:end-6 z-[80] w-[min(440px,calc(100vw-1.5rem))] max-w-[calc(100vw-1.5rem)]";

  const wrapperStyle = isFullscreen
    ? { height: "100dvh" }
    : isMobile
      ? { height: "min(76dvh, 560px)", maxHeight: "calc(100dvh - 1.5rem)" }
      : {
          height: "min(680px, calc(100dvh - 8rem))",
          maxHeight: "calc(100dvh - 1.5rem)",
        };

  const containerRadius = isFullscreen ? "0" : "20px";

  const inputDisabled = isLoading || isListening;
  const dir = lang === "ar" ? "rtl" : "ltr";

  const formatDuration = (ms: number) => {
    const total = Math.floor(ms / 1000);
    const m = Math.floor(total / 60);
    const s = total % 60;
    return `${m}:${s.toString().padStart(2, "0")}`;
  };

  return (
    <>
      {!isOpen && (
        <FloatingWidget
          visible={visible}
          onOpen={handleOpen}
          phrases={t.robotPhrases}
          lang={lang}
        />
      )}

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -34, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -24, scale: 0.94 }}
            transition={{
              type: "spring",
              stiffness: 380,
              damping: 24,
              mass: 0.7,
            }}
            className={wrapperClasses}
            style={{
              transformOrigin: "bottom right",
              ...wrapperStyle,
            }}
            dir={dir}
          >
            <div
              className="relative flex flex-col overflow-hidden w-full h-full"
              style={{
                borderRadius: containerRadius,
                background: "rgba(255,255,255,0.98)",
                backdropFilter: "blur(24px) saturate(1.5)",
                WebkitBackdropFilter: "blur(24px) saturate(1.5)",
                border: isFullscreen ? "none" : "1px solid rgba(15,27,45,0.08)",
                boxShadow: isFullscreen
                  ? "none"
                  : "0 30px 60px -20px rgba(15,27,45,0.3), inset 0 1px 0 rgba(255,255,255,0.6)",
              }}
            >
              {/* Header */}
              <div
                className="flex items-center justify-between px-3 sm:px-4 py-2.5 sm:py-3 border-b shrink-0"
                style={{
                  borderColor: "rgba(15,27,45,0.06)",
                  background:
                    "linear-gradient(135deg, rgba(255,107,26,0.08) 0%, rgba(255,107,26,0.02) 100%)",
                }}
              >
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <RobotFace
                      size={isMobile ? 34 : 40}
                      talking={isLoading}
                      wave={!isLoading && userHasNeverSent}
                    />
                    <span className="absolute -bottom-0.5 -end-0.5 w-3 h-3 rounded-full bg-[#22C55E] border-2 border-white" />
                  </div>

                  <div className="flex flex-col">
                    <span className="text-sm font-bold text-[#0F1B2D] leading-tight">
                      {t.title}
                    </span>
                    <span className="text-[11px] text-[#22C55E] leading-tight font-medium flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E]" />
                      {t.subtitle}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-1">
                  <motion.button
                    onClick={() => setIsFullscreen((v) => !v)}
                    className="hidden sm:flex w-10 h-10 rounded-full items-center justify-center text-[#5A6473] hover:text-[#0F1B2D] hover:bg-[#0F1B2D]/5 transition-colors"
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.92 }}
                    aria-label={isFullscreen ? t.exitFullscreen : t.fullscreen}
                    title={isFullscreen ? t.exitFullscreen : t.fullscreen}
                    type="button"
                  >
                    {isFullscreen ? (
                      <Minimize2 className="w-4 h-4" strokeWidth={2} />
                    ) : (
                      <Maximize2 className="w-4 h-4" strokeWidth={2} />
                    )}
                  </motion.button>

                  <motion.button
                    onClick={handleClearRequest}
                    className="w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-[#5A6473] hover:text-[#EF4444] hover:bg-[#EF4444]/8 transition-colors"
                    whileHover={{ scale: 1.12, rotate: -8 }}
                    whileTap={{ scale: 0.88, rotate: 8 }}
                    aria-label={t.clear}
                    title={t.clear}
                    type="button"
                  >
                    <Trash2 className="w-4 h-4" strokeWidth={2} />
                  </motion.button>

                  <motion.button
                    onClick={handleClose}
                    className="w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-[#5A6473] hover:text-[#0F1B2D] hover:bg-[#0F1B2D]/5 transition-colors"
                    whileHover={{ scale: 1.08, rotate: 90 }}
                    whileTap={{ scale: 0.92 }}
                    aria-label="Close"
                    type="button"
                  >
                    <X className="w-4 h-4" strokeWidth={2.2} />
                  </motion.button>
                </div>
              </div>

              {/* Messages */}
              <div className="relative flex-1 min-h-0">
                <div
                  ref={scrollRef}
                  onScroll={handleScroll}
                  className="absolute inset-0 overflow-y-auto px-4 py-4 space-y-3"
                  style={{
                    scrollbarWidth: "thin",
                    scrollbarColor: "rgba(15,27,45,0.15) transparent",
                    overscrollBehavior: "contain",
                  }}
                >
                  {messages.map((msg) => (
                    <ChatBubble
                      key={msg.id}
                      message={msg}
                      onTypingComplete={handleTypingComplete}
                      meLabel={t.me}
                      t={t}
                      isSpeaking={speakingId === msg.id}
                      onToggleSpeak={handleToggleSpeak}
                    />
                  ))}

                  <AnimatePresence>
                    {isLoading && <ThinkingIndicator label={t.thinking} />}
                  </AnimatePresence>

                  <AnimatePresence>
                    {showSuggestions && (
                      <SuggestionChips
                        suggestions={t.suggestions}
                        title={t.suggestionsTitle}
                        onSelect={(s) => handleSend(s)}
                      />
                    )}
                  </AnimatePresence>

                  <div className="h-2" />
                </div>

                <AnimatePresence>
                  {showScrollButtons && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      className="absolute bottom-3 end-3 flex flex-col gap-1.5 pointer-events-none"
                    >
                      {!isAtBottom && (
                        <motion.button
                          onClick={scrollToBottom}
                          className="pointer-events-auto flex items-center justify-center w-10 h-10 rounded-full bg-white shadow-lg border border-[#0F1B2D]/10 text-[#0F1B2D] hover:bg-[#FF6B1A] hover:text-white hover:border-[#FF6B1A] transition-all"
                          whileHover={{ scale: 1.08 }}
                          whileTap={{ scale: 0.92 }}
                          title={t.scrollToBottom}
                          type="button"
                        >
                          <ChevronDown className="w-4 h-4" strokeWidth={2.4} />
                        </motion.button>
                      )}
                      {isAtBottom && (
                        <motion.button
                          onClick={scrollToTop}
                          className="pointer-events-auto flex items-center justify-center w-10 h-10 rounded-full bg-white shadow-lg border border-[#0F1B2D]/10 text-[#0F1B2D] hover:bg-[#FF6B1A] hover:text-white hover:border-[#FF6B1A] transition-all"
                          whileHover={{ scale: 1.08 }}
                          whileTap={{ scale: 0.92 }}
                          title={t.scrollToTop}
                          type="button"
                        >
                          <ChevronUp className="w-4 h-4" strokeWidth={2.4} />
                        </motion.button>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Input Area */}
              <div
                className="px-3 py-3 border-t shrink-0"
                style={{
                  borderColor: "rgba(15,27,45,0.06)",
                  background: "rgba(255,255,255,0.85)",
                }}
              >
                <AnimatePresence>
                  {isListening && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, height: 0, marginBottom: 0 }}
                      animate={{
                        opacity: 1,
                        y: 0,
                        height: "auto",
                        marginBottom: 8,
                      }}
                      exit={{ opacity: 0, y: 8, height: 0, marginBottom: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <div
                        className="flex items-center gap-2.5 px-3 py-2 rounded-xl"
                        style={{
                          background:
                            "linear-gradient(135deg, rgba(239,68,68,0.10) 0%, rgba(239,68,68,0.04) 100%)",
                          border: "1px solid rgba(239,68,68,0.25)",
                        }}
                      >
                        <motion.span
                          className="relative flex w-2.5 h-2.5 shrink-0"
                          animate={{ scale: [1, 1.25, 1] }}
                          transition={{ duration: 1.2, repeat: Infinity }}
                        >
                          <span className="absolute inline-flex w-full h-full rounded-full bg-[#EF4444] opacity-60 animate-ping" />
                          <span className="relative inline-flex w-2.5 h-2.5 rounded-full bg-[#EF4444]" />
                        </motion.span>

                        <span className="text-xs font-semibold text-[#EF4444] shrink-0">
                          {t.listening}
                        </span>

                        <span className="text-xs font-mono tabular-nums text-[#EF4444]/80 shrink-0">
                          {formatDuration(recordingDuration)}
                        </span>

                        <span
                          className="text-[11px] text-[#0F1B2D]/60 truncate flex-1 min-w-0 italic"
                          dir="auto"
                        >
                          {transcript || "..."}
                        </span>

                        <motion.button
                          onClick={handleVoiceCancel}
                          className="shrink-0 flex items-center justify-center w-7 h-7 rounded-lg text-[#5A6473] hover:text-[#EF4444] hover:bg-[#EF4444]/10 transition-colors"
                          whileHover={{ scale: 1.08 }}
                          whileTap={{ scale: 0.92 }}
                          aria-label={t.cancel}
                          title={t.cancel}
                          type="button"
                        >
                          <X className="w-3.5 h-3.5" strokeWidth={2.4} />
                        </motion.button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <AnimatePresence>
                  {voiceError && (
                    <motion.div
                      initial={{ opacity: 0, y: 4, height: 0, marginBottom: 0 }}
                      animate={{
                        opacity: 1,
                        y: 0,
                        height: "auto",
                        marginBottom: 8,
                      }}
                      exit={{ opacity: 0, y: 4, height: 0, marginBottom: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="px-3 py-1.5 rounded-lg bg-red-50 border border-red-200 text-red-600 text-xs font-medium text-center">
                        {voiceError}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div
                  className="flex items-end gap-2 rounded-2xl px-2 py-1.5 transition-all"
                  style={{
                    background: isListening
                      ? "rgba(239,68,68,0.04)"
                      : inputDisabled
                        ? "rgba(15,27,45,0.03)"
                        : "rgba(255,255,255,0.95)",
                    border: `1px solid ${
                      isListening
                        ? "rgba(239,68,68,0.3)"
                        : inputFocused && !inputDisabled
                          ? "rgba(255,107,26,0.5)"
                          : "rgba(15,27,45,0.1)"
                    }`,
                    boxShadow:
                      inputFocused && !inputDisabled && !isListening
                        ? "0 0 0 3px rgba(255,107,26,0.08)"
                        : "none",
                  }}
                >
                  {speechSupported && (
                    <motion.button
                      onClick={isListening ? handleVoiceSend : handleMicClick}
                      disabled={isLoading}
                      className="shrink-0 flex items-center justify-center w-10 h-10 rounded-xl text-white transition-all disabled:opacity-30 disabled:cursor-not-allowed select-none"
                      style={{
                        background: isListening
                          ? "linear-gradient(135deg, #EF4444 0%, #DC2626 100%)"
                          : "linear-gradient(135deg, #FF6B1A 0%, #E5570A 100%)",
                        boxShadow: isListening
                          ? "0 6px 16px -6px rgba(239,68,68,0.5)"
                          : "0 6px 16px -6px rgba(255,107,26,0.5)",
                        touchAction: "manipulation",
                      }}
                      animate={
                        isListening ? { scale: [1, 1.06, 1] } : { scale: 1 }
                      }
                      transition={
                        isListening
                          ? {
                              duration: 1.4,
                              repeat: Infinity,
                              ease: "easeInOut",
                            }
                          : { duration: 0.2 }
                      }
                      aria-label={
                        isListening ? t.stopAndSend : t.startRecording
                      }
                      title={isListening ? t.stopAndSend : t.startRecording}
                      type="button"
                    >
                      {isListening ? (
                        <Send
                          className="w-4 h-4 rtl:-scale-x-100"
                          strokeWidth={2.4}
                        />
                      ) : (
                        <Mic className="w-4 h-4" strokeWidth={2.2} />
                      )}
                    </motion.button>
                  )}

                  <textarea
                    ref={textareaRef}
                    value={isListening ? transcript : input}
                    onChange={handleTextareaInput}
                    onKeyDown={handleKeyDown}
                    onFocus={() => {
                      setInputFocused(true);
                      setTimeout(scrollToBottom, 300);
                    }}
                    onBlur={() => setInputFocused(false)}
                    placeholder={
                      isListening
                        ? t.placeholderRecording
                        : inputDisabled
                          ? t.placeholderThinking
                          : t.placeholder
                    }
                    disabled={inputDisabled}
                    rows={1}
                    dir="auto"
                    readOnly={isListening}
                    className="flex-1 min-w-0 bg-transparent text-sm text-[#0F1B2D] placeholder:text-[#5A6473]/50 outline-none py-2 resize-none leading-relaxed max-h-[120px] overflow-y-auto disabled:cursor-not-allowed"
                    style={{ scrollbarWidth: "thin" }}
                  />

                  <motion.button
                    onClick={() => handleSend()}
                    disabled={!input.trim() || inputDisabled}
                    className="shrink-0 flex items-center justify-center w-10 h-10 rounded-xl text-white transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                    style={{
                      background:
                        "linear-gradient(135deg, #FF6B1A 0%, #E5570A 100%)",
                      boxShadow:
                        input.trim() && !inputDisabled
                          ? "0 6px 16px -6px rgba(255,107,26,0.6)"
                          : "none",
                    }}
                    whileHover={
                      input.trim() && !inputDisabled ? { scale: 1.06 } : {}
                    }
                    whileTap={
                      input.trim() && !inputDisabled ? { scale: 0.94 } : {}
                    }
                    aria-label={t.send}
                    type="button"
                  >
                    <Send
                      className="w-4 h-4 rtl:-scale-x-100"
                      strokeWidth={2.2}
                    />
                  </motion.button>
                </div>

                <p className="text-[10px] text-[#5A6473]/60 text-center mt-2 tracking-wide flex items-center justify-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  {t.poweredBy}
                </p>
              </div>

              <ClearConfirmModal
                open={showClearConfirm}
                onCancel={() => setShowClearConfirm(false)}
                onConfirm={handleClearConfirm}
                t={t}
                dir={dir}
                radius={containerRadius}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
