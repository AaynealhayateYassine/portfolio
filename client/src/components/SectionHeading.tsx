import { Reveal } from "./Reveal";

export function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <Reveal className="mb-10">
      <p className="mb-2 font-mono text-xs tracking-wide text-accent-signal">{eyebrow}</p>
      <h2 className="text-2xl font-semibold text-text sm:text-3xl">{title}</h2>
    </Reveal>
  );
}
