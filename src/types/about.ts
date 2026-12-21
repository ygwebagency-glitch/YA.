export type AboutCapabilityIcon =
  | "code"
  | "responsive"
  | "performance"
  | "design";

export interface AboutImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  temporary: boolean;
}

export interface AboutCapability {
  id: string;
  title: string;
  description: string;
  icon: AboutCapabilityIcon;
}

export interface AboutTechnology {
  id: string;
  name: string;
  category: string;
}

export interface AboutContentData {
  eyebrow: string;

  heading: {
    firstLine: string;
    accent: string;
  };

  name: string;
  role: string;

  introduction: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
  };

  availability: {
    active: boolean;
    label: string;
  };

  images: {
    portrait: AboutImage;
    workspace: AboutImage;
    development: AboutImage;
  };

  capabilities: AboutCapability[];
  technologies: AboutTechnology[];

  resume: {
    title: string;
    description: string;
    file: string | null;
    enabled: boolean;
  };

  action: {
    label: string;
    href: string;
  };
}
