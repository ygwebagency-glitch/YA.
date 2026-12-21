export interface NavigationItem {
  id: string;
  label: string;
  href: string;
  number: string;
  sectionId: string;
}

export const navigationItems: NavigationItem[] = [
  {
    id: "home",
    label: "Home",
    href: "/",
    number: "01",
    sectionId: "hero",
  },
  {
    id: "about",
    label: "About",
    href: "/about",
    number: "02",
    sectionId: "about",
  },
  {
    id: "services",
    label: "Services",
    href: "/services",
    number: "03",
    sectionId: "services",
  },
  {
    id: "work",
    label: "Work",
    href: "/work",
    number: "04",
    sectionId: "work",
  },
  {
    id: "skills",
    label: "Skills",
    href: "/skills",
    number: "05",
    sectionId: "skills",
  },
  {
    id: "process",
    label: "Process",
    href: "/process",
    number: "06",
    sectionId: "process",
  },
  {
    id: "contact",
    label: "Contact",
    href: "/contact?mode=brief",
    number: "07",
    sectionId: "contact",
  },
];

export const navigationCTA = {
  label: "Hire Me",
  href: "/contact?mode=brief",
} as const;

export const secondaryNavigation = [
  {
    id: "testimonials",
    label: "Testimonials",
    href: "/testimonials",
    sectionId: "testimonials",
  },
  {
    id: "faq",
    label: "FAQ",
    href: "/faq",
    sectionId: "faq",
  },
  {
    id: "blog",
    label: "Blog",
    href: "/blog",
    sectionId: "blog",
  },
] as const;