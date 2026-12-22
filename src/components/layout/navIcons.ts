import type { IconType } from "react-icons";
import {
  LuBookOpenText,
  LuCalendarDays,
  LuFootprints,
  LuHistory,
  LuHouse,
  LuImages,
  LuInfo,
  LuMusic,
  LuPhone,
  LuUsers,
} from "react-icons/lu";
import type { PageKey } from "@/lib/pages";

/** Shown beside the page names in the mobile menu. */
export const navIcons: Record<PageKey, IconType> = {
  home: LuHouse,
  about: LuInfo,
  history: LuHistory,
  saints: LuUsers,
  wari: LuFootprints,
  teachings: LuBookOpenText,
  abhang: LuMusic,
  events: LuCalendarDays,
  gallery: LuImages,
  contact: LuPhone,
};
