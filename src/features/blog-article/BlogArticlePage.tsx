import type { BlogArticle } from "@/types/blog";

import {
  PageShell,
  PageSection,
  PageReveal,
  PageCTA,
} from "@/components/internal-page";

import ArticleHeader from "./components/ArticleHeader";
import ArticleBody from "./components/ArticleBody";
import ArticleNavigation from "./components/ArticleNavigation";
import ArticleReferences from "./components/ArticleReferences";
import ArticleAuthor from "./components/ArticleAuthor";
import ArticleStructuredData from "./components/ArticleStructuredData";
import RelatedArticles from "./components/RelatedArticles";

import styles from "./article.module.css";

export default function BlogArticlePage({
  article,
  articles,
  preview = false,
}: {
  article: BlogArticle;
  articles: readonly BlogArticle[];
  preview?: boolean;
}) {
  return (
    <PageShell>
      {!preview && (
        <ArticleStructuredData article={article} />
      )}

      <article className={styles.article}>
        <ArticleHeader
          article={article}
          preview={preview}
        />

        <div className={styles.readingLayout}>
          <ArticleNavigation
            article={article}
            preview={preview}
          />

          <div className={styles.readingContent}>
            <ArticleBody article={article} />

            <ArticleReferences
              sources={article.sources}
            />

            <ArticleAuthor
              author={article.author}
            />
          </div>
        </div>
      </article>

      <PageSection spacing="compact">
        <PageReveal>
          <div data-internal-reveal>
            <RelatedArticles
              article={article}
              articles={articles}
              preview={preview}
            />
          </div>
        </PageReveal>
      </PageSection>

      <PageCTA
        id="article-contact"
        title="Put e-commerce ideas into practice."
        description="Discuss a Shopify storefront or eBay marketplace requirement and explore a suitable, clearly scoped next step."
        actions={[
          {
            label: "Start a Project",
            href: "/contact?mode=brief",
            variant: "primary",
          },
          {
            label: "Explore Services",
            href: "/services",
            variant: "secondary",
          },
        ]}
      />
    </PageShell>
  );
}
