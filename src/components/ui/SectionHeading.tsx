import { PatakaFlag } from "./PatakaFlag";

type Props = {
  /** Small line with the flag above the heading. */
  eyebrow?: string;
  title: string;
  /** On crimson sections. */
  dark?: boolean;
};

/** Heading of a home page section. */
export function SectionHeading({ eyebrow, title, dark = false }: Props) {
  return (
    <div>
      {eyebrow && (
        <p
          className={`mb-2 flex items-center gap-2.5 text-[0.9375rem] font-semibold ${dark ? "text-gold" : "text-link"}`}
        >
          <PatakaFlag />
          {eyebrow}
        </p>
      )}
      <h2
        className={`text-3xl leading-tight sm:text-4xl lg:text-[2.5rem] ${dark ? "text-parchment-light" : "text-crimson-deep"}`}
      >
        {title}
      </h2>
    </div>
  );
}

/** Heading inside an inner page. */
export function PageHeading({
  flag = false,
  className = "",
  children,
}: {
  flag?: boolean;
  className?: string;
  children: string;
}) {
  return (
    <h2
      className={`flex items-center gap-2 text-[1.75rem] leading-tight text-crimson-deep ${className}`}
    >
      {flag && <PatakaFlag className="h-6" />}
      {children}
    </h2>
  );
}
