import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { site } from "@/lib/content/site";
import { navLeft, navRight, pagePaths, type PageKey } from "@/lib/pages";
import { MobileMenu } from "./MobileMenu";
import { NavLink } from "./NavLink";
import { TopBar } from "./TopBar";

export function Header() {
  const locale = useLocale();
  const t = useTranslations("Header");
  const nav = useTranslations("Nav");

  return (
    <header className="surface-dark">
      <TopBar />
      <div className="border-t-[9px] border-gold bg-crimson text-white">
        <nav
          aria-label={nav("label")}
          className="page-container grid grid-cols-[1fr_auto_1fr] items-center lg:gap-x-6"
        >
          <div className="lg:justify-self-end">
            <MobileMenu />
            <MenuItems pages={navLeft} />
          </div>
          <Link href="/" className="rounded-full">
            <Image
              src={site.logo.src}
              alt={t("logoAlt", { name: site.name[locale] })}
              width={104}
              height={104}
              loading="eager"
              className="size-20 rounded-full border-4 border-gold bg-white sm:size-24 lg:size-26"
            />
          </Link>
          <MenuItems pages={navRight} />
        </nav>
      </div>
    </header>
  );
}

function MenuItems({ pages }: { pages: readonly PageKey[] }) {
  const t = useTranslations("Nav");

  return (
    <ul className="hidden items-center gap-x-[1.375rem] lg:flex">
      {pages.map((page) => (
        <li key={page}>
          <NavLink
            href={pagePaths[page]}
            className="relative block py-2 font-semibold pointer-coarse:py-2.5 whitespace-nowrap after:absolute after:inset-x-0 after:bottom-1 after:h-0.5 after:scale-x-0 after:bg-gold after:transition-transform hover:after:scale-x-100 aria-[current]:after:scale-x-100"
          >
            {t(page)}
          </NavLink>
        </li>
      ))}
    </ul>
  );
}
