import { useState } from "react";
import { User } from "lucide-react";
import { SectionHeading } from "../components/SectionHeading";
import { Reveal } from "../components/Reveal";
import { useLanguage } from "../lib/LanguageContext";
import { t, ui } from "../lib/i18n";
import type { Profile } from "../lib/types";

export function About({ profile }: { profile: Profile }) {
  const { lang } = useLanguage();
  const [photoFailed, setPhotoFailed] = useState(false);

  return (
    <section id="about" className="mx-auto max-w-5xl px-6 py-20">
      <SectionHeading eyebrow={t(ui.about.eyebrow, lang)} title={t(ui.about.title, lang)} />

      <div className="grid gap-12 md:grid-cols-[200px_1fr]">
        <Reveal className="flex h-[200px] w-[200px] items-center justify-center overflow-hidden rounded-lg border border-border bg-surface">
          {photoFailed ? (
            <User size={64} className="text-text-muted" strokeWidth={1.25} />
          ) : (
            <img
              src={profile.photo}
              alt={profile.name}
              className="h-full w-full object-cover"
              onError={() => setPhotoFailed(true)}
            />
          )}
        </Reveal>

        <Reveal delayMs={100}>
          <p className="max-w-2xl text-base leading-relaxed text-text-muted">{t(profile.bio, lang)}</p>

          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            <div>
              <p className="mb-2 font-mono text-xs tracking-wide text-accent-signal">
                {t(ui.about.languagesLabel, lang)}
              </p>
              <ul className="space-y-1 text-sm text-text">
                {profile.languages.map((entry) => (
                  <li key={entry.fr}>{t(entry, lang)}</li>
                ))}
              </ul>
            </div>

            <div>
              <p className="mb-2 font-mono text-xs tracking-wide text-accent-signal">
                {t(ui.about.interestsLabel, lang)}
              </p>
              <ul className="space-y-1 text-sm text-text">
                {profile.interests.map((entry) => (
                  <li key={entry.fr}>{t(entry, lang)}</li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
