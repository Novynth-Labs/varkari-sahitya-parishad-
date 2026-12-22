import { useLocale } from "next-intl";
import { LuUserRound } from "react-icons/lu";
import { board } from "@/lib/content/board";
import { Card } from "./Card";
import { Photo } from "./Photo";

/** The office bearers, on the home and about pages. */
export function BoardGrid() {
  const locale = useLocale();

  return (
    <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
      {board.map(({ name, role, photo }) => (
        <li key={name.mr}>
          {/* Side by side on phones and tablets, where four tall cards would
              make a long page. */}
          <Card className="flex h-full items-center gap-4 p-5 lg:block lg:py-7 lg:text-center">
            <Photo
              src={photo}
              alt=""
              label={<LuUserRound className="size-1/2" />}
              sizes="(min-width: 1920px) 5vw, 96px"
              portrait
              className="size-18 shrink-0 rounded-full lg:mx-auto lg:size-24"
            />
            <div className="min-w-0 wrap-break-word">
              <h3 className="text-lg leading-snug text-crimson-deep lg:mt-4">
                {name[locale]}
              </h3>
              <p className="mt-1 font-semibold text-link lg:mt-1.5">
                {role[locale]}
              </p>
            </div>
          </Card>
        </li>
      ))}
    </ul>
  );
}
