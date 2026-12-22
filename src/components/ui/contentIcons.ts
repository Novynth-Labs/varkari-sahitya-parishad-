import type { IconType } from "react-icons";
import { FaBroom } from "react-icons/fa6";
import {
  LuBookOpenText,
  LuCar,
  LuDroplets,
  LuFlame,
  LuHandCoins,
  LuHandHeart,
  LuHeart,
  LuMusic,
  LuScale,
  LuScrollText,
  LuSunrise,
} from "react-icons/lu";
import type { IconName } from "@/lib/content/iconNames";

/** Icons chosen by name in content files. */
export const contentIcons: Record<IconName, IconType> = {
  book: LuBookOpenText,
  broom: FaBroom,
  car: LuCar,
  heart: LuHeart,
  lamp: LuFlame,
  money: LuHandCoins,
  music: LuMusic,
  scales: LuScale,
  scroll: LuScrollText,
  sunrise: LuSunrise,
  support: LuHandHeart,
  water: LuDroplets,
};
