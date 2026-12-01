"use client";

import { useState } from "react";
import Image from "next/image";
import type { Locale } from "@/i18n/config";
import { Lightbox } from "./Lightbox";

export type WallPhoto = { src: string; caption: string; date: string };

// 현장 사진 벽: 두 줄이 서로 반대 방향으로 천천히 흐른다. 손을 올리면 멈추고, 누르면 크게 본다.
export function PhotoWall({
  photos,
  heading,
  sub,
  locale,
  closeLabel,
}: {
  photos: WallPhoto[];
  heading: string;
  sub: string;
  locale: Locale;
  closeLabel: string;
}) {
  const [open, setOpen] = useState<number | null>(null);
  if (photos.length < 4) return null;
  const half = Math.ceil(photos.length / 2);
  const rows = [photos.slice(0, half), photos.slice(half)];

  return (
    <section className="relative overflow-hidden bg-navy py-20 md:py-28">
      <div className="mx-auto mb-12 max-w-7xl px-6 md:px-10">
        <p data-reveal className="font-mono text-[12px] tracking-[0.3em] text-accent">
          FIELD · 현장
        </p>
        <h2 data-reveal style={{ ["--i" as string]: 1 }} className="mt-3 text-3xl font-semibold tracking-tight text-paper-on-navy md:text-5xl">
          {heading}
        </h2>
        <p data-reveal style={{ ["--i" as string]: 2 }} className="mt-4 max-w-[52ch] text-[15px] leading-relaxed text-ink-soft-on-navy">
          {sub}
        </p>
      </div>

      <div className="photo-wall space-y-4">
        {rows.map((row, r) => (
          <div key={r} className="flex w-max gap-4 photo-row" data-dir={r === 0 ? "left" : "right"}>
            {[...row, ...row].map((p, i) => {
              const idx = r * half + (i % row.length);
              return (
                <button
                  key={`${p.src}-${i}`}
                  type="button"
                  onClick={() => setOpen(idx)}
                  aria-hidden={i >= row.length ? true : undefined}
                  tabIndex={i >= row.length ? -1 : 0}
                  className="group relative h-48 w-72 shrink-0 overflow-hidden rounded-2xl ring-1 ring-white/10 md:h-60 md:w-[22rem]"
                >
                  <Image
                    src={p.src}
                    alt={p.caption}
                    fill
                    sizes="352px"
                    className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                  />
                  <span className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,9,14,0)_45%,rgba(5,9,14,0.85)_100%)]" />
                  <span className="absolute inset-x-0 bottom-0 p-4 text-left">
                    <span className="block font-mono text-[11px] tracking-wide text-accent">{p.date}</span>
                    <span className="mt-1 line-clamp-2 block text-[14px] font-semibold leading-snug text-white">
                      {p.caption}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        ))}
      </div>

      {open !== null && (
        <Lightbox
          items={photos.map((p) => ({ kind: "image" as const, src: p.src }))}
          index={open}
          alt={photos[open].caption}
          locale={locale}
          closeLabel={closeLabel}
          onChange={setOpen}
          onClose={() => setOpen(null)}
        />
      )}
    </section>
  );
}
