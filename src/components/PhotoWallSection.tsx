import { getContent } from "@/content";
import type { Locale } from "@/i18n/config";
import { getUiDictionary } from "@/i18n/ui";
import { sortDailyLogByDateDesc } from "@/lib/dailyLog";
import { PhotoWall, type WallPhoto } from "./PhotoWall";

const COPY: Record<Locale, { heading: string; sub: string }> = {
  ko: { heading: "바다 현장에서, 사람들과 함께", sub: "교육장과 관제센터, 심사장과 국제회의까지. 최근 활동 현장을 사진으로 모았습니다. 누르면 크게 볼 수 있습니다." },
  en: { heading: "In the field, alongside the people of the sea", sub: "Classrooms, VTS centres, competition halls and international meetings: recent activities in photos. Tap any photo to enlarge it." },
  ja: { heading: "海の現場で、人々と共に", sub: "教育の場、管制センター、審査会場、国際会議まで。最近の活動現場を写真でまとめました。押すと大きく見られます。" },
  es: { heading: "En el terreno, junto a la gente del mar", sub: "Aulas, centros VTS, concursos y reuniones internacionales: actividades recientes en fotos. Toque una foto para ampliarla." },
};

// Daily Log 과 주요 활동에 이미 공개한 사진만 모은다(새 사진을 공개하지 않는다).
export function PhotoWallSection({ locale }: { locale: Locale }) {
  const ui = getUiDictionary(locale);
  const { dailyLogEntries, impactTimeline } = getContent(locale);
  const seen = new Set<string>();
  const photos: WallPhoto[] = [];
  const add = (src: string | undefined, caption: string, date: string) => {
    if (!src || !src.startsWith("/images/evidence/") || seen.has(src)) return;
    seen.add(src);
    photos.push({ src, caption, date });
  };
  for (const e of sortDailyLogByDateDesc(dailyLogEntries)) {
    (e.images ?? []).slice(0, 2).forEach((src) => add(src, e.title, e.date));
    if (photos.length >= 14) break;
  }
  for (const e of impactTimeline) {
    if (photos.length >= 20) break;
    add(e.images?.[0], e.title, e.date);
  }

  return (
    <PhotoWall
      photos={photos}
      heading={COPY[locale].heading}
      sub={COPY[locale].sub}
      locale={locale}
      closeLabel={ui.evidencePhotos.closeLabel}
    />
  );
}
