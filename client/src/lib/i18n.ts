import type { Lang } from "./types";

export const ui = {
  nav: {
    about: { fr: "À propos", en: "About" },
    experience: { fr: "Expérience", en: "Experience" },
    projects: { fr: "Projets", en: "Projects" },
    skills: { fr: "Compétences", en: "Skills" },
    education: { fr: "Formation", en: "Education" },
    contact: { fr: "Contact", en: "Contact" },
  },
  hero: {
    eyebrow: { fr: "développeur full stack · casablanca", en: "full stack developer · casablanca" },
    cta: { fr: "Voir les projets", en: "View projects" },
    contactCta: { fr: "Me contacter", en: "Get in touch" },
  },
  about: {
    eyebrow: { fr: "// à-propos", en: "// about" },
    title: { fr: "À propos", en: "About" },
    interestsLabel: { fr: "Centres d'intérêt", en: "Interests" },
    languagesLabel: { fr: "Langues", en: "Languages" },
  },
  experience: {
    eyebrow: { fr: "// parcours", en: "// timeline" },
    title: { fr: "Expérience", en: "Experience" },
    current: { fr: "actuel", en: "current" },
  },
  projects: {
    eyebrow: { fr: "// réalisations", en: "// selected work" },
    title: { fr: "Projets", en: "Projects" },
    all: { fr: "Tous", en: "All" },
    repo: { fr: "Code", en: "Code" },
    demo: { fr: "Démo", en: "Demo" },
    noLink: { fr: "Projet privé (entreprise)", en: "Private project (company)" },
  },
  clientSites: {
    eyebrow: { fr: "// clients", en: "// clients" },
    title: { fr: "Sites clients", en: "Client sites" },
    intro: {
      fr: "Projets freelance livrés à des clients indépendants — WordPress/WooCommerce et Shopify.",
      en: "Freelance projects delivered for independent clients — WordPress/WooCommerce and Shopify.",
    },
    visit: { fr: "Voir le site", en: "Visit site" },
  },
  skills: {
    eyebrow: { fr: "// stack", en: "// stack" },
    title: { fr: "Compétences", en: "Skills" },
  },
  education: {
    eyebrow: { fr: "// formation", en: "// education" },
    title: { fr: "Formation", en: "Education" },
  },
  contact: {
    eyebrow: { fr: "// contact", en: "// contact" },
    title: { fr: "Contact", en: "Contact" },
    intro: {
      fr: "Disponible pour de nouvelles opportunités. La façon la plus rapide de me joindre :",
      en: "Open to new opportunities. Fastest way to reach me:",
    },
    email: { fr: "Email", en: "Email" },
    phone: { fr: "Téléphone", en: "Phone" },
  },
  footer: {
    built: { fr: "Conçu et développé par", en: "Designed and built by" },
  },
} as const;

export function t(value: { fr: string; en: string }, lang: Lang): string {
  return value[lang];
}

export const langLabel: Record<Lang, string> = {
  fr: "FR",
  en: "EN",
};
