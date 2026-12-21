export type ContactMode =
  | "brief"
  | "booking"
  | "message";

export interface ContactIdentity {
  name: string;
  email: string;
  company: string;
}

export interface ProjectBriefData
  extends ContactIdentity {
  service: string;
  budget: string;
  timeline: string;
  requirements: string;
  website: string;
}

export interface BookingRequestData
  extends ContactIdentity {
  date: string;
  time: string;
  timezone: string;
  topic: string;
}

export interface QuickMessageData
  extends ContactIdentity {
  message: string;
}

export interface ContactServiceOption {
  id: string;
  label: string;
  categoryId?: "shopify" | "ebay";
}

export type ContactErrors =
  Record<string, string>;
