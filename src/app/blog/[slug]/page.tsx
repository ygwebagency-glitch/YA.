import { Suspense } from "react";

import type { Metadata } from "next";

import { notFound } from "next/navigation";

import {
  getArticleBySlug,
  getPublishedArticles,
} from "@/content/blog";

import {
  createPageMetadata,
} from "@/lib/seo/metadata";

import {
  BlogArticlePage,
  ArticleLoading,
} from "@/features/blog-article";

type ArticleRouteProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateMetadata({
  params,
}: ArticleRouteProps): Promise<Metadata> {
  const { slug } = await params;

  const article = getArticleBySlug(slug);

  if (!article) {
    return {
      title: "Article Not Found",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const base = createPageMetadata({
    title: article.seo.title,
    description: article.seo.description,
    path: `/blog/${article.slug}`,
    primaryKeyword: article.seo.primaryKeyword,
    relatedKeywords: [...article.seo.relatedKeywords],
    searchQuestions: [...article.seo.searchQuestions],
  });

  return {
    ...base,

    authors: article.author
      ? [{ name: article.author }]
      : undefined,

    openGraph: {
      ...base.openGraph,
      type: "article",
      title: article.title,
      description: article.excerpt,

      ...(article.publishedAt
        ? { publishedTime: article.publishedAt }
        : {}),

      ...(article.updatedAt
        ? { modifiedTime: article.updatedAt }
        : {}),

      ...(article.author
        ? { authors: [article.author] }
        : {}),

      ...(article.cover.src &&
      !article.cover.temporary
        ? {
            images: [
              {
                url: article.cover.src,
                alt: article.cover.alt,
              },
            ],
          }
        : {}),
    },
  };
}

async function ArticleContent({
  params,
}: ArticleRouteProps) {
  const { slug } = await params;

  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  return (
    <BlogArticlePage
      article={article}
      articles={getPublishedArticles()}
    />
  );
}

export default function ArticleRoute({
  params,
}: ArticleRouteProps) {
  return (
    <Suspense fallback={<ArticleLoading />}>
      <ArticleContent params={params} />
    </Suspense>
  );
}