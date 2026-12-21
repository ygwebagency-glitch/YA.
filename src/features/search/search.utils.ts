import { searchIndex } from "@/content/search-index";
import type { SearchItem } from "@/types/search";

function normalize(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/\s+/g, " ");
}

export function searchPortfolio(
  query: string,
  limit = 8
): SearchItem[] {
  const normalizedQuery = normalize(query);

  if (!normalizedQuery) {
    const quickLinks = [
      "about",
      "services",
      "work",
      "contact",
    ];

    return quickLinks
      .map((id) =>
        searchIndex.find((item) => item.id === id)
      )
      .filter(
        (item): item is SearchItem =>
          item !== undefined
      )
      .slice(0, limit);
  }

  const tokens = normalizedQuery.split(" ");

  return searchIndex
    .map((item) => {
      const title = normalize(item.title);

      const description = normalize(
        item.description
      );

      const keywords = normalize(
        item.keywords.join(" ")
      );

      const searchableText = [
        title,
        description,
        keywords,
        item.category.toLowerCase(),
      ].join(" ");

      if (
        !tokens.every((token) =>
          searchableText.includes(token)
        )
      ) {
        return { item, score: 0 };
      }

      let score = 1;

      if (title === normalizedQuery) {
        score += 100;
      }

      if (title.startsWith(normalizedQuery)) {
        score += 50;
      }

      if (title.includes(normalizedQuery)) {
        score += 30;
      }

      if (keywords.includes(normalizedQuery)) {
        score += 20;
      }

      if (description.includes(normalizedQuery)) {
        score += 10;
      }

      return { item, score };
    })
    .filter((result) => result.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((result) => result.item);
}