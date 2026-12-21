export interface HeroStat {
  id: string;
  value: string | number;
  label: string;
  prefix?: string;
  suffix?: string;
  decimals?: number;
}

export const heroStats: HeroStat[] = [
  {
    id: "development",
    value: "eBay",
    label: "Marketplace Services",
  },
  {
    id: "shopify",
    value: "Shopify",
    label: "Specialization",
  },
  {
    id: "responsive",
    value: "E-commerce",
    label: "Storefront UX",
  },
];
