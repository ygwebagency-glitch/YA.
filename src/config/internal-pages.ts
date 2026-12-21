import type {
  InternalPageDefinition,
  InternalPageId,
} from "@/types/internal-page";

export const internalPages = {
  about: {
    id: "about",
    label: "About",
    path: "/about",
    homepageAnchor: "/#about",
  },

  services: {
    id: "services",
    label: "Services",
    path: "/services",
    homepageAnchor: "/#services",
  },

  work: {
    id: "work",
    label: "Selected Work",
    path: "/work",
    homepageAnchor: "/#work",
  },

  skills: {
    id: "skills",
    label: "Skills",
    path: "/skills",
    homepageAnchor: "/#skills",
  },

  process: {
    id: "process",
    label: "Process",
    path: "/process",
    homepageAnchor: "/#process",
  },

  testimonials: {
    id: "testimonials",
    label: "Testimonials",
    path: "/testimonials",
  },

  faq: {
    id: "faq",
    label: "FAQ",
    path: "/faq",
    homepageAnchor: "/#faq",
  },

  contact: {
    id: "contact",
    label: "Contact",
    path: "/contact",
    homepageAnchor: "/#contact",
  },

  blog: {
    id: "blog",
    label: "Blog",
    path: "/blog",
  },
} as const satisfies Record<
  InternalPageId,
  InternalPageDefinition
>;

export function getInternalPage(
  id: InternalPageId
): InternalPageDefinition {
  return internalPages[id];
}