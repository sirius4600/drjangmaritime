"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Anchor,
  BookOpen,
  Broadcast,
  Camera,
  Robot,
  Snowflake,
} from "@phosphor-icons/react";
import type { Locale } from "@/i18n/config";
import { Lightbox } from "./Lightbox";

export type ActivityItem = {
  date: string;
  category: string;
  title: string;
  detail: string;
  images: string[];
};

// 사진이 아직 없는 활동: 같은 크기의 표지를 그려 카드 모양을 맞춘다.
type CoverKind = "vts" | "mass" | "arctic" | "academic" | "other";
function coverKind(category: string): CoverKind {
  const c = category.toLowerCase();
  if (c.includes("vts")) return "vts";
  if (c.includes("mass")) return "mass";
  if (/북극|arctic|北極|ártic/.test(c)) return "arctic";
  if (/학술|academ|学術|académ/.test(c)) return "academic";
  return "other";
}

function CoverIcon({ kind, className }: { kind: CoverKind; className: string }) {
  const props = { size: 120, weight: "thin" as const, className };
  switch (kind) {
    case "vts":
      return <Broadcast {...props} />;
    case "mass":
      return <Robot {...props} />;
    case "arctic":
      return <Snowflake {...props} />;
    case "academic":
      return <BookOpen {...props} />;
    default:
      return <Anchor {...props} />;
  }
}

function Cover({ item }: { item: ActivityItem }) {
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[linear-gradient(135deg,#0b2236_0%,#0f3a52_55%,#0f6f78_100%)] p-5 text-white">
      <svg aria-hidden="true" className="absolute inset-0 h-full w-full opacity-[0.12]">
        <defs>
          <pattern id="cover-grid" width="22" height="22" patternUnits="userSpaceOnUse">
            <path d="M22 0H0V22" fill="none" stroke="white" strokeWidth="0.8" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#cover-grid)" />
      </svg>
      <span className="relative inline-flex w-fit items-center gap-1.5 rounded-full bg-white/12 px-2.5 py-1 font-mono text-[10.5px] tracking-wide text-white/85 ring-1 ring-white/20">
        {item.category}
      </span>
      <CoverIcon
        kind={coverKind(item.category)}
        className="absolute -right-3 -bottom-4 text-white/20 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110 group-hover:-rotate-6"
      />
      <p className="relative max-w-[85%] text-[17px] font-semibold leading-snug">{item.title}</p>
    </div>
  );
}

export function ActivityGrid({
  items,
  locale,
  closeLabel,
  moreLabel,
  lessLabel,
  initial = 6,
}: {
  items: ActivityItem[];
  locale: Locale;
  closeLabel: string;
  moreLabel: string;
  lessLabel: string;
  initial?: number;
}) {
  const [open, setOpen] = useState<{ item: number; photo: number } | null>(null);
  const [all, setAll] = useState(false);
  const shown = all ? items : items.slice(0, initial);

  return (
    <>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((item, i) => {
          const hasPhoto = item.images.length > 0;
          const Wrapper = hasPhoto ? "button" : "div";
          return (
            <Wrapper
              key={`${item.date}-${item.title}`}
              {...(hasPhoto ? { type: "button" as const, onClick: () => setOpen({ item: i, photo: 0 }) } : {})}
              data-reveal={i < initial ? true : undefined}
              style={{ ["--i" as string]: i % 3 }}
              className="group lift-card flex flex-col overflow-hidden rounded-2xl border border-line/70 bg-paper-raised text-left hover:border-accent-strong/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-navy">
                {hasPhoto ? (
                  <>
                    <Image
                      src={item.images[0]}
                      alt={item.title}
                      fill
                      sizes="(min-width:1024px) 400px, (min-width:640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
                    />
                    {item.images.length > 1 && (
                      <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-black/55 px-2.5 py-1 text-[11.5px] font-semibold text-white backdrop-blur">
                        <Camera size={13} weight="bold" />
                        {item.images.length}
                      </span>
                    )}
                  </>
                ) : (
                  <Cover item={item} />
                )}
              </div>
              <div className="flex flex-1 flex-col p-6">
                <p className="flex items-center gap-2 font-mono text-[11.5px] text-ink-soft">
                  <span>{item.date}</span>
                  <span className="h-1 w-1 rounded-full bg-line" />
                  <span className="text-accent-strong">{item.category}</span>
                </p>
                <h3 className="mt-2 text-[15.5px] font-semibold leading-snug text-ink">{item.title}</h3>
                <p className="mt-2 line-clamp-3 text-[13.5px] leading-relaxed text-ink-soft">{item.detail}</p>
              </div>
            </Wrapper>
          );
        })}
      </div>

      {items.length > initial && (
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={() => setAll((v) => !v)}
            className="rounded-full border border-line px-6 py-2.5 text-[13.5px] font-semibold text-ink transition-[border-color,color,transform] duration-300 hover:-translate-y-0.5 hover:border-accent-strong hover:text-accent-strong"
          >
            {all ? lessLabel : `${moreLabel} (${items.length - initial})`}
          </button>
        </div>
      )}

      {open !== null && (
        <Lightbox
          items={shown[open.item].images.map((src) => ({ kind: "image" as const, src }))}
          index={open.photo}
          alt={shown[open.item].title}
          locale={locale}
          closeLabel={closeLabel}
          onChange={(p) => setOpen({ item: open.item, photo: p })}
          onClose={() => setOpen(null)}
        />
      )}
    </>
  );
}
