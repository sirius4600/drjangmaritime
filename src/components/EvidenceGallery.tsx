"use client";

import { useState } from "react";
import { Lightbox, type LightboxItem } from "./Lightbox";
import Image from "next/image";
import { getUiDictionary } from "@/i18n/ui";
import type { Locale } from "@/i18n/config";

type GalleryItem = LightboxItem;

export function EvidenceGallery({
  images,
  video,
  alt,
  locale,
}: {
  images: string[];
  video?: { src: string; poster: string };
  alt: string;
  locale: Locale;
}) {
  const ui = getUiDictionary(locale);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const items: GalleryItem[] = [
    ...images.map((src): GalleryItem => ({ kind: "image", src })),
    ...(video ? [{ kind: "video", ...video } as GalleryItem] : []),
  ];


  if (items.length === 0) return null;


  return (
    <>
      <div className="mt-3 grid w-fit grid-cols-2 gap-2">
        {items.map((item, i) => (
          <button
            key={item.src}
            type="button"
            onClick={() => setOpenIndex(i)}
            aria-label={`${alt} — ${
              item.kind === "video"
                ? ui.evidenceVideo.playLabel
                : ui.evidencePhotos.viewLabel
            } ${i + 1}`}
            className="group relative overflow-hidden rounded-lg border border-line/70 transition hover:opacity-80 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong"
          >
            <Image
              src={item.kind === "video" ? item.poster : item.src}
              alt={alt}
              width={200}
              height={140}
              className="h-24 w-32 object-cover"
            />
            {item.kind === "video" && (
              <span className="absolute inset-0 flex items-center justify-center bg-black/25 transition group-hover:bg-black/35">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-ink">
                  <svg
                    viewBox="0 0 24 24"
                    className="ml-0.5 h-3.5 w-3.5"
                    fill="currentColor"
                  >
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </span>
              </span>
            )}
          </button>
        ))}
      </div>

      {openIndex !== null && (
        <Lightbox
          items={items}
          index={openIndex}
          alt={alt}
          locale={locale}
          closeLabel={ui.evidencePhotos.closeLabel}
          onChange={setOpenIndex}
          onClose={() => setOpenIndex(null)}
        />
      )}
    </>
  );
}
