"use client";

import { Suspense, type ReactNode } from "react";
import { matchesSearch } from "@/lib/search";
import { useUrlParam } from "./url";

export type FilterItem = {
  id: string;
  /** Filter values that show this item. */
  tags: string[];
  /** Text that ?q=... looks in. */
  search?: string;
  className?: string;
  /** Rendered on the server. */
  content: ReactNode;
};

type Props = {
  /** Same name as on <FilterChips>. */
  param: string;
  /** Tag used when the URL has no filter. */
  defaultTag: string;
  items: FilterItem[];
  /** Shown when nothing matches. */
  empty: string;
  className?: string;
  heading?: ReactNode;
  /** Filter values that hide the heading and the list completely. */
  hiddenFor?: string[];
};

/** List that shows only the items matching the filter and search in the URL. */
export function FilteredList(props: Props) {
  return (
    <Suspense fallback={<List {...props} tag={props.defaultTag} query="" />}>
      <ListFromUrl {...props} />
    </Suspense>
  );
}

function ListFromUrl(props: Props) {
  const tag = useUrlParam(props.param) || props.defaultTag;
  return <List {...props} tag={tag} query={useUrlParam("q")} />;
}

function List({
  items,
  empty,
  className,
  heading,
  hiddenFor = [],
  tag,
  query,
}: Props & { tag: string; query: string }) {
  if (hiddenFor.includes(tag)) return null;
  const visible = items.filter(
    (item) =>
      item.tags.includes(tag) && matchesSearch(item.search ?? "", query),
  );

  return (
    <section className="min-w-0">
      {heading}
      {visible.length > 0 && (
        <ul className={className}>
          {visible.map(({ id, className, content }) => (
            <li key={id} className={className}>
              {content}
            </li>
          ))}
        </ul>
      )}
      <p role="status">{visible.length === 0 && empty}</p>
    </section>
  );
}
