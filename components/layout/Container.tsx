import type { ElementType, ReactNode } from "react";

type ContainerProps = {
  as?: ElementType;
  className?: string;
  children: ReactNode;
  /** Wider editorial measure for case studies / grids */
  wide?: boolean;
};

function cx(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

/** Left-anchored page shell — not a centered max-w stack. */
export function Container({
  as: Component = "div",
  className,
  children,
  wide = false,
}: ContainerProps) {
  const hasMaxWidth = Boolean(className?.match(/(?:^|\s)max-w-/));

  return (
    <Component
      className={cx(
        "w-full pl-5 pr-5 sm:pl-8 sm:pr-8 lg:pl-10 lg:pr-12 xl:pl-12 xl:pr-16",
        !hasMaxWidth && (wide ? "max-w-[88rem]" : "max-w-[52rem]"),
        className,
      )}
    >
      {children}
    </Component>
  );
}
