import { Broadcast, Globe, GraduationCap, ShieldCheck } from "@phosphor-icons/react/dist/ssr";
import { getContent } from "@/content";
import type { Locale } from "@/i18n/config";
import { getUiDictionary } from "@/i18n/ui";
import { Container } from "./Container";
import { ActivityGrid } from "./ActivityGrid";

// "2025.12" -> 202512, "2016" -> 201600, "2022 - 현재" -> 202200 (ongoing
// entries sort by their start date).
function dateKey(date: string) {
  const m = date.match(/(\d{4})(?:\.(\d{1,2}))?/);
  return m ? Number(m[1]) * 100 + Number(m[2] ?? 0) : 0;
}

const PILLAR_ICONS = [GraduationCap, Globe, Broadcast, ShieldCheck];

const LABELS: Record<Locale, { more: string; less: string; pillars: string }> = {
  ko: { more: "활동 더 보기", less: "접기", pillars: "핵심 기여 분야" },
  en: { more: "Show more", less: "Show less", pillars: "Core contributions" },
  ja: { more: "もっと見る", less: "閉じる", pillars: "主な貢献分野" },
  es: { more: "Ver más", less: "Ver menos", pillars: "Contribuciones clave" },
};

export function ImpactSection({ locale }: { locale: Locale }) {
  const ui = getUiDictionary(locale);
  const { impactTimeline, impactPillars } = getContent(locale);
  const sorted = [...impactTimeline].sort((a, b) => dateKey(b.date) - dateKey(a.date));
  const L = LABELS[locale];

  return (
    <section id="activity" className="py-20 md:py-28">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p data-reveal className="font-mono text-[12px] tracking-[0.3em] text-accent-strong">
              RECENT ACTIVITY
            </p>
            <h2 data-reveal style={{ ["--i" as string]: 1 }} className="mt-3 text-3xl font-semibold tracking-tight text-ink md:text-4xl">
              {ui.impact.heading}
            </h2>
            {ui.impact.subtext && (
              <p className="mt-4 max-w-[52ch] text-[15px] leading-relaxed text-ink-soft">{ui.impact.subtext}</p>
            )}
          </div>
        </div>

        <div className="mt-10">
          <ActivityGrid
            items={sorted.map((e) => ({
              date: e.date,
              category: e.category,
              title: e.title,
              detail: e.detail,
              images: e.images ?? [],
            }))}
            locale={locale}
            closeLabel={ui.evidencePhotos.closeLabel}
            moreLabel={L.more}
            lessLabel={L.less}
          />
        </div>

        <h3 data-reveal className="mt-20 text-[13px] font-semibold uppercase tracking-[0.2em] text-ink-soft">
          {L.pillars}
        </h3>
        <div className="mt-5 grid grid-cols-1 items-start gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {impactPillars.map((pillar, i) => {
            const Icon = PILLAR_ICONS[i % PILLAR_ICONS.length];
            return (
              <div
                key={pillar.title}
                data-reveal
                style={{ ["--i" as string]: i }}
                className="group lift-card h-full rounded-2xl border border-line/70 bg-paper-raised p-6 hover:border-accent-strong/60"
              >
                <span className="icon-tile h-11 w-11">
                  <Icon size={22} weight="duotone" />
                </span>
                <h4 className="mt-5 text-[15px] font-semibold text-ink">{pillar.title}</h4>
                <p className="mt-2 text-[13.5px] leading-relaxed text-ink-soft">{pillar.description}</p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
