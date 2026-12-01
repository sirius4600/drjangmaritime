import { Container } from "./Container";
import type { Locale } from "@/i18n/config";
import { getUiDictionary } from "@/i18n/ui";

// 칸마다 살아 움직이는 벤토 소개: 지식(문서가 쌓임) · 인텔리전스(레이더) · 연결(관계망)
function KnowledgeArt() {
  return (
    <svg viewBox="0 0 240 150" className="h-full w-full" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i} className="bento-line" style={{ ["--i" as string]: i }}>
          <rect x="28" y={22 + i * 24} width="10" height="10" rx="3" fill="var(--accent)" opacity="0.9" />
          <rect x="48" y={24 + i * 24} width={150 - (i % 3) * 34} height="6" rx="3" fill="currentColor" opacity="0.28" />
        </g>
      ))}
    </svg>
  );
}

function RadarArt() {
  return (
    <svg viewBox="0 0 200 200" className="h-full w-full" aria-hidden="true">
      {[30, 55, 80].map((r) => (
        <circle key={r} cx="100" cy="100" r={r} fill="none" stroke="currentColor" strokeOpacity="0.18" />
      ))}
      <path d="M100 20 V180 M20 100 H180" stroke="currentColor" strokeOpacity="0.12" />
      <g className="bento-sweep" style={{ transformOrigin: "100px 100px" }}>
        <path d="M100 100 L100 20 A80 80 0 0 1 169 60 Z" fill="url(#sweep)" />
      </g>
      <defs>
        <linearGradient id="sweep" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--accent)" stopOpacity="0.55" />
          <stop offset="1" stopColor="var(--accent)" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[
        [135, 62, 0],
        [62, 128, 1.4],
        [150, 140, 2.6],
        [78, 58, 3.5],
      ].map(([x, y, d], i) => (
        <circle key={i} cx={x} cy={y} r="4.5" fill="var(--accent)" className="bento-blip" style={{ animationDelay: `${d}s` }} />
      ))}
    </svg>
  );
}

function NetworkArt() {
  const nodes = [
    [40, 40],
    [120, 28],
    [200, 52],
    [70, 110],
    [160, 118],
    [230, 130],
  ];
  const links = [
    [0, 1],
    [1, 2],
    [0, 3],
    [1, 4],
    [3, 4],
    [2, 5],
    [4, 5],
  ];
  return (
    <svg viewBox="0 0 270 160" className="h-full w-full" aria-hidden="true">
      {links.map(([a, b], i) => (
        <line
          key={i}
          x1={nodes[a][0]}
          y1={nodes[a][1]}
          x2={nodes[b][0]}
          y2={nodes[b][1]}
          stroke="var(--accent)"
          strokeWidth="1.6"
          className="bento-link"
          style={{ ["--i" as string]: i }}
        />
      ))}
      {nodes.map(([x, y], i) => (
        <g key={i} className="bento-node" style={{ ["--i" as string]: i, transformOrigin: `${x}px ${y}px` }}>
          <circle cx={x} cy={y} r="11" fill="var(--accent)" opacity="0.16" />
          <circle cx={x} cy={y} r="5.5" fill="var(--accent)" />
        </g>
      ))}
    </svg>
  );
}

const ART = [KnowledgeArt, RadarArt, NetworkArt];

export function WhyThisSite({ locale }: { locale: Locale }) {
  const ui = getUiDictionary(locale);
  const pillars = ui.whyThisSite.pillars;

  return (
    <section id="intelligence" className="py-20 md:py-28">
      <Container>
        <div className="grid gap-4 lg:grid-cols-3 lg:grid-rows-[auto_auto]">
          <div data-reveal className="flex flex-col justify-between rounded-3xl bg-ink p-8 text-paper md:p-10 lg:col-span-2">
            <p className="font-mono text-[12px] tracking-[0.3em] text-accent">WHY THIS PLATFORM</p>
            <div>
              <h2 className="mt-10 text-3xl font-semibold leading-[1.15] tracking-tight md:text-5xl">
                {ui.whyThisSite.heading}
              </h2>
              <p className="mt-5 max-w-[56ch] text-[15px] leading-relaxed opacity-75">{ui.whyThisSite.body}</p>
            </div>
          </div>

          {pillars.map((pillar, i) => {
            const Art = ART[i];
            const dark = i === 1;
            return (
              <div
                key={pillar.title}
                data-reveal
                style={{ ["--i" as string]: i + 1 }}
                className={`group lift-card relative flex min-h-[300px] flex-col overflow-hidden rounded-3xl p-7 ${
                  dark ? "bg-navy text-paper-on-navy" : "border border-line/70 bg-paper-raised text-ink"
                } ${i === 2 ? "lg:col-span-2" : ""}`}
              >
                <div className="flex items-start justify-between">
                  <span className="font-mono text-5xl font-semibold tracking-tight text-accent/90">0{i + 1}</span>
                </div>
                <div className={`my-5 h-32 md:h-36 ${dark ? "text-paper-on-navy" : "text-ink"}`}>
                  <Art />
                </div>
                <h3 className="text-lg font-semibold">{pillar.title}</h3>
                <p className={`mt-1.5 text-[14px] leading-relaxed ${dark ? "text-ink-soft-on-navy" : "text-ink-soft"}`}>
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
