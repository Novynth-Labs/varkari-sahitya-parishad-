/**
 * Names that content files can use in an "icon" field. The drawings are in
 * src/components/ui/contentIcons.ts.
 */
export const iconNames = [
  "book",
  "broom",
  "car",
  "heart",
  "lamp",
  "money",
  "music",
  "scales",
  "scroll",
  "sunrise",
  "support",
  "water",
] as const;

export type IconName = (typeof iconNames)[number];
