import { useMemo, useState } from "react";
import { ExternalLink, Lock } from "lucide-react";
import { SectionHeading } from "../components/SectionHeading";
import { Reveal } from "../components/Reveal";
import { Tag } from "../components/Tag";
import { GithubIcon } from "../components/BrandIcon";
import { ClientSites } from "./ClientSites";
import { useLanguage } from "../lib/LanguageContext";
import { t, ui } from "../lib/i18n";
import type { ProjectItem, WordPressProject } from "../lib/types";

export function Projects({ items, wordpressItems }: { items: ProjectItem[]; wordpressItems: WordPressProject[] }) {
  const { lang } = useLanguage();
  const [activeTag, setActiveTag] = useState<string | null>(null);

  const allTags = useMemo(() => {
    const set = new Set<string>();
    items.forEach((p) => p.tags.forEach((tag) => set.add(tag)));
    return Array.from(set).sort();
  }, [items]);

  const filtered = activeTag ? items.filter((p) => p.tags.includes(activeTag)) : items;

  return (
    <section id="projects" className="mx-auto max-w-5xl px-6 py-20">
      <SectionHeading eyebrow={t(ui.projects.eyebrow, lang)} title={t(ui.projects.title, lang)} />

      <div className="mb-8 flex flex-wrap gap-2">
        <Tag active={activeTag === null} onClick={() => setActiveTag(null)}>
          {t(ui.projects.all, lang)}
        </Tag>
        {allTags.map((tag) => (
          <Tag key={tag} active={activeTag === tag} onClick={() => setActiveTag(tag === activeTag ? null : tag)}>
            {tag}
          </Tag>
        ))}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        {filtered.map((project, i) => (
          <Reveal
            as="article"
            key={project.id}
            delayMs={Math.min(i * 60, 240)}
            className="flex flex-col rounded-lg border border-border bg-surface p-6 hover:border-accent-signal/40"
          >
            <div className="mb-2 flex flex-wrap gap-1.5">
              {project.tags.map((tag) => (
                <span key={tag} className="font-mono text-[11px] text-accent-signal">
                  {tag}
                </span>
              ))}
            </div>

            <h3 className="text-lg font-semibold text-text">{t(project.title, lang)}</h3>
            {t(project.context, lang) && (
              <p className="mt-0.5 font-mono text-xs text-text-muted">{t(project.context, lang)}</p>
            )}

            <p className="mt-3 text-sm text-text-muted">{t(project.summary, lang)}</p>

            <ul className="mt-3 space-y-1">
              {project.points.map((point) => (
                <li key={point.fr} className="text-sm leading-relaxed text-text-muted">
                  <span className="mr-1.5 text-accent-copper">·</span>
                  {t(point, lang)}
                </li>
              ))}
            </ul>

            <div className="mt-5 flex items-center gap-4 border-t border-border pt-4 font-mono text-xs">
              {project.links.repo ? (
                <a
                  href={project.links.repo}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 text-text-muted hover:text-accent-signal"
                >
                  <GithubIcon size={14} /> {t(ui.projects.repo, lang)}
                </a>
              ) : null}
              {project.links.demo ? (
                <a
                  href={project.links.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 text-text-muted hover:text-accent-signal"
                >
                  <ExternalLink size={14} /> {t(ui.projects.demo, lang)}
                </a>
              ) : null}
              {!project.links.repo && !project.links.demo && (
                <span className="flex items-center gap-1.5 text-text-muted/70">
                  <Lock size={14} /> {t(ui.projects.noLink, lang)}
                </span>
              )}
            </div>
          </Reveal>
        ))}
      </div>

      <ClientSites items={wordpressItems} />
    </section>
  );
}
