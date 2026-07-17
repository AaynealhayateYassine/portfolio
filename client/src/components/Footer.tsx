import { useLanguage } from "../lib/LanguageContext";
import { t, ui } from "../lib/i18n";

export function Footer({ name }: { name: string }) {
  const { lang } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border px-6 py-8">
      <p className="mx-auto max-w-5xl font-mono text-xs text-text-muted">
        © {year} {name} — {t(ui.footer.built, lang)} {name.split(" ")[0]}
      </p>
    </footer>
  );
}
