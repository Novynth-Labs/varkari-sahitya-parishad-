import type { ComponentPropsWithoutRef, ReactNode } from "react";
import type { IconType } from "react-icons";

const tones = {
  light: "border-vermilion bg-parchment-card",
  crimson: "surface-dark border-gold bg-crimson text-parchment-card",
};

type Props = ComponentPropsWithoutRef<"div"> & { tone?: keyof typeof tones };

/** Box with the coloured top edge used all over the design. */
export function Card({ tone = "light", className = "", ...props }: Props) {
  return (
    <div
      className={`rounded-xl border-t-[6px] ${tones[tone]} ${className}`}
      {...props}
    />
  );
}

/** Card with a heading, with or without an icon, and a short text. */
export function TextCard({
  title,
  icon: Icon,
  headingLevel: Heading = "h3",
  tone = "light",
  className = "",
  children,
}: {
  title: string;
  icon?: IconType;
  headingLevel?: "h2" | "h3";
  tone?: keyof typeof tones;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Card tone={tone} className={`@container p-5 xs:p-6 ${className}`}>
      {/* In narrow columns the icon goes above the heading. */}
      <div className="flex flex-col items-start gap-3 @min-[14rem]:flex-row @min-[14rem]:items-center">
        {Icon && (
          <span
            className={`grid size-11 shrink-0 place-items-center rounded-full ${tone === "light" ? "bg-crimson text-gold" : "bg-gold text-crimson-deep"}`}
          >
            <Icon aria-hidden className="size-5" />
          </span>
        )}
        <Heading
          className={`min-w-0 text-xl leading-snug ${tone === "light" ? "text-crimson-deep" : "text-gold"}`}
        >
          {title}
        </Heading>
      </div>
      <p className={`${Icon ? "mt-3" : "mt-2"} ${tone === "light" ? "text-ink/85" : ""}`}>
        {children}
      </p>
    </Card>
  );
}
