export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  quote: string;
  project: string;
  rating: number | null;
  avatar: string | null;
  sourceUrl: string | null;
  verified: boolean;
  approvedForPublication: boolean;
  featured: boolean;
  enabled: boolean;
  order: number;
}