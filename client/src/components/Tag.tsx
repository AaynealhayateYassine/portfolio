import type { ReactNode } from "react";

export function Tag({
  children,
  active,
  onClick,
}: {
  children: ReactNode;
  active?: boolean;
  onClick?: () => void;
}) {
  const Comp = onClick ? "button" : "span";
  return (
    <Comp
      type={onClick ? "button" : undefined}
      onClick={onClick}
      className={`inline-flex items-center gap-1 rounded border px-2 py-1 font-mono text-xs transition-colors ${
        active
          ? "border-accent-signal bg-accent-signal/10 text-accent-signal"
          : "border-border text-text-muted hover:border-text-muted hover:text-text"
      }`}
    >
      {onClick && <span aria-hidden="true">#</span>}
      {children}
    </Comp>
  );
}
