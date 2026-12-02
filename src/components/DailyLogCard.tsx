import Image from "next/image";
import type { DailyLogEntry } from "@/content/en/dailyLog";
import type { Locale } from "@/i18n/config";

export function DailyLogCard({
  entry,
  locale,
  index = 0,
}: {
  entry: DailyLogEntry;
  locale: Locale;
  index?: number;
}) {
  // 사진이 없으면 관련 기사 그림(포스터 등)으로 채워 카드 모양을 맞춘다
  const thumbnail = entry.images?.[0] ?? entry.articles?.find((x) => x.image)?.image ?? entry.video?.poster;

  return (
    <a
      href={`/${locale}/log#${entry.id}`}
      data-reveal
      style={{ ["--i" as string]: index }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-line/70 bg-paper-raised lift-card hover:border-accent-strong/60"
    >
      {thumbnail && (
        <div className="aspect-[16/10] w-full overflow-hidden">
          <Image
            src={thumbnail}
            alt={entry.title}
            width={640}
            height={400}
            className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
          />
        </div>
      )}
      <div className="flex flex-1 flex-col p-7">
        <span className="font-mono text-[11px] text-ink-soft">{entry.date}</span>
        <h3 className="mt-2 text-[15px] font-semibold leading-snug text-ink">
          {entry.title}
        </h3>
        <p className="mt-2.5 flex-1 text-[13px] leading-relaxed text-ink-soft">
          {entry.excerpt}
        </p>
      </div>
    </a>
  );
}
