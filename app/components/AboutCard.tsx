"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { IBM_Plex_Sans_Arabic } from "next/font/google";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useMotionTemplate,
  type MotionValue,
} from "framer-motion";

const arabicFont = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

// =========================================================
// 1. البيانات المضمنة داخل المكون
// =========================================================
const CARD_DATA = {
  logoUrl: "/logo.png",

  name: { ar: "قدور جروب", en: "Qadour Group" },
  role: {
    ar: "لأنظمة الطاقة البديلة",
    en: "Alternative Energy Systems",
  },
  tagline: {
    ar: "أحدث حلول الطاقة الشمسية من ألواح شمسية، بطاريات ليثيوم، وانفرترات عالية الجهد",
    en: "Latest solar energy solutions: solar panels, lithium batteries & high-voltage inverters",
  },

  // 3 أرقام تواصل (واتساب)
  phones: ["+352 681 523 718", "+963 997 533 246", "+90 534 897 56 89","+90 535 383 58 88"],

  // 3 عناوين
  addresses: [
    {
      ar: "إدلب - اتستراد سرمدا الدانا - 300 متر بعد الدوار الزراعي",
      en: "Idlib - Sarmada Dana Highway - 300m after Agricultural Roundabout",
    },
    {
      ar: "دمشق - شارع بغداد - مقابل شعبة التجنيد القديمة",
      en: "Damascus - Baghdad Street - Opposite Old Recruitment Branch",
    },
    {
      ar: "تركيا - مرعش",
      en: "Turkey - Kahramanmaraş",
    },
  ],
};

// =========================================================
// 2. أيقونة واتساب
// =========================================================
function WhatsAppIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.71.306 1.263.489 1.694.625.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

