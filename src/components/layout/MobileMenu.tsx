import { useTranslations } from "next-intl";
import { LuMenu } from "react-icons/lu";
import { DialogButton } from "@/components/ui/DialogButton";
import { site } from "@/lib/content/site";
import { navLeft, navRight, pagePaths } from "@/lib/pages";
import { navIcons } from "./navIcons";
import { NavLink } from "./NavLink";

/** Hamburger button and slide-in menu, for tablets and phones. */
export function MobileMenu() {
  const t = useTranslations("Header");
  const nav = useTranslations("Nav");
  const common = useTranslations("Common");

  return (
    <DialogButton
      title={t("menu")}
      closeLabel={common("close")}
      triggerClassName="-ml-2 flex min-h-11 items-center gap-2 rounded-md px-2 font-semibold transition-colors hover:bg-crimson-deep lg:hidden"
      dialogClassName="h-dvh max-h-none w-[min(20rem,85vw)] border-r-4 border-gold bg-crimson-deep text-white [--dialog-from:translateX(-100%)]"
      trigger={
        <>
          <LuMenu aria-hidden className="size-6" />
          {t("menu")}
        </>
      }
    >
      <ul className="mt-4 border-t border-white/20">
        {[...navLeft, ...navRight].map((page) => {
          const Icon = navIcons[page];
          return (
            <li key={page} className="border-b border-white/20">
              <NavLink
                href={pagePaths[page]}
                className="flex min-h-12 items-center gap-3 border-l-4 border-transparent px-3 text-lg transition-colors hover:bg-crimson aria-[current]:border-gold aria-[current]:bg-crimson aria-[current]:font-semibold"
              >
                <Icon aria-hidden className="size-5 shrink-0 text-gold" />
                {nav(page)}
              </NavLink>
            </li>
          );
        })}
      </ul>
      <p className="mt-auto pt-6 text-sm text-parchment">
        {t("registration", { number: site.registrationNumber })}
      </p>
    </DialogButton>
  );
}
