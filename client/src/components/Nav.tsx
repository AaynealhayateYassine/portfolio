import { useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useLanguage } from "../lib/LanguageContext";
import { useTheme } from "../lib/ThemeContext";
import { t, ui, langLabel } from "../lib/i18n";
import type { Lang } from "../lib/types";

const links: { href: string; label: (typeof ui.nav)[keyof typeof ui.nav] }[] = [
  { href: "#about", label: ui.nav.about },
  { href: "#experience", label: ui.nav.experience },
  { href: "#projects", label: ui.nav.projects },
  { href: "#skills", label: ui.nav.skills },
  { href: "#education", label: ui.nav.education },
  { href: "#contact", label: ui.nav.contact },
];

export function Nav({ name }: { name: string }) {
  const { lang, setLang } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const firstName = name.split(" ")[0];

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-bg/85 backdrop-blur">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <a href="#top" className="font-mono text-sm font-medium text-text hover:text-accent-signal">
          {firstName}<span className="text-accent-copper">.</span>dev
        </a>

        <ul className="hidden items-center gap-6 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm text-text-muted transition-colors hover:text-text"
              >
                {t(link.label, lang)}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
          <LangToggle lang={lang} setLang={setLang} />
          <button
            type="button"
            className="text-text md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {open && (
        <ul className="flex flex-col gap-1 border-t border-border px-6 py-3 md:hidden">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="block py-2 text-sm text-text-muted hover:text-text"
              >
                {t(link.label, lang)}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}

function ThemeToggle({ theme, toggleTheme }: { theme: "light" | "dark"; toggleTheme: () => void }) {
  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="flex h-[26px] w-[26px] items-center justify-center rounded border border-border text-text-muted transition-colors hover:border-accent-signal hover:text-accent-signal"
      aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
    >
      {theme === "dark" ? <Sun size={14} /> : <Moon size={14} />}
    </button>
  );
}

function LangToggle({ lang, setLang }: { lang: Lang; setLang: (l: Lang) => void }) {
  const other: Lang = lang === "fr" ? "en" : "fr";
  return (
    <button
      type="button"
      onClick={() => setLang(other)}
      className="rounded border border-border px-2.5 py-1 font-mono text-xs text-text-muted transition-colors hover:border-accent-signal hover:text-accent-signal"
      aria-label={`Switch language to ${langLabel[other]}`}
    >
      {langLabel[lang]}
    </button>
  );
}
