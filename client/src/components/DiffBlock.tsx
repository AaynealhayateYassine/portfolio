import { useEffect, useMemo, useState } from "react";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

interface DiffLine {
  type: "remove" | "add";
  text: string;
}

interface DiffBlockProps {
  removed: string[];
  added: string[];
  fileName?: string;
}

const TYPE_SPEED_MS = 18;

export function DiffBlock({ removed, added, fileName = "migration.diff" }: DiffBlockProps) {
  const reducedMotion = usePrefersReducedMotion();

  const lines: DiffLine[] = useMemo(
    () => [
      ...removed.map((text): DiffLine => ({ type: "remove", text })),
      ...added.map((text): DiffLine => ({ type: "add", text })),
    ],
    [removed, added],
  );

  const offsets = useMemo(() => {
    let acc = 0;
    const result: number[] = [0];
    for (const line of lines) {
      acc += line.text.length + 1;
      result.push(acc);
    }
    return result;
  }, [lines]);

  const totalChars = offsets[offsets.length - 1] ?? 0;
  const [progress, setProgress] = useState(reducedMotion ? totalChars : 0);
  const done = progress >= totalChars;

  useEffect(() => {
    if (reducedMotion) {
      setProgress(totalChars);
      return;
    }
    setProgress(0);
    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + 1;
        if (next >= totalChars) {
          clearInterval(timer);
          return totalChars;
        }
        return next;
      });
    }, TYPE_SPEED_MS);
    return () => clearInterval(timer);
  }, [totalChars, reducedMotion]);

  return (
    <div className="w-full max-w-xl rounded-lg border border-border bg-surface shadow-2xl shadow-black/40">
      <div className="flex items-center gap-2 border-b border-border px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-diff-remove/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-accent-copper/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-accent-signal/70" />
        <span className="ml-2 font-mono text-xs text-text-muted">{fileName}</span>
      </div>
      <pre className="overflow-x-auto px-4 py-4 font-mono text-[13px] leading-relaxed sm:text-sm">
        {lines.map((line, i) => {
          const start = offsets[i];
          const visibleLen = Math.max(0, Math.min(progress - start, line.text.length));
          const visibleText = line.text.slice(0, visibleLen);
          const isCurrentLine = !done && progress >= start && progress < offsets[i + 1];
          if (progress < start) return null;

          return (
            <div
              key={`${line.type}-${i}`}
              className={
                line.type === "remove"
                  ? "text-diff-remove line-through decoration-diff-remove/70"
                  : "text-accent-copper"
              }
            >
              <span className="select-none text-text-muted">{line.type === "remove" ? "- " : "+ "}</span>
              {visibleText}
              {isCurrentLine && (
                <span
                  aria-hidden="true"
                  className="ml-0.5 inline-block h-3.5 w-2 translate-y-0.5 animate-pulse bg-accent-signal align-middle"
                />
              )}
            </div>
          );
        })}
      </pre>
    </div>
  );
}
