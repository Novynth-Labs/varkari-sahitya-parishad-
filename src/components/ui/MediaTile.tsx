import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";
import { LuExpand, LuPlay } from "react-icons/lu";
import type { MediaItem } from "@/lib/content/schemas";
import { isTodo } from "@/lib/content/todo";
import { DialogButton } from "./DialogButton";
import { Photo } from "./Photo";

type Props = {
  item: MediaItem;
  sizes: string;
  className?: string;
  /** For tiles visible before scrolling. */
  eager?: boolean;
};

const playIcon = (
  <LuPlay aria-hidden className="size-4 shrink-0 fill-current" />
);

const captionBar =
  "absolute inset-x-0 bottom-0 flex items-center gap-2 bg-crimson-night/75 px-3 py-1.5 text-left text-[0.9375rem] text-white group-hover:underline sm:px-4 sm:py-2";

/** Photo that opens larger, or a video that opens in a new tab. */
export function MediaTile({
  item,
  sizes,
  className = "",
  eager = false,
}: Props) {
  const locale = useLocale();
  const t = useTranslations();
  const caption = item.caption[locale];
  const box = `rounded-xl ${className}`;

  if (isTodo(item.src)) {
    return (
      <div
        className={`flex items-center justify-center gap-1.5 bg-tan p-2 text-center text-sm text-crimson-deep ${box}`}
      >
        {item.type === "video" && playIcon}
        {caption}
      </div>
    );
  }

  if (item.type === "video") {
    return (
      <a
        href={item.src}
        target="_blank"
        rel="noopener noreferrer"
        className={`group relative block overflow-hidden bg-crimson-deep ${box}`}
      >
        {item.poster && (
          <Photo
            src={item.poster}
            alt=""
            sizes={sizes}
            className="absolute! inset-0"
            placeholderClassName="hidden"
          />
        )}
        <span className="absolute inset-0 m-auto grid size-12 place-items-center rounded-full bg-gold text-ink transition-transform group-hover:scale-110">
          <LuPlay aria-hidden className="size-5 fill-current" />
        </span>
        <span className={captionBar}>
          {caption}
          <span className="sr-only">({t("Gallery.newTab")})</span>
        </span>
      </a>
    );
  }

  return (
    <DialogButton
      title={caption}
      closeLabel={t("Common.close")}
      triggerClassName={`group relative block w-full overflow-hidden ${box}`}
      dialogClassName="m-auto w-[min(70rem,100%-2rem)] rounded-xl bg-parchment-card text-ink [--focus-color:theme(colors.crimson.deep)]"
      trigger={
        <>
          {/* The caption below names the photo. */}
          <Photo
            src={item.src}
            alt=""
            sizes={sizes}
            eager={eager}
            className="size-full"
          />
          <span className={captionBar}>
            <span className="min-w-0 flex-1 wrap-break-word">{caption}</span>
            <LuExpand aria-hidden className="size-4 shrink-0" />
          </span>
        </>
      }
    >
      {/* The file's own proportions replace width and height once it loads. */}
      <Image
        src={item.src}
        alt={caption}
        width={1600}
        height={1067}
        sizes="(min-width: 1920px) 60vw, min(70rem, 100vw)"
        className="mx-auto mt-3 h-auto max-h-[calc(100dvh-8.5rem)] w-auto max-w-full rounded-lg"
      />
    </DialogButton>
  );
}
