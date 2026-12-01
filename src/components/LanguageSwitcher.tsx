"use client";

import { usePathname } from "next/navigation";
import { locales, localeLabels, type Locale } from "@/i18n/config";

function pathWithLocale(pathname: string, locale: Locale) {
  const segments = pathname.split("/");
  segments[1] = locale;
  return segments.join("/") || "/";
}

export function LanguageSwitcher({ locale }: { locale: Locale }) {
  const pathname = usePathname();

  return (
    <div className="flex items-center rounded-full border border-line/80 bg-paper-raised/60 p-0.5 text-[11px] font-bold tracking-wide">
      {locales.map((loc) => (
        <a
          key={loc}
          href={pathWithLocale(pathname, loc)}
          lang={loc}
          title={localeLabels[loc]}
          aria-label={localeLabels[loc]}
          onClick={() => {
            document.cookie = `NEXT_LOCALE=${loc};path=/;max-age=31536000`;
          }}
          aria-current={loc === locale ? "true" : undefined}
          className={`rounded-full px-2 py-1 uppercase transition-[background-color,color] duration-300 ${
            loc === locale ? "bg-ink text-paper" : "text-ink-soft hover:text-ink"
          }`}
        >
          {loc}
        </a>
      ))}
    </div>
  );
}
