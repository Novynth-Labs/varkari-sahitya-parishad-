import type { ComponentProps } from "react";
import { LuArrowRight } from "react-icons/lu";
import { Link } from "@/i18n/navigation";

type LinkProps = ComponentProps<typeof Link>;

const buttonVariants = {
  gold: "border-gold bg-gold text-ink hover:bg-parchment-card",
  outline: "border-gold text-gold hover:bg-gold hover:text-ink",
  crimson: "border-crimson bg-crimson text-white hover:bg-crimson-deep",
};

export function buttonClass(variant: keyof typeof buttonVariants): string {
  return `inline-flex min-h-12 items-center justify-center gap-2 rounded-md border-2 px-6 py-2 font-semibold transition-colors ${buttonVariants[variant]}`;
}

export function ButtonLink({
  variant,
  className = "",
  ...props
}: LinkProps & { variant: keyof typeof buttonVariants }) {
  return <Link className={`${buttonClass(variant)} ${className}`} {...props} />;
}

/** Text link with an arrow, such as "सर्व फोटो पाहा". */
export function ArrowLink({
  dark = false,
  children,
  ...props
}: LinkProps & { dark?: boolean }) {
  return (
    <Link
      className={`group inline-flex items-center gap-1.5 py-1 font-semibold pointer-coarse:min-h-11 underline-offset-4 hover:underline ${dark ? "text-gold" : "text-link"}`}
      {...props}
    >
      {children}
      <LuArrowRight
        aria-hidden
        className="size-4 shrink-0 transition-transform group-hover:translate-x-0.5"
      />
    </Link>
  );
}