// =========================================================
// 3. وجه البطاقة
// =========================================================
function CardFace({
  lang,
  glare,
  style,
  active,
}: {
  lang: "ar" | "en";
  glare: MotionValue<string>;
  style: React.CSSProperties;
  active: boolean;
}) {
  const isAr = lang === "ar";

  return (
    <div
      dir="ltr"
      aria-hidden={!active}
      style={{ ...style, pointerEvents: active ? "auto" : "none" }}
      className="absolute inset-0 overflow-hidden rounded-[22px] border border-white/90 bg-gradient-to-br from-[#FAFAF8] via-[#F1F0EC] to-[#E2E1DC] text-[#141414] shadow-[inset_0_1px_1px_rgba(255,255,255,0.95)] sm:rounded-[30px]"
    >
      {/* خلفيات ناعمة */}
      <div className="pointer-events-none absolute -left-16 -top-16 h-48 w-48 rounded-full bg-[#F58220]/12 blur-2xl" />
      <div className="pointer-events-none absolute -bottom-16 -right-16 h-52 w-52 rounded-full bg-[#173B6C]/10 blur-2xl" />

      {/* موجة صوتية خفيفة */}
      <svg
        className="pointer-events-none absolute bottom-0 left-0 h-20 w-full opacity-[0.12]"
        viewBox="0 0 500 100"
        fill="none"
        preserveAspectRatio="none"
      >
        <path
          d="M-10 80 L110 80 L145 35 L205 95 L260 50 L510 50"
          stroke="#173B6C"
          strokeWidth="2"
        />
      </svg>

      {/* لمعان الضوء */}
      <motion.div
        style={{ background: glare }}
        className="pointer-events-none absolute inset-0 z-20 mix-blend-overlay opacity-85"
      />

      {/* المحتوى */}
      <div
        className={`relative z-10 flex h-full w-full flex-col justify-between p-3.5 sm:p-5 ${
          isAr ? arabicFont.className : ""
        }`}
      >
        {/* الاسم والوظيفة */}
        <div dir={isAr ? "rtl" : "ltr"} className="text-right">
          <h2 className="text-[16px] font-black leading-tight tracking-tight text-[#173B6C] sm:text-2xl">
            {CARD_DATA.name[lang]}
          </h2>
          <p className="mt-0.5 font-mono text-[10px] font-semibold text-[#333]/80 sm:text-[13px]">
            {CARD_DATA.role[lang]}
          </p>
        </div>

        {/* شبكة التواصل */}
        <div className="grid grid-cols-2 items-start gap-2.5 sm:gap-4">
          {/* عمود أرقام الواتساب */}
          <div className="min-w-0" data-interactive="true">
            <div className="mb-1.5 flex h-4 items-center gap-1.5 sm:mb-2">
              <span className="h-[2px] w-3 rounded-full bg-[#F58220]" />
              <span className="text-[7px] font-bold uppercase tracking-wider text-[#173B6C]/70 sm:text-[9px]">
                {isAr ? "أرقام التواصل" : "WHATSAPP"}
              </span>
            </div>

            <div className="flex flex-col gap-1 sm:gap-1.5">
              {CARD_DATA.phones.map((phone, idx) => {
                const wa = phone.replace(/[^\d]/g, "");
                return (
                  <a
                    key={idx}
                    href={`https://wa.me/${wa}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-interactive="true"
                    aria-label={`WhatsApp ${phone}`}
                    onPointerDown={(e) => e.stopPropagation()}
                    onPointerUp={(e) => e.stopPropagation()}
                    onClick={(e) => e.stopPropagation()}
                    className="group relative z-30 flex min-h-[38px] w-full touch-manipulation items-center gap-2 rounded-lg px-1.5 py-1 transition-colors hover:bg-[#F58220]/10 active:bg-[#F58220]/20 sm:min-h-[46px] sm:px-2"
                  >
                    <WhatsAppIcon className="h-3.5 w-3.5 shrink-0 text-[#F58220] sm:h-4 sm:w-4" />
                    <span
                      dir="ltr"
                      className="whitespace-nowrap font-mono text-[10px] font-bold leading-none tracking-tight text-[#173B6C] underline decoration-[#F58220]/60 decoration-1 underline-offset-2 group-hover:text-[#D96B0C] sm:text-[12.5px]"
                    >
                      {phone}
                    </span>
                  </a>
                );
              })}
            </div>
          </div>

          {/* عمود العناوين */}
          <div className="min-w-0">
            <div className="mb-1.5 flex h-4 items-center justify-end gap-1.5 sm:mb-2">
              <span className="text-[7px] font-bold uppercase tracking-wider text-[#173B6C]/70 sm:text-[9px]">
                {isAr ? "العناوين" : "LOCATIONS"}
              </span>
              <span className="h-[2px] w-3 rounded-full bg-[#F58220]" />
            </div>

            <div className="flex flex-col gap-1 sm:gap-1.5">
              {CARD_DATA.addresses.map((addr, idx) => (
                <div
                  key={idx}
                  dir={isAr ? "rtl" : "ltr"}
                  className={`flex min-h-[38px] w-full items-center gap-1.5 rounded-lg px-1.5 py-1 sm:min-h-[46px] sm:px-2 ${
                    isAr ? "justify-start" : "justify-end"
                  }`}
                  title={addr[lang]}
                >
                  {isAr ? (
                    <>
                      <span className="mt-0.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F58220]" />
                      <span className="min-w-0 flex-1 text-right text-[10.5px] font-semibold leading-[1.35] text-[#173B6C] sm:text-[13px]">
                        {addr.ar}
                      </span>
                    </>
                  ) : (
                    <>
                      <span className="min-w-0 flex-1 text-right text-[10.5px] font-semibold leading-[1.35] text-[#173B6C] sm:text-[13px]">
                        {addr.en}
                      </span>
                      <span className="mt-0.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F58220]" />
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* الصف السفلي */}
        <div className="flex items-end justify-between gap-2">
          <div className="flex h-4 items-end gap-[2px] opacity-85 sm:h-6 sm:gap-1">
            {[0.4, 0.75, 0.55, 1, 0.65].map((h, i) => (
              <span
                key={i}
                style={{ height: `${h * 100}%` }}
                className="w-[2px] rounded-full bg-gradient-to-t from-[#F58220] to-[#FFA756] sm:w-[3px]"
              />
            ))}
          </div>

          <div className="flex max-w-[64%] flex-col items-end">
            <img
              src={CARD_DATA.logoUrl}
              alt={CARD_DATA.name[lang]}
              className="h-7 w-auto object-contain drop-shadow-[0_2px_4px_rgba(23,59,108,0.25)] sm:h-11"
            />
            <span
              dir={isAr ? "rtl" : "ltr"}
              className="mt-1 text-right text-[7px] font-semibold leading-snug text-[#173B6C]/80 sm:text-[9.5px]"
            >
              {CARD_DATA.tagline[lang]}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

// =========================================================
// 4. المكون الرئيسي
// =========================================================
export default function BusinessCard3D() {
  const hitRef = useRef<HTMLDivElement>(null);
  const pointerDownRef = useRef<{ x: number; y: number } | null>(null);
  const draggingRef = useRef(false);

  const [isFlipped, setIsFlipped] = useState(false);
  const [shareStatus, setShareStatus] = useState<string | null>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { stiffness: 150, damping: 20, mass: 0.85 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const deltaRotateY = useTransform(smoothX, [-0.5, 0.5], [-20, 20]);
  const deltaRotateX = useTransform(smoothY, [-0.5, 0.5], [16, -16]);

  const translateX = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);
  const translateY = useTransform(smoothY, [-0.5, 0.5], [-8, 8]);

  const glareX = useTransform(smoothX, [-0.5, 0.5], ["12%", "88%"]);
  const glareY = useTransform(smoothY, [-0.5, 0.5], ["12%", "88%"]);

  const frontGlare = useMotionTemplate`radial-gradient(circle at ${glareX} ${glareY}, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.35) 22%, rgba(245,130,32,0.14) 45%, transparent 70%)`;
  const backGlare = useMotionTemplate`radial-gradient(circle at ${glareX} ${glareY}, rgba(255,255,255,0.75) 0%, rgba(255,255,255,0.22) 25%, rgba(23,59,108,0.10) 48%, transparent 72%)`;

  const isInteractive = (target: EventTarget | null) =>
    target instanceof Element && !!target.closest('[data-interactive="true"]');

  const updateTilt = (clientX: number, clientY: number) => {
    if (!hitRef.current) return;
    const rect = hitRef.current.getBoundingClientRect();
    const x =
      Math.max(0, Math.min(1, (clientX - rect.left) / rect.width)) - 0.5;
    const y =
      Math.max(0, Math.min(1, (clientY - rect.top) / rect.height)) - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isInteractive(e.target)) {
      pointerDownRef.current = null;
      draggingRef.current = false;
      return;
    }

    pointerDownRef.current = { x: e.clientX, y: e.clientY };

    if (e.pointerType !== "mouse") {
      draggingRef.current = true;
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {}
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isInteractive(e.target)) return;

    if (e.pointerType === "mouse") {
      updateTilt(e.clientX, e.clientY);
    } else if (draggingRef.current) {
      updateTilt(e.clientX, e.clientY);
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const start = pointerDownRef.current;
    pointerDownRef.current = null;
    draggingRef.current = false;

    if (e.pointerType !== "mouse") {
      mouseX.set(0);
      mouseY.set(0);
    }

    if (!start || isInteractive(e.target)) return;

    const dx = Math.abs(e.clientX - start.x);
    const dy = Math.abs(e.clientY - start.y);

    if (dx < 12 && dy < 12) {
      setIsFlipped((v) => !v);
    }
  };

  const handlePointerCancel = () => {
    pointerDownRef.current = null;
    draggingRef.current = false;
    mouseX.set(0);
    mouseY.set(0);
  };

  const handlePointerLeave = () => {
    pointerDownRef.current = null;
    draggingRef.current = false;
    mouseX.set(0);
    mouseY.set(0);
  };

  // مشاركة احترافية عبر Web Share API مع fallback لنسخ الرابط
  const handleShare = async () => {
    if (typeof window === "undefined") return;

    const shareData = {
      title: "قدور جروب | Qadour Group",
      text: "بطاقة عمل قدور جروب لأنظمة الطاقة البديلة - تواصل عبر واتساب",
      url: window.location.href,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(shareData.url);
        setShareStatus("تم نسخ الرابط");
        setTimeout(() => setShareStatus(null), 2200);
      }
    } catch {
      // المستخدم أغلق نافذة المشاركة
    }
  };

  return (
    <main
      className="relative flex min-h-[100dvh] w-full select-none flex-col items-center justify-center overflow-hidden bg-[#071122] px-4 pb-10 pt-24"
      style={{ perspective: "1600px", perspectiveOrigin: "50% 45%" }}
    >
      {/* إضاءة محيطية */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(245,130,32,0.20),transparent_60%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(23,59,108,0.35),transparent_60%)]" />

      {/* شريط علوي: زر الرجوع + زر المشاركة */}
      <div
        dir="rtl"
        className="fixed left-4 right-4 top-4 z-40 flex items-center justify-between"
      >
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-bold text-white/90 backdrop-blur-md transition hover:bg-white/10 active:scale-95"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="h-3.5 w-3.5"
          >
            <path
              d="M5 12h14M13 6l6 6-6 6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          رجوع
        </Link>

        <button
          type="button"
          onClick={handleShare}
          className="inline-flex items-center gap-1.5 rounded-full border border-[#F58220]/40 bg-[#F58220]/15 px-4 py-2 text-xs font-bold text-[#F58220] backdrop-blur-md transition hover:bg-[#F58220]/25 active:scale-95"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="h-3.5 w-3.5"
          >
            <circle cx="18" cy="5" r="3" />
            <circle cx="6" cy="12" r="3" />
            <circle cx="18" cy="19" r="3" />
            <path
              d="M8.59 13.51l6.83 3.98M15.41 6.51l-6.82 3.98"
              strokeLinecap="round"
            />
          </svg>
          {shareStatus ?? "مشاركة"}
        </button>
      </div>

      {/* حاوية البطاقة */}
      <div
        ref={hitRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
        onPointerLeave={handlePointerLeave}
        onKeyDown={(e) => {
          if (
            (e.key === "Enter" || e.key === " ") &&
            !isInteractive(e.target)
          ) {
            e.preventDefault();
            setIsFlipped((v) => !v);
          }
        }}
        role="button"
        tabIndex={0}
        aria-label="Flip business card"
        className="relative h-[280px] w-[92vw] max-w-[370px] cursor-pointer touch-none outline-none sm:h-[390px] sm:w-[550px] sm:max-w-none"
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* ظل أرضي */}
        <div className="pointer-events-none absolute -bottom-5 left-[8%] right-[8%] h-8 rounded-[100%] bg-black/80 blur-2xl" />

        {/* الحركة الذاتية + الميلان الافتراضي */}
        <motion.div
          animate={{
            y: [0, -8, 0],
            rotateZ: [-2, 1.5, -2],
            rotateX: [11, 14.5, 11],
            rotateY: [-19, -13, -19],
          }}
          transition={{
            duration: 6.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{ transformStyle: "preserve-3d" }}
          className="relative h-full w-full"
        >
          {/* ميلان الماوس/اللمس */}
          <motion.div
            style={{
              rotateX: deltaRotateX,
              rotateY: deltaRotateY,
              x: translateX,
              y: translateY,
              transformStyle: "preserve-3d",
            }}
            className="relative h-full w-full"
          >
            {/* حاوية القلب */}
            <motion.div
              animate={{ rotateY: isFlipped ? 180 : 0 }}
              transition={{ type: "spring", stiffness: 150, damping: 18 }}
              style={{
                transformStyle: "preserve-3d",
                WebkitTransformStyle: "preserve-3d",
              }}
              className="relative h-full w-full"
            >
              {/* سماكة البطاقة */}
              {[...Array(11)].map((_, i) => {
                const z = 5 - i;
                return (
                  <div
                    key={i}
                    style={{ transform: `translateZ(${z}px)` }}
                    className="pointer-events-none absolute inset-0 rounded-[22px] border border-black/20 bg-gradient-to-br from-[#1E4A85] via-[#173B6C] to-[#0F294D] sm:rounded-[30px]"
                  />
                );
              })}

              {/* الوجه الأمامي: العربية */}
              <CardFace
                lang="ar"
                active={!isFlipped}
                glare={frontGlare}
                style={{
                  transform: "translateZ(6px)",
                  backfaceVisibility: "hidden",
                  WebkitBackfaceVisibility: "hidden",
                }}
              />

              {/* الوجه الخلفي: الإنجليزية */}
              <CardFace
                lang="en"
                active={isFlipped}
                glare={backGlare}
                style={{
                  transform: "rotateY(180deg) translateZ(6px)",
                  backfaceVisibility: "hidden",
                  WebkitBackfaceVisibility: "hidden",
                }}
              />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* أرقام التواصل خارج البطاقة (خيار إضافي سهل الضغط) */}
      <div className="relative z-10 mt-6 w-[92vw] max-w-[370px] sm:w-[550px] sm:max-w-none">
        <div className="mb-2 flex items-center gap-3">
          <span className="text-[11px] font-bold text-white/85 sm:text-xs">
            تواصل مباشر عبر واتساب
          </span>
          <span className="h-[1.5px] flex-1 rounded-full bg-gradient-to-l from-[#F58220]/70 to-transparent" />
        </div>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 sm:gap-2.5">
          {CARD_DATA.phones.map((phone, idx) => {
            const wa = phone.replace(/[^\d]/g, "");
            return (
              <a
                key={idx}
                href={`https://wa.me/${wa}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[46px] touch-manipulation items-center justify-center gap-2 rounded-xl border border-[#F58220]/30 bg-[#0F294D]/85 px-3 py-2 text-white shadow-lg backdrop-blur transition hover:border-[#F58220] hover:bg-[#173B6C] active:scale-[0.98]"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0 text-[#F58220]" />
                <span
                  dir="ltr"
                  className="font-mono text-[13px] font-bold tracking-wide"
                >
                  {phone}
                </span>
              </a>
            );
          })}
        </div>
      </div>

      {/* تلميح */}
      <div className="relative z-10 mt-5 space-y-1 text-center">
        <p className="text-[10px] font-medium text-white/50 sm:text-[11px]">
          اضغط على أي رقم واتساب للتواصل • اضغط على البطاقة لقلبها
        </p>
        <span className="inline-block rounded-full border border-[#F58220]/30 bg-[#F58220]/10 px-3 py-0.5 font-mono text-[9px] uppercase tracking-widest text-[#F58220]">
          {isFlipped ? "ENGLISH SIDE" : "ARABIC SIDE"}
        </span>
      </div>
    </main>
  );
}
