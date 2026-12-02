import {
  Anchor,
  Broadcast,
  Brain,
  Globe,
  GraduationCap,
  Robot,
  Scales,
  Boat,
} from "@phosphor-icons/react/dist/ssr";
import { getContent } from "@/content";

const ICONS: Record<string, typeof Anchor> = {
  "maritime-safety": Anchor,
  vts: Broadcast,
  mass: Robot,
  "maritime-ai": Brain,
  "imo-policy": Scales,
  education: GraduationCap,
  "passenger-ship": Boat,
  international: Globe,
};
import type { Locale } from "@/i18n/config";
import { getUiDictionary } from "@/i18n/ui";
import { Container } from "./Container";

export function Expertise({ locale }: { locale: Locale }) {
  const ui = getUiDictionary(locale);
  const { expertiseAreas } = getContent(locale);

  return (
    <section className="py-20 md:py-28">
      <Container>
        <h2 data-reveal className="text-2xl md:text-3xl font-semibold tracking-tight text-ink">
          {ui.expertise.heading}
        </h2>

        <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {expertiseAreas.map((area, i) => {
            const Icon = ICONS[area.slug] ?? Anchor;
            return (
              <div
                key={area.slug}
                data-reveal
                style={{ ["--i" as string]: i % 4 }}
                className="group lift-card flex items-center gap-4 rounded-2xl border border-line/70 bg-paper-raised p-5 hover:border-accent-strong/60"
              >
                <span className="icon-tile h-11 w-11">
                  <Icon size={22} weight="duotone" />
                </span>
                <p className="text-[14.5px] font-semibold leading-snug text-ink">{area.name}</p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
