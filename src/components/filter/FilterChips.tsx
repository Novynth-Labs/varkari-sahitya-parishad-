"use client";

import { Suspense } from "react";
import { chipClass, chipSelectedClass } from "@/components/ui/chip";
import { setUrlParam, useUrlParam } from "./url";

type Props = {
  /** Name in the URL, as in ?category=... */
  param: string;
  /** Read out before the buttons. */
  label: string;
  /** The first option is the default and is left out of the URL. */
  options: { value: string; label: string }[];
  /** One under the other on desktop, for a side column. */
  vertical?: boolean;
};

export function FilterChips(props: Props) {
  return (
    <Suspense fallback={<Chips {...props} selected="" />}>
      <ChipsFromUrl {...props} />
    </Suspense>
  );
}

function ChipsFromUrl(props: Props) {
  return <Chips {...props} selected={useUrlParam(props.param)} />;
}

function Chips({
  param,
  label,
  options,
  vertical = false,
  selected,
}: Props & { selected: string }) {
  const defaultValue = options[0].value;
  const current = selected || defaultValue;

  return (
    <div
      role="group"
      aria-label={label}
      className={`flex flex-wrap gap-2.5 ${vertical ? "lg:flex-col" : ""}`}
    >
      {options.map(({ value, label }) => (
        <button
          key={value}
          type="button"
          aria-pressed={value === current}
          onClick={() =>
            setUrlParam(param, value === defaultValue ? "" : value)
          }
          className={value === current ? chipSelectedClass : chipClass}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
