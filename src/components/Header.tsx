import { Container } from "./Container";
import { List } from "@phosphor-icons/react/dist/ssr";
import { LanguageSwitcher } from "./LanguageSwitcher";
import type { Locale } from "@/i18n/config";
import { getUiDictionary } from "@/i18n/ui";

export function Header({ locale }: { locale: Locale }) {
  const ui = getUiDictionary(locale);
  const navItems = [
    { label: ui.nav.intelligence, href: `/${locale}#intelligence` },
    { label: ui.nav.research, href: `/${locale}#research` },
    { label: ui.nav.news, href: `/${locale}/news` },
    { label: ui.nav.dailyLog, href: `/${locale}/log` },
    { label: ui.nav.insights, href: `/${locale}/insights` },
    { label: ui.nav.tools, href: `/${locale}#tools` },
    { label: ui.nav.oceanBridge, href: `/${locale}#ocean-bridge` },
    { label: ui.nav.publications, href: `/${locale}#publications` },
    { label: ui.nav.about, href: `/${locale}#about` },
  ];

  // 일본어·스페인어는 메뉴 글자가 길어 더 넓은 화면에서만 한 줄 메뉴를 펼친다
  const wide = locale === "ja" || locale === "es";
  const navShow = wide ? "hidden 2xl:flex" : "hidden xl:flex";
  const menuHide = wide ? "2xl:hidden" : "xl:hidden";

  return (
    <header className="site-header sticky top-0 z-40 border-b border-line/70 bg-paper/80 backdrop-blur-xl backdrop-saturate-150">
      <Container className="flex h-16 items-center justify-between gap-6">
        <div className="flex items-center gap-5 xl:gap-8">
          <a href={`/${locale}`} className="group flex shrink-0 items-center gap-2">
            <svg viewBox="0 0 26 26" width="26" height="26" aria-hidden="true" className="transition-transform duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:rotate-90">
              <circle
                cx="13"
                cy="13"
                r="7.5"
                fill="none"
                stroke="#0088b0"
                strokeWidth="1.6"
              />
              <path
                d="M13 0.5 V8.5 M13 17.5 V25.5 M0.5 13 H8.5 M17.5 13 H25.5"
                stroke="#0088b0"
                strokeWidth="1.6"
              />
              <circle cx="13" cy="13" r="2" fill="#d6006c" />
            </svg>
            <span className="hidden leading-tight sm:block">
              <span className="block text-[14px] font-semibold text-ink">
                Dr. Jang
              </span>
              <span className="block text-[9px] font-semibold tracking-[0.28em] text-accent-strong">
                MARITIME INTELLIGENCE
              </span>
            </span>
          </a>

          <nav className={`${navShow} items-center gap-5 2xl:gap-7 text-[13px] font-medium text-ink-soft`}>
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="nav-link whitespace-nowrap transition-colors duration-300 hover:text-ink"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <LanguageSwitcher locale={locale} />
          {/* 좁은 화면: 메뉴 펼치기 */}
          <details className={`group/menu relative ${menuHide}`}>
            <summary
              aria-label="Menu"
              className="flex h-9 w-9 cursor-pointer list-none items-center justify-center rounded-full border border-line/80 text-ink transition-colors hover:border-accent-strong [&::-webkit-details-marker]:hidden"
            >
              <List size={18} weight="bold" className="transition-transform duration-300 group-open/menu:rotate-90" />
            </summary>
            <nav className="absolute right-0 top-12 w-60 origin-top-right rounded-2xl border border-line/70 bg-paper-raised p-2 shadow-[0_24px_48px_-24px_rgba(11,20,32,0.5)] motion-safe:animate-[menu-in_0.35s_cubic-bezier(0.22,1,0.36,1)]">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="block rounded-xl px-4 py-2.5 text-[14px] font-medium text-ink-soft transition-colors hover:bg-accent-soft hover:text-ink"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </details>
          <a
            href={`/${locale}#contact`}
            className="hidden sm:inline-block rounded-full bg-ink px-4 py-2 text-[13px] font-semibold text-paper transition-[background-color,transform] duration-300 hover:-translate-y-px hover:bg-accent-strong active:translate-y-0 whitespace-nowrap"
          >
            {ui.nav.workWithHim}
          </a>
        </div>
      </Container>
    </header>
  );
}
