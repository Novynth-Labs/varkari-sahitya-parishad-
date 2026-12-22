import type { ReactNode } from "react";

/** Red banner at the top of inner pages. Pass a <Breadcrumb> as children. */
export function PageBanner({
  title,
  below,
  children,
}: {
  title: string;
  /** Goes under the title, such as a search box. */
  below?: ReactNode;
  children?: ReactNode;
}) {
  return (
    // On narrow screens the breadcrumb reaches the glow, where white text is too
    // faint, so the glow moves to the bottom corner.
    <div className="surface-dark bg-crimson bg-glow-banner text-white max-lg:[--glow-at:100%_100%]">
      <div className="page-container py-8 lg:py-10">
        {children}
        <h1 className="mt-2 text-4xl leading-tight lg:text-[2.75rem]">{title}</h1>
        {below}
      </div>
    </div>
  );
}
