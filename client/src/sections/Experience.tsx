import { SectionHeading } from "../components/SectionHeading";
import { Reveal } from "../components/Reveal";
import { useLanguage } from "../lib/LanguageContext";
import { t, ui } from "../lib/i18n";
import type { ExperienceItem } from "../lib/types";

export function Experience({ items }: { items: ExperienceItem[] }) {
  const { lang } = useLanguage();

  return (
    <section id="experience" className="mx-auto max-w-5xl px-6 py-20">
      <SectionHeading eyebrow={t(ui.experience.eyebrow, lang)} title={t(ui.experience.title, lang)} />

      <ol className="relative border-l border-border pl-8">
        {items.map((item, i) => (
          <li key={item.id} className="mb-12 last:mb-0">
            {/* Kept outside Reveal: a transform on this element would make it the
                containing block for the absolutely positioned dot below, breaking
                its alignment against the timeline rule on the <ol>. */}
            <span
              className={`absolute -left-[7px] mt-1.5 h-3 w-3 rounded-full border-2 border-bg ${
                item.current ? "bg-accent-copper" : "bg-text-muted"
              }`}
              aria-hidden="true"
            />

            <Reveal delayMs={Math.min(i * 80, 320)}>
              <div className="mb-1 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h3 className="text-lg font-semibold text-text">{t(item.role, lang)}</h3>
                <span className="text-sm text-accent-signal">{item.company}</span>
                {item.current && (
                  <span className="rounded-full border border-accent-copper/40 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wide text-accent-copper">
                    {t(ui.experience.current, lang)}
                  </span>
                )}
              </div>

              <p className="mb-3 font-mono text-xs text-text-muted">
                {t(item.period, lang)} · {item.location}
              </p>

              <ul className="space-y-1.5">
                {item.points.map((point) => (
                  <li key={point.fr} className="text-sm leading-relaxed text-text-muted">
                    <span className="text-text">{t(point, lang)}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
