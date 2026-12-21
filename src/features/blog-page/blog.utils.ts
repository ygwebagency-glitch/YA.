import type {
  BlogArticle,
} from "@/types/blog";

export function getReadingTime(
  article: BlogArticle
): number | null {
  const text = article.sections
    .flatMap(section => [
      section.heading,
      ...section.paragraphs,
      ...(section.bullets ?? []),
    ])
    .join(" ")
    .trim();

  if (!text) return null;

  return Math.max(
    1,
    Math.ceil(text.split(/\s+/).length / 220)
  );
}

export function formatArticleDate(
  value: string | null
): string | null {
  if (!value) return null;

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return null;
  }

  return new Intl.DateTimeFormat(
    "en-US",
    {
      month: "short",
      day: "numeric",
      year: "numeric",
      timeZone: "UTC",
    }
  ).format(date);
}