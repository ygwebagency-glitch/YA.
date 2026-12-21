export const publishedProjectSlugs:
  readonly string[] = [
    "sadamart",
  ];

export function isProjectPublished(
  slug: string
): boolean {
  return publishedProjectSlugs.includes(slug);
}
