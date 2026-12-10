"use client";

import { useState } from "react";
import Image from "next/image";
import { Lightbox, type LightboxItem } from "./Lightbox";
import { getUiDictionary } from "@/i18n/ui";
import type { Locale } from "@/i18n/config";
import type { PassengerTrainingBlock } from "@/content/en/experience";

// 여객선 교육 훈련장비: 경력 줄 사이에 끼우지 않고, 경력 아래 따로 장비별 카드로 보여 준다.
// 카드를 누르면 그 장비의 사진·영상만 크게 넘겨 본다.
export function PassengerTraining({
  block,
  locale,
}: {
  block: PassengerTrainingBlock;
  locale: Locale;
}) {
  const ui = getUiDictionary(locale);
  const [open, setOpen] = useState<{ g: number; i: number } | null>(null);

  const groupItems = (g: number): LightboxItem[] =>
    block.groups[g].media.map((m) =>
      m.video
        ? { kind: "video", src: m.video, poster: m.src }
        : { kind: "image", src: m.src },
    );

  return (
    <div id="passenger-training" className="mt-16 rounded-2xl border border-line/70 bg-white/60 p-6 md:p-8">
      <p className="font-mono text-[12px] tracking-wide text-ink-soft">{block.kicker}</p>
      <h3 className="mt-1 text-lg md:text-xl font-semibold tracking-tight text-ink">
        {block.title}
      </h3>
      <p className="mt-2 max-w-[72ch] text-[14px] leading-relaxed text-ink-soft">
        {block.body}
      </p>
      <div className="mt-6 grid gap-x-4 gap-y-6 grid-cols-2 lg:grid-cols-4">
        {block.groups.map((grp, g) => {
          const cover = grp.media[0];
          const hasVideo = grp.media.some((m) => m.video);
          return (
            <button
              key={grp.title}
              type="button"
              onClick={() => setOpen({ g, i: 0 })}
              className="group text-left focus:outline-none"
              aria-label={`${grp.title} — ${ui.evidencePhotos.viewLabel}`}
            >
              <span className="relative block aspect-[16/10] overflow-hidden rounded-xl border border-line/70 bg-ink/5">
                <Image
                  src={cover.src}
                  alt={grp.title}
                  fill
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  className="object-cover transition duration-300 group-hover:scale-[1.03]"
                />
                <span className="absolute bottom-2 right-2 rounded-full bg-black/60 px-2.5 py-1 text-[11.5px] font-medium text-white">
                  {hasVideo ? "▶ " : ""}
                  {grp.media.length}
                </span>
              </span>
              <span className="mt-2.5 block text-[14.5px] font-semibold leading-snug text-ink">
                {grp.title}
              </span>
              <span className="mt-1 block text-[13px] leading-relaxed text-ink-soft">
                {grp.desc}
              </span>
            </button>
          );
        })}
      </div>
      {open !== null && (
        <Lightbox
          items={groupItems(open.g)}
          index={open.i}
          alt={block.groups[open.g].title}
          locale={locale}
          closeLabel={ui.evidencePhotos.closeLabel}
          onChange={(i) => setOpen({ g: open.g, i })}
          onClose={() => setOpen(null)}
        />
      )}
    </div>
  );
}
