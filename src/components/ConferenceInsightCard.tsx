import type { ConferenceInsightEntry } from "@/content/en/conferenceInsights";
import type { Locale } from "@/i18n/config";

export function ConferenceInsightCard({
  entry,
  locale,
  index = 0,
}: {
  entry: ConferenceInsightEntry;
  locale: Locale;
  index?: number;
}) {
  return (
    <a
      href={`/${locale}/insights#${entry.id}`}
      data-reveal
      style={{ ["--i" as string]: index }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-line/70 bg-paper-raised lift-card hover:border-accent-strong/60"
    >
      <div className="relative flex h-28 flex-col justify-between overflow-hidden bg-[linear-gradient(135deg,#0b2236_0%,#0f3a52_55%,#0f6f78_100%)] px-7 py-5 text-white">
        <span className="font-mono text-[11px] tracking-wide text-white/70">{entry.sessionCode}</span>
        <span className="text-[15px] font-semibold">{entry.eventLabel}</span>
        <span aria-hidden="true" className="absolute -right-4 -top-6 font-mono text-[88px] font-bold leading-none text-white/[0.07]">
          {entry.date.slice(0, 4)}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-7 pt-5">
      <span className="font-mono text-[11px] text-ink-soft">
        {entry.date}
      </span>
      <h3 className="mt-2 text-[15px] font-semibold leading-snug text-ink">
        {entry.title}
      </h3>
      <p className="mt-1 text-[12.5px] text-ink-soft">
        {entry.speaker} · {entry.affiliation}
      </p>
      <p className="mt-2.5 flex-1 text-[13px] leading-relaxed text-ink-soft">
        {entry.summary[0]}
      </p>
      </div>
    </a>
  );
}
