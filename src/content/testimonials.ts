import type { Testimonial } from "@/types/testimonials";

export const testimonialsContent: Testimonial[] = [
  // Add genuine, approved client testimonials here.
];

export function getPublishedTestimonials(): Testimonial[] {
  return testimonialsContent
    .filter(
      (item) =>
        item.enabled &&
        item.verified &&
        item.approvedForPublication
    )
    .sort((a, b) => a.order - b.order);
}

export function getHomepageTestimonials(): Testimonial[] {
  const published = getPublishedTestimonials();

  const featured = published.filter(
    (item) => item.featured
  );

  return (
    featured.length ? featured : published
  ).slice(0, 5);
}

