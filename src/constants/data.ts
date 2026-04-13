import { Routes } from "./enums";

export const NavItems = [
  { key: "home", href: Routes.ROOT },
  { key: "shop", href: Routes.SHOP },
  { key: "about", href: Routes.ABOUT },
  { key: "contact", href: Routes.CONTACT },
];

export const AVAILABLE_SIZES = [
  { value: "SIZE_10ML", label: "10 ML", vol: 10 },
  { value: "SIZE_25ML", label: "25 ML", vol: 25 },
  { value: "SIZE_30ML", label: "30 ML", vol: 30 },
  { value: "SIZE_50ML", label: "50 ML", vol: 50 },
  { value: "SIZE_100ML", label: "100 ML", vol: 100 },
];