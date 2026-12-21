import type {
  Testimonial,
} from "@/types/testimonials";

export function isValidRating(
  rating: number | null
): rating is number {
  return (
    typeof rating === "number" &&
    Number.isInteger(rating) &&
    rating >= 1 &&
    rating <= 5
  );
}

export function getSafeReviewSource(
  source: string | null
): string | null {
  if (!source) return null;

  try {
    const url = new URL(source);

    if (
      url.protocol !== "https:" ||
      url.username ||
      url.password
    ) {
      return null;
    }

    return url.href;
  } catch {
    return null;
  }
}

export function getReviewCategory(
  item: Testimonial
): string {
  return item.project.trim() || "Other Projects";
}

export function isDisplayableReview(
  item: Testimonial
): boolean {
  return Boolean(
    item.enabled &&
    item.verified &&
    item.approvedForPublication &&
    item.name.trim() &&
    item.quote.trim()
  );
}