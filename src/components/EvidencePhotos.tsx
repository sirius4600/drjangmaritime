"use client";

import { useState } from "react";
import { Lightbox } from "./Lightbox";
import Image from "next/image";
import { getUiDictionary } from "@/i18n/ui";
import type { Locale } from "@/i18n/config";

export function EvidencePhotos({
  images,
  alt,
  locale,
}: {
  images: string[];
  alt: string;
  locale: Locale;
}) {
  const ui = getUiDictionary(locale);
  const [openIndex, setOpenIndex] = useState<number | null>(null);


  if (images.length === 0) return null;

  return (
    <>
      <div className="mt-3 flex flex-wrap gap-2">
        {images.map((src, i) => (
          <button
            key={src}
            type="button"
            onClick={() => setOpenIndex(i)}
            aria-label={`${alt} — ${ui.evidencePhotos.viewLabel} ${i + 1}`}
            className="overflow-hidden rounded-lg border border-line/70 transition hover:opacity-80 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong"
          >
            <Image
              src={src}
              alt={alt}
              width={200}
              height={140}
              className="h-24 w-32 object-cover"
            />
          </button>
        ))}
      </div>

      {openIndex !== null && (
        <Lightbox
          items={images.map((src) => ({ kind: "image" as const, src }))}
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
