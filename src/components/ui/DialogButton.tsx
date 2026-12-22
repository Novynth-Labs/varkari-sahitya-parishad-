"use client";

import { useId, useRef, type MouseEvent, type ReactNode } from "react";
import { LuX } from "react-icons/lu";

type Props = {
  trigger: ReactNode;
  triggerClassName?: string;
  title: string;
  closeLabel: string;
  dialogClassName: string;
  children: ReactNode;
};

/**
 * A button and the modal dialog it opens. The native <dialog> keeps focus
 * inside, closes on Escape and returns focus to the button.
 */
export function DialogButton({
  trigger,
  triggerClassName,
  title,
  closeLabel,
  dialogClassName,
  children,
}: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  function closeOnBackdropOrLink(event: MouseEvent<HTMLDialogElement>) {
    // The inner div covers the whole dialog, so a click that lands on the
    // dialog element itself is a click on the backdrop.
    const onBackdrop = event.target === event.currentTarget;
    const onLink = (event.target as Element).closest("a") !== null;
    if (onBackdrop || onLink) dialogRef.current?.close();
  }

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        className={triggerClassName}
        onClick={() => dialogRef.current?.showModal()}
      >
        {trigger}
      </button>
      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        onClick={closeOnBackdropOrLink}
        className={`dialog-motion ${dialogClassName}`}
      >
        <div className="flex min-h-full flex-col p-5 sm:p-6">
          <div className="flex items-center justify-between gap-4">
            <h2 id={titleId} className="text-2xl">
              {title}
            </h2>
            <button
              type="button"
              aria-label={closeLabel}
              onClick={() => dialogRef.current?.close()}
              className="-mr-2 grid size-11 shrink-0 place-items-center rounded-full transition-colors hover:bg-gold hover:text-ink"
            >
              <LuX aria-hidden className="size-6" />
            </button>
          </div>
          {children}
        </div>
      </dialog>
    </>
  );
}
