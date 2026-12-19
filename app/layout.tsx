import type { Metadata } from "next";
import { Inter, IBM_Plex_Sans_Arabic } from "next/font/google";
import "./globals.css";
import ChatWidget from "./components/ui/ChatWidget";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plex-arabic",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Qaddour Group | قدور جروب",
  description:
    "الوكيل الحصري لتقنيات المستقبل — ألواح، بطاريات ليثيوم HADI ENERGY، وإنفرترات بضمان 7 سنوات.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${plexArabic.variable} antialiased bg-[#FAFAF7] text-[#0F1B2D]`}
      >
        {children}
        {/* <ChatWidget /> */}
      </body>
    </html>
  );
}
