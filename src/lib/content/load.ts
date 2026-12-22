import { z } from "zod";

/**
 * Checks a content file against its schema. A bad edit stops the build and
 * names the file and field. To move to a CMS, replace the JSON import at the
 * call site with a fetch and keep the schema.
 */
export function loadContent<T extends z.ZodType>(
  file: string,
  schema: T,
  data: unknown,
): z.infer<T> {
  const result = schema.safeParse(data);
  if (!result.success) {
    throw new Error(
      `Invalid content in content/${file}\n${z.prettifyError(result.error)}`,
    );
  }
  return result.data;
}
