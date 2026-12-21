import type { BlogArticle } from "@/types/blog";

export function getRelatedArticles(
  article: BlogArticle,
  articles: readonly BlogArticle[]
): BlogArticle[] {
  return articles
    .filter(item => item.id !== article.id)
    .map(item => ({
      article: item,
      score:
        (item.category === article.category ? 5 : 0) +
        item.tags.filter(
          tag => article.tags.includes(tag)
        ).length,
    }))
    .sort((a, b) =>
      b.score - a.score ||
      a.article.order - b.article.order
    )
    .slice(0, 3)
    .map(item => item.article);
}

export function getArticleSectionId(
  index: number
): string {
  return `article-section-${index + 1}`;
}

export function getSafeSourceUrl(
  value: string
): string | null {
  try {
    const url = new URL(value);

    return url.protocol === "https:" ||
      url.protocol === "http:"
      ? url.href
      : null;
  } catch {
    return null;
  }
}