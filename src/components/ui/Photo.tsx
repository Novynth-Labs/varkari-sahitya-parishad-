import Image from "next/image";
import type { ReactNode } from "react";
import { isTodo } from "@/lib/content/todo";

type Props = {
  /** Path under /public, or a "TODO: ..." string. */
  src: string;
  alt: string;
  /** Text or icon in the box while there is no photo. Defaults to `alt`. */
  label?: ReactNode;
  /** Width on screen, so phones do not download the desktop size. */
  sizes: string;
  /** Must set the size, for example with an aspect ratio. */
  className?: string;
  placeholderClassName?: string;
  /** For photos visible before scrolling. */
  eager?: boolean;
  /** Keeps the top when cropping, so that portraits do not lose the face. */
  portrait?: boolean;
};

/** A cropped photo, or a plain box with a label until the photo arrives. */
export function Photo({
  src,
  alt,
  label = alt,
  sizes,
  className = "",
  placeholderClassName = "bg-tan text-crimson-deep",
  eager = false,
  portrait = false,
}: Props) {
  if (isTodo(src)) {
    return (
      <div
        aria-hidden
        className={`grid place-items-center p-2 text-center text-sm ${placeholderClassName} ${className}`}
      >
        {label}
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        loading={eager ? "eager" : "lazy"}
        className={`object-cover ${portrait ? "object-top" : ""}`}
      />
    </div>
  );
}
