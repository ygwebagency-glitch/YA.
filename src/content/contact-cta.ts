const email = "yousafabbas.dev@gmail.com";
const whatsapp = "923296696080";

export const contactCTAContent = {
  eyebrow: "08 / SHOPIFY & EBAY E-COMMERCE",

  heading: {
    firstLine: "Ready to improve",
    accent: "your e-commerce experience?",
  },

  description:
    "From Shopify storefront improvements to eBay marketplace support, let's discuss the e-commerce work your business needs.",

  email,

  whatsapp,

  primary: {
    label: "Start a Project",
    href: "/contact?mode=brief",
  },

  secondary: {
    label: "Book a Call",
    href: "/contact?mode=booking",
  },

  whatsappHref:
    `https://wa.me/${whatsapp}?text=` +
    encodeURIComponent(
      "Hello Yousaf, I would like to discuss a Shopify or eBay e-commerce project."
    ),
} as const;
