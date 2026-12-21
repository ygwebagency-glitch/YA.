export const publishedBlogSlugs:
  readonly string[] = [];

export function isBlogPublished(
  slug: string
): boolean {
  return publishedBlogSlugs.includes(slug);
}