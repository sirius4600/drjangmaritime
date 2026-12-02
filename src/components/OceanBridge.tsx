import { Broadcast, Compass, Lifebuoy, UsersThree } from "@phosphor-icons/react/dist/ssr";
import { getContent } from "@/content";

const ICONS = [Broadcast, Compass, Lifebuoy, UsersThree];
import type { Locale } from "@/i18n/config";
import { getUiDictionary } from "@/i18n/ui";
import { Container } from "./Container";

export function OceanBridge({ locale }: { locale: Locale }) {
  const ui = getUiDictionary(locale);
  const { oceanBridgeTracks } = getContent(locale);

  return (
    <section id="ocean-bridge" className="bg-paper-raised py-20 md:py-28">
      <Container>
        <div className="max-w-2xl">
          <h2 data-reveal className="text-2xl md:text-3xl font-semibold tracking-tight text-ink">
            {ui.oceanBridge.heading}
          </h2>
          <p data-reveal style={{ ["--i" as string]: 1 }} className="mt-4 text-[15px] leading-relaxed text-ink-soft">
            {ui.oceanBridge.body}
          </p>
        </div>

        <div className="mt-10 -mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-2 md:mx-0 md:grid md:grid-cols-4 md:overflow-visible md:px-0">
          {oceanBridgeTracks.map((track, i) => {
            const Icon = ICONS[i % ICONS.length];
            return (
            <div
              key={track.title}
              data-reveal
              style={{ ["--i" as string]: i }}
              className="group lift-card w-[78%] shrink-0 snap-start rounded-2xl border border-line/70 bg-paper p-6 hover:border-accent-strong/60 sm:w-[45%] md:w-auto"
            >
              <span className="icon-tile h-11 w-11">
                <Icon size={22} weight="duotone" />
              </span>
              <h3 className="mt-5 text-[15px] font-semibold text-ink">
                {track.title}
              </h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-ink-soft">
                {track.description}
              </p>
            </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
