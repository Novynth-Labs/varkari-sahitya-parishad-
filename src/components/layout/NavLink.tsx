"use client";

import { Suspense, type ReactNode } from "react";
import { Link, usePathname } from "@/i18n/navigation";

type Props = { href: string; className?: string; children: ReactNode };

/**
 * Menu link that marks the current page with aria-current. Style it with
 * `aria-[current]:`. On unknown URLs the pathname is not available while
 * prerendering, so the plain link is shown first.
 */
export function NavLink(props: Props) {
  return (
    <Suspense fallback={<Link {...props} />}>
      <CurrentLink {...props} />
    </Suspense>
  );
}

function CurrentLink({ href, ...props }: Props) {
  const pathname = usePathname();
  // "page" on the page itself, "true" on pages below it (/saints/tukaram).
  const isChild = href !== "/" && pathname.startsWith(`${href}/`);
  const current = pathname === href ? "page" : isChild ? "true" : undefined;
  return <Link href={href} aria-current={current} {...props} />;
}
