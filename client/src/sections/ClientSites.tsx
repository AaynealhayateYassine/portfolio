import { ExternalLink } from "lucide-react";
import { Reveal } from "../components/Reveal";
import { useLanguage } from "../lib/LanguageContext";
import { t, ui } from "../lib/i18n";
import type { WordPressProject } from "../lib/types";

export function ClientSites({ items }: { items: WordPressProject[] }) {
  const { lang } = useLanguage();

  return (
    <div className="mt-16 border-t border-border pt-14">
      <Reveal>
        <p className="mb-2 font-mono text-xs tracking-wide text-accent-copper">
          {t(ui.clientSites.eyebrow, lang)}
        </p>
        <h3 className="text-xl font-semibold text-text sm:text-2xl">{t(ui.clientSites.title, lang)}</h3>
        <p className="mt-2 max-w-xl text-sm text-text-muted">{t(ui.clientSites.intro, lang)}</p>
      </Reveal>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((site, i) => (
          <Reveal
            as="a"
            key={site.id}
            delayMs={Math.min(i * 60, 240)}
            href={site.url}
            target="_blank"
            rel="noreferrer"
            className="group flex flex-col overflow-hidden rounded-lg border border-border bg-surface hover:border-accent-copper/50"
          >
            <div className="aspect-video w-full overflow-hidden bg-bg">
              <img
                src={site.screenshot}
                alt={t(site.title, lang)}
                loading="lazy"
                className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </div>

            <div className="flex flex-1 flex-col p-5">
              <div className="mb-1.5 flex flex-wrap gap-1.5">
                {site.tags.map((tag) => (
                  <span key={tag} className="font-mono text-[11px] text-accent-copper">
                    {tag}
                  </span>
                ))}
              </div>

              <h4 className="font-semibold text-text">{t(site.title, lang)}</h4>
              <p className="mt-2 flex-1 text-sm text-text-muted">{t(site.summary, lang)}</p>

              <span className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs text-accent-signal">
                <ExternalLink size={13} /> {t(ui.clientSites.visit, lang)}
              </span>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
