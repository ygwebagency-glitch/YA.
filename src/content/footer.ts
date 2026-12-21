import {
  contactCTAContent,
} from "@/content/contact-cta";

export const footerContent = {
  copyrightYear: 2026,
  brand: "YA.",
  name: "Yousaf Abbas",

  description:
    "Shopify & eBay E-commerce Specialist.",

  signature:
    "Designed with purpose.",

  navigation: [
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Shopify Services", href: "/services/shopify" },
    { label: "eBay Services", href: "/services/ebay" },
    { label: "Selected Work", href: "/work" },
    { label: "Skills", href: "/skills" },
    { label: "Process", href: "/process" },
    { label: "Testimonials", href: "/testimonials" },
    { label: "FAQ", href: "/faq" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ],

  socials: [
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/yousafabbas/",
    },
    {
      label: "GitHub",
      href: "https://github.com/yousafabbas",
    },
    {
      label: "Fiverr",
      href: "https://www.fiverr.com/yousaf_abbas",
    },
    {
      label: "WhatsApp",
      href: contactCTAContent.whatsappHref,
    },
    {
      label: "Email",
      href: `mailto:${contactCTAContent.email}`,
    },
  ],
} as const;
