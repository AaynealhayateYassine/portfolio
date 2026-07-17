import { Mail, Phone } from "lucide-react";
import { SectionHeading } from "../components/SectionHeading";
import { Reveal } from "../components/Reveal";
import { GithubIcon, LinkedinIcon } from "../components/BrandIcon";
import { useLanguage } from "../lib/LanguageContext";
import { t, ui } from "../lib/i18n";
import type { Profile } from "../lib/types";

export function Contact({ profile }: { profile: Profile }) {
  const { lang } = useLanguage();

  const links = [
    {
      label: t(ui.contact.email, lang),
      value: profile.email,
      href: `mailto:${profile.email}`,
      icon: Mail,
    },
    {
      label: t(ui.contact.phone, lang),
      value: profile.phone,
      href: `tel:${profile.phone.replace(/\s+/g, "")}`,
      icon: Phone,
    },
    {
      label: "GitHub",
      value: profile.github.replace("https://", ""),
      href: profile.github,
      icon: GithubIcon,
    },
    {
      label: "LinkedIn",
      value: profile.linkedin.replace("https://", ""),
      href: profile.linkedin,
      icon: LinkedinIcon,
    },
  ];

  return (
    <section id="contact" className="mx-auto max-w-5xl px-6 py-20">
      <SectionHeading eyebrow={t(ui.contact.eyebrow, lang)} title={t(ui.contact.title, lang)} />

      <p className="mb-8 max-w-xl text-text-muted">{t(ui.contact.intro, lang)}</p>

      <div className="grid gap-3 sm:grid-cols-2">
        {links.map(({ label, value, href, icon: Icon }, i) => (
          <Reveal
            as="a"
            key={label}
            delayMs={Math.min(i * 60, 240)}
            href={href}
            target={href.startsWith("http") ? "_blank" : undefined}
            rel={href.startsWith("http") ? "noreferrer" : undefined}
            className="flex items-center gap-3 rounded-lg border border-border bg-surface px-5 py-4 hover:border-accent-signal/50"
          >
            <Icon size={18} className="shrink-0 text-accent-signal" />
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wide text-text-muted">{label}</p>
              <p className="text-sm text-text">{value}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
