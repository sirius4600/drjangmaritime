// 큰 글자 띠: 두 줄이 서로 반대로 흐른다(속 빈 글자 + 꽉 찬 글자).
const WORDS = ["MARITIME SAFETY", "VTS", "MASS", "IMO", "IALA", "MARITIME AI", "ARCTIC ROUTE", "HUMAN FACTORS"];

export function Marquee() {
  const row = (outline: boolean) => (
    <div className="flex shrink-0 items-center gap-10 pr-10">
      {WORDS.map((w) => (
        <span key={w} className="flex items-center gap-10 whitespace-nowrap">
          <span className={outline ? "marquee-outline" : "marquee-solid"}>{w}</span>
          <span aria-hidden="true" className="h-3 w-3 rotate-45 rounded-[3px] bg-accent md:h-4 md:w-4" />
        </span>
      ))}
    </div>
  );
  return (
    <section aria-hidden="true" className="relative overflow-hidden border-y border-line/70 bg-paper py-6 md:py-8">
      <div className="marquee-track flex w-max" data-dir="left">
        {row(false)}
        {row(false)}
      </div>
      <div className="marquee-track mt-2 flex w-max md:mt-3" data-dir="right">
        {row(true)}
        {row(true)}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-[linear-gradient(90deg,var(--paper),transparent)] md:w-40" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-[linear-gradient(270deg,var(--paper),transparent)] md:w-40" />
    </section>
  );
}
