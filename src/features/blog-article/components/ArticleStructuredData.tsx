import type { BlogArticle } from "@/types/blog";

import {
  getSafeSourceUrl,
} from "../article.utils";

export default function ArticleStructuredData({
  article,
}: {
  article: BlogArticle;
}) {
  const configured =
    process.env.NEXT_PUBLIC_SITE_URL;

  if (
    !configured ||
    !article.author ||
    !article.publishedAt
  ) {
    return null;
  }

  let origin: string;

  try {
    const parsed = new URL(configured);

    if (
      parsed.protocol !== "https:" ||
      parsed.hostname === "localhost" ||
      parsed.hostname === "127.0.0.1"
    ) {
      return null;
    }

    origin = parsed.origin;
  } catch {
    return null;
  }

  const url = `${origin}/blog/${article.slug}`;

  const image =
    article.cover.src &&
    !article.cover.temporary
      ? getSafeSourceUrl(
          new URL(article.cover.src, origin).href
        )
      : null;

  const data = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    url,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    headline: article.title,
    description: article.excerpt,
    datePublished: article.publishedAt,

    ...(article.updatedAt
      ? { dateModified: article.updatedAt }
      : {}),

    ...(image ? { image: [image] } : {}),

    author: {
      "@type": "Person",
      name: article.author,

      ...(article.author === "Yousaf Abbas"
        ? { url: `${origin}/about` }
        : {}),
    },

    publisher: {
      "@type": "Person",
      name: "Yousaf Abbas",
      url: `${origin}/about`,
    },

    inLanguage: "en",
    keywords: article.tags.join(", "),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(
          /</g,
          "\\u003c"
        ),
      }}
    />
  );
}