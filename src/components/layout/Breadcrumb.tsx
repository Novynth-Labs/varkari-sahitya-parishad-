import { useTranslations } from "next-intl";
import { LuChevronRight } from "react-icons/lu";
import { Link } from "@/i18n/navigation";

export type Crumb = { label: string; href: string };

type Props = {
  /** Pages between Home and this one, e.g. Saints on a saint's page. */
  parents?: Crumb[];
  current: string;
};

export function Breadcrumb({ parents = [], current }: Props) {
  const t = useTranslations();
  const links = [{ label: t("Nav.home"), href: "/" }, ...parents];

  return (
    <nav aria-label={t("Breadcrumb.label")} className="text-[0.9375rem]">
      <ol className="flex flex-wrap items-center">
        {links.map(({ label, href }) => (
          <li key={href} className="flex items-center">
            <Link
              href={href}
              className="underline-offset-4 hover:underline pointer-coarse:py-2.5"
            >
              {label}
            </Link>
            <LuChevronRight aria-hidden className="mx-1 size-4" />
          </li>
        ))}
        <li aria-current="page">{current}</li>
      </ol>
    </nav>
  );
}
