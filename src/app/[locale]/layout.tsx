import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "../globals.css";
import { isLocale, locales, type Locale } from "@/i18n/config";
import { getUiDictionary } from "@/i18n/ui";
import { notFound } from "next/navigation";
import { SiteMotion } from "@/components/SiteMotion";

// 움직임 켜기: 첫 화면이 그려지기 전에 html.motion 을 붙인다. 4초 안에 SiteMotion 이 안 뜨면 다시 떼어 내용이 숨지 않게 한다.
const motionBoot = `(function(){try{if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;var r=document.documentElement;r.classList.add("motion");setTimeout(function(){if(!window.__motionReady)r.classList.remove("motion")},4000)}catch(e){}})();`;

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = "https://drjangmaritime.com";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "ko";
  const ui = getUiDictionary(locale);

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: ui.meta.title,
      template: `%s | ${ui.meta.title}`,
    },
    description: ui.meta.description,
    keywords: [
      "Unkyu Jang",
      "장은규",
      "Maritime Intelligence",
      "Maritime Safety",
      "Vessel Traffic Service",
      "VTS",
      "MASS",
      "Autonomous Ships",
      "IMO",
      "Maritime AI",
    ],
    alternates: {
      canonical: `${siteUrl}/${locale}`,
      languages: {
        ko: `${siteUrl}/ko`,
        en: `${siteUrl}/en`,
        ja: `${siteUrl}/ja`,
        es: `${siteUrl}/es`,
      },
    },
    openGraph: {
      title: ui.meta.title,
      description: ui.meta.description,
      url: `${siteUrl}/${locale}`,
      siteName: ui.meta.title,
      images: ["/images/unkyu-jang-profile.jpg"],
      locale: { ko: "ko_KR", en: "en_US", ja: "ja_JP", es: "es_ES" }[locale],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: ui.meta.title,
      description: ui.meta.description,
      images: ["/images/unkyu-jang-profile.jpg"],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();

  return (
    <html
      lang={rawLocale}
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body
        className={`min-h-full flex flex-col font-sans bg-paper text-ink${
          rawLocale === "ko" ? " break-keep" : ""
        }`}
      >
        <script dangerouslySetInnerHTML={{ __html: motionBoot }} />
        {children}
        <SiteMotion />
      </body>
    </html>
  );
}
