"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { CaretLeft, CaretRight, X } from "@phosphor-icons/react";
import type { Locale } from "@/i18n/config";

export type LightboxItem =
  | { kind: "image"; src: string }
  | { kind: "video"; src: string; poster: string };

const NAV_LABELS: Record<Locale, [string, string]> = {
  ko: ["이전 사진", "다음 사진"],
  en: ["Previous photo", "Next photo"],
  ja: ["前の写真", "次の写真"],
  es: ["Foto anterior", "Foto siguiente"],
};

// 사진 크게 보기: 열린 채로 옆 사진으로 넘어간다.
// - 좌우 화살표 버튼, 키보드 ←/→, 휴대폰은 옆으로 밀기(스와이프)
// - 사진을 누르면 다음 사진, 바깥(어두운 곳)이나 ✕·Esc 는 닫기
export function Lightbox({
  items,
  index,
  alt,
  locale,
  closeLabel,
  onChange,
  onClose,
}: {
  items: LightboxItem[];
  index: number;
  alt: string;
  locale: Locale;
  closeLabel: string;
  onChange: (i: number) => void;
  onClose: () => void;
}) {
  const n = items.length;
  const [dir, setDir] = useState<1 | -1>(1);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const [prevLabel, nextLabel] = NAV_LABELS[locale];

  const go = useCallback(
    (step: 1 | -1) => {
      if (n < 2) return;
      setDir(step);
      onChange((index + step + n) % n);
    },
    [index, n, onChange],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [go, onClose]);

  const item = items[index];
  const neighbors = n > 1 ? [...new Set([(index + 1) % n, (index - 1 + n) % n])].filter((i) => i !== index).map((i) => items[i]) : [];

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm motion-safe:animate-[lb-fade_0.25s_ease-out] sm:p-6"
      onClick={onClose}
      onTouchStart={(e) => {
        touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      }}
      onTouchEnd={(e) => {
        const t = touch.current;
        touch.current = null;
        if (!t) return;
        const dx = e.changedTouches[0].clientX - t.x;
        const dy = e.changedTouches[0].clientY - t.y;
        if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? 1 : -1);
      }}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label={closeLabel}
        className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/25 sm:right-6 sm:top-6"
      >
        <X size={22} weight="bold" />
      </button>

      {n > 1 && (
        <span className="absolute left-1/2 top-6 -translate-x-1/2 rounded-full bg-white/10 px-3 py-1 font-mono text-[13px] text-white/90">
          {index + 1} / {n}
        </span>
      )}

      {n > 1 && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            go(-1);
          }}
          aria-label={prevLabel}
          className="absolute left-2 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/25 sm:left-6 sm:h-14 sm:w-14"
        >
          <CaretLeft size={28} weight="bold" />
        </button>
      )}

      <div
        key={item.src}
        className={
          dir === 1
            ? "motion-safe:animate-[lb-from-right_0.35s_cubic-bezier(0.22,1,0.36,1)]"
            : "motion-safe:animate-[lb-from-left_0.35s_cubic-bezier(0.22,1,0.36,1)]"
        }
      >
        {item.kind === "video" ? (
          <video
            src={item.src}
            poster={item.poster}
            controls
            autoPlay
            playsInline
            className="max-h-[82vh] w-auto max-w-[86vw] rounded-lg"
            onClick={(e) => e.stopPropagation()}
          />
        ) : (
          <Image
            src={item.src}
            alt={alt}
            width={1600}
            height={1200}
            priority
            className={`max-h-[82vh] w-auto max-w-[86vw] select-none rounded-lg object-contain ${n > 1 ? "cursor-pointer" : ""}`}
            onClick={(e) => {
              e.stopPropagation();
              go(1);
            }}
            draggable={false}
          />
        )}
      </div>

      {n > 1 && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            go(1);
          }}
          aria-label={nextLabel}
          className="absolute right-2 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/25 sm:right-6 sm:h-14 sm:w-14"
        >
          <CaretRight size={28} weight="bold" />
        </button>
      )}

      {n > 1 && (
        <div className="absolute bottom-5 flex gap-2">
          {items.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setDir(i > index ? 1 : -1);
                onChange(i);
              }}
              aria-label={`${i + 1} / ${n}`}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                i === index ? "w-6 bg-white" : "w-2.5 bg-white/40 hover:bg-white/70"
              }`}
            />
          ))}
        </div>
      )}

      {/* 옆 사진 미리 불러오기: 넘길 때 바로 뜨도록 */}
      <div className="hidden" aria-hidden="true">
        {neighbors
          .filter((x) => x.kind === "image")
          .map((x) => (
            <Image key={x.src} src={x.src} alt="" width={1600} height={1200} loading="eager" />
          ))}
      </div>
    </div>
  );
}
