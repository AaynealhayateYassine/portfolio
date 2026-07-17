import { DiffBlock } from "../components/DiffBlock";
import { Reveal } from "../components/Reveal";
import { useLanguage } from "../lib/LanguageContext";
import { t, ui } from "../lib/i18n";
import type { Profile } from "../lib/types";

export function Hero({ profile }: { profile: Profile }) {
  const { lang } = useLanguage();

  return (
    <section id="top" className="mx-auto flex max-w-5xl flex-col gap-12 px-6 pb-20 pt-16 lg:flex-row lg:items-center lg:pt-24">
      <Reveal className="flex-1">
        <p className="mb-4 font-mono text-xs tracking-wide text-text-muted">
          {t(ui.hero.eyebrow, lang)}
        </p>
        <h1 className="text-4xl font-semibold leading-tight text-text sm:text-5xl">
          {profile.name}
        </h1>
        <p className="mt-4 max-w-md text-lg text-text-muted">{t(profile.title, lang)}</p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="#projects"
            className="rounded-md bg-accent-copper px-5 py-2.5 text-sm font-medium text-bg transition-colors hover:bg-accent-copper-hover"
          >
            {t(ui.hero.cta, lang)}
          </a>
          <a
            href="#contact"
            className="rounded-md border border-border px-5 py-2.5 text-sm font-medium text-text transition-colors hover:border-accent-signal hover:text-accent-signal"
          >
            {t(ui.hero.contactCta, lang)}
          </a>
        </div>
      </Reveal>

      <Reveal delayMs={150} className="flex flex-1 justify-center lg:justify-end">
        <DiffBlock removed={profile.diff.removed} added={profile.diff.added} />
      </Reveal>
    </section>
  );
}
