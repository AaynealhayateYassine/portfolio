import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";
import { useInView } from "../hooks/useInView";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

type RevealProps<T extends ElementType> = {
  as?: T;
  delayMs?: number;
  className?: string;
  children?: ReactNode;
} & Omit<ComponentPropsWithoutRef<T>, "as" | "className" | "children">;

export function Reveal<T extends ElementType = "div">(props: RevealProps<T>) {
  const { as, delayMs = 0, className = "", children, ...rest } = props as RevealProps<"div"> & {
    as?: ElementType;
  };
  const Tag = as ?? "div";
  const { ref, inView } = useInView<HTMLElement>();
  const reducedMotion = usePrefersReducedMotion();

  if (reducedMotion) {
    return (
      <Tag ref={ref as never} className={className} {...rest}>
        {children}
      </Tag>
    );
  }

  return (
    <Tag
      ref={ref as never}
      // A single combined transition-property utility: Tailwind's transition-*
      // utilities each set the whole `transition-property` value, so a
      // separate `transition-colors` on the same element (for hover states)
      // would silently cancel this one out rather than merge with it.
      className={`${className} transition-[opacity,transform,border-color,background-color] duration-500 ease-out ${
        inView ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
      }`}
      style={{ transitionDelay: inView ? `${delayMs}ms` : "0ms" }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
