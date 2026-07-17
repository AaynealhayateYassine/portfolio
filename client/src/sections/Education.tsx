import { SectionHeading } from "../components/SectionHeading";
import { Reveal } from "../components/Reveal";
import { useLanguage } from "../lib/LanguageContext";
import { t, ui } from "../lib/i18n";
import type { EducationItem } from "../lib/types";

export function Education({ items }: { items: EducationItem[] }) {
  const { lang } = useLanguage();

  return (
    <section id="education" className="mx-auto max-w-5xl px-6 py-20">
      <SectionHeading eyebrow={t(ui.education.eyebrow, lang)} title={t(ui.education.title, lang)} />

      <Reveal className="divide-y divide-border rounded-lg border border-border bg-surface">
        {items.map((item) => (
          <div key={item.id} className="flex flex-col gap-1 px-5 py-4 sm:flex-row sm:items-baseline sm:justify-between">
            <div>
              <p className="text-sm font-medium text-text">{t(item.program, lang)}</p>
              <p className="text-sm text-text-muted">
                {item.school} · {item.location}
              </p>
            </div>
            <p className="font-mono text-xs text-text-muted">{t(item.period, lang)}</p>
          </div>
        ))}
      </Reveal>
    </section>
  );
}
