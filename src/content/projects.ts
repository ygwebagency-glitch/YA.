import type {
  ProjectCategory,
  ProjectImage,
  WorkContentData,
} from "@/types/projects";

function referenceImage(
  src: string,
  alt: string
): ProjectImage {
  return {
    src,
    alt,
    width: 1600,
    height: 1000,
    temporary: true,
  };
}

export const workContent: WorkContentData = {
  eyebrow: "03 / Selected Work",

  heading: {
    firstLine: "Built with precision.",
    accent: "Designed to perform.",
  },

  description:
    "Explore Shopify e-commerce concepts. Only approved, clearly identified marketplace work is presented as a project.",

  action: {
    label: "View full portfolio",
    href: "/work",
  },

  filters: [
    {
      id: "all",
      label: "All Projects",
    },
    {
      id: "shopify",
      label: "Shopify",
    },
    {
      id: "ebay",
      label: "eBay",
    },
  ],

  projects: [
    {
      id: "project-01",
      number: "01",
      slug: "sadamart",
      title: "SadaMart",
      subtitle: "E-commerce Storefront Concept",

      description:
        "A Shopify ecommerce storefront concept focused on responsive shopping experiences, clear product discovery and modern storefront interface design.",

      category: "shopify",
      categoryLabel: "Shopify Development",
      status: "concept",

      cover: referenceImage(
        "/images/projects/sadamart/cover.jpg",
        "E-commerce storefront reference image"
      ),

      preview: referenceImage(
        "/images/projects/sadamart/preview.jpg",
        "Online shopping design reference"
      ),

      comparison: {
        before: referenceImage(
          "/images/projects/sadamart/before.jpg",
          "Initial storefront layout reference"
        ),

        after: referenceImage(
          "/images/projects/sadamart/after.jpg",
          "Alternative storefront design reference"
        ),

        enabled: true,
        verified: false,
      },

      gallery: [
        referenceImage(
          "/images/projects/sadamart/cover.jpg",
          "Storefront visual reference"
        ),
        referenceImage(
          "/images/projects/sadamart/preview.jpg",
          "Shopping experience reference"
        ),
      ],

      technologies: [
        "Shopify",
        "Liquid",
        "CSS",
        "JavaScript",
      ],

      services: [
        "Storefront Design",
        "Responsive Layout",
        "Theme Development",
      ],

      featured: true,
      enabled: true,
      order: 1,

      href: "/work/sadamart",
      liveUrl: null,
    },

    {
      id: "project-02",
      number: "02",
      slug: "medistore",
      title: "MediStore",
      subtitle: "Healthcare Storefront Concept",

      description:
        "A healthcare-oriented website concept emphasizing organized information, accessible interfaces and straightforward product navigation.",

      category: "archived-legacy",
      categoryLabel: "Archived concept",
      status: "concept",

      cover: referenceImage(
        "/images/projects/medistore/cover.jpg",
        "Healthcare website visual reference"
      ),

      preview: referenceImage(
        "/images/projects/medistore/preview.jpg",
        "Healthcare interface reference"
      ),

      comparison: null,

      gallery: [
        referenceImage(
          "/images/projects/medistore/cover.jpg",
          "Healthcare concept reference"
        ),
      ],

      technologies: [
        "React",
        "TypeScript",
        "CSS",
      ],

      services: [
        "Website Development",
        "Interface Design",
        "Responsive Layout",
      ],

      featured: false,
      enabled: false,
      order: 2,

      href: "/work/medistore",
      liveUrl: null,
    },

    {
      id: "project-03",
      number: "03",
      slug: "travelgo",
      title: "TravelGo",
      subtitle: "Travel Website Concept",

      description:
        "A travel website concept combining immersive destination imagery, clear content hierarchy and responsive browsing experiences.",

      category: "archived-legacy",
      categoryLabel: "Archived concept",
      status: "concept",

      cover: referenceImage(
        "/images/projects/travelgo/cover.jpg",
        "Travel destination visual reference"
      ),

      preview: referenceImage(
        "/images/projects/travelgo/preview.jpg",
        "Travel experience reference"
      ),

      comparison: null,

      gallery: [
        referenceImage(
          "/images/projects/travelgo/cover.jpg",
          "Travel website concept reference"
        ),
      ],

      technologies: [
        "Next.js",
        "TypeScript",
        "GSAP",
      ],

      services: [
        "Responsive Website",
        "UI/UX Design",
        "Interactive Experiences",
      ],

      featured: false,
      enabled: false,
      order: 3,

      href: "/work/travelgo",
      liveUrl: null,
    },
  ],
};

export function getActiveProjects() {
  return workContent.projects
    .filter((project) => project.enabled)
    .sort((a, b) => a.order - b.order);
}

export function getFeaturedProject() {
  const projects = getActiveProjects();

  return (
    projects.find((project) => project.featured) ??
    projects[0]
  );
}

export function getProjectBySlug(slug: string) {
  return getActiveProjects().find(
    (project) => project.slug === slug
  );
}

export function getProjectsByCategory(
  category: "all" | ProjectCategory
) {
  const projects = getActiveProjects();

  if (category === "all") {
    return projects;
  }

  return projects.filter(
    (project) => project.category === category
  );
}



