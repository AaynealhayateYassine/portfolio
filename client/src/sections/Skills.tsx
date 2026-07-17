import { SectionHeading } from "../components/SectionHeading";
import { Reveal } from "../components/Reveal";
import { useLanguage } from "../lib/LanguageContext";
import { t, ui } from "../lib/i18n";
import type { SkillGroup } from "../lib/types";

export function Skills({ groups }: { groups: SkillGroup[] }) {
  const { lang } = useLanguage();

  return (
    <section id="skills" className="mx-auto max-w-5xl px-6 py-20">
      <SectionHeading eyebrow={t(ui.skills.eyebrow, lang)} title={t(ui.skills.title, lang)} />

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {groups.map((group, i) => (
          <Reveal
            key={group.id}
            delayMs={Math.min(i * 60, 240)}
            className="rounded-lg border border-border bg-surface p-5"
          >
            <p className="mb-3 font-mono text-xs tracking-wide text-accent-signal">{t(group.category, lang)}</p>
            <div className="flex flex-wrap gap-1.5">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="rounded border border-border px-2 py-1 text-xs text-text-muted"
                >
                  {item}
                </span>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
