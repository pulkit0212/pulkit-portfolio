import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";
type Size = "sm" | "md" | "lg";

type Common = {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
};

type AsButton = Common &
  Omit<ComponentPropsWithoutRef<"button">, keyof Common> & { href?: undefined };

type AsLink = Common &
  Omit<ComponentPropsWithoutRef<typeof Link>, keyof Common> & { href: string };

type AsAnchor = Common &
  Omit<ComponentPropsWithoutRef<"a">, keyof Common> & {
    href: string;
    external?: true;
  };

export type ButtonProps = AsButton | AsLink | AsAnchor;

const variants: Record<Variant, string> = {
  primary:
    "bg-accent text-[#070b14] hover:bg-accent-hover focus-visible:ring-accent dark:text-[#070b14]",
  secondary:
    "border border-border bg-surface text-ink hover:border-accent/50 hover:text-accent focus-visible:ring-accent/40",
  ghost:
    "bg-transparent text-muted hover:bg-surface hover:text-ink focus-visible:ring-accent/30",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-3.5 text-sm",
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-6 text-base",
};

function cx(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

function isExternalHref(href: string) {
  return href.startsWith("http") || href.startsWith("mailto:");
}

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: ButtonProps) {
  const classes = cx(
    "inline-flex items-center justify-center gap-2 rounded-md font-medium transition-colors",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
    "disabled:pointer-events-none disabled:opacity-50",
    variants[variant],
    sizes[size],
    className,
  );

  if ("href" in props && props.href !== undefined) {
    const { href, ...rest } = props;

    if (isExternalHref(href) || ("external" in rest && rest.external)) {
      const anchorRest = { ...rest } as Record<string, unknown>;
      delete anchorRest.external;

      const isMail = href.startsWith("mailto:");
      return (
        <a
          {...(anchorRest as ComponentPropsWithoutRef<"a">)}
          href={href}
          className={classes}
          {...(!isMail
            ? { target: "_blank", rel: "noopener noreferrer" }
            : {})}
        >
          {children}
        </a>
      );
    }

    return (
      <Link
        {...(rest as Omit<AsLink, "href" | "children" | "className" | "variant" | "size">)}
        href={href}
        className={classes}
      >
        {children}
      </Link>
    );
  }

  const buttonProps = props as AsButton;
  return (
    <button type={buttonProps.type ?? "button"} className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
