import { Suspense } from "react";
import type { Metadata } from "next";

import { notFound } from "next/navigation";

import {
  getActiveProjects,
} from "@/content/projects";

import {
  getCaseStudy,
} from "@/content/case-studies";

import {
  isProjectPublished,
} from "@/config/project-publication";

import {
  createPageMetadata,
} from "@/lib/seo/metadata";

import {
  CaseStudyPage,
} from "@/features/case-study";

interface ProjectRouteProps {
  params: Promise<{
    slug: string;
  }>;
}

function resolveProject(slug: string) {
  const project = getActiveProjects().find(
    item => item.slug === slug
  );

  const detail = getCaseStudy(slug);

  if (
    !project ||
    !detail ||
    !isProjectPublished(slug)
  ) {
    notFound();
  }

  return { project, detail };
}

export function generateStaticParams() {
  return getActiveProjects()
    .filter(
      project =>
        isProjectPublished(project.slug) &&
        Boolean(getCaseStudy(project.slug))
    )
    .map(project => ({
      slug: project.slug,
    }));
}

export async function generateMetadata({
  params,
}: ProjectRouteProps): Promise<Metadata> {
  const { slug } = await params;

  const { project, detail } =
    resolveProject(slug);

  return createPageMetadata({
    title: detail.seo.title,

    description: detail.seo.description,

    path: `/work/${project.slug}`,

    primaryKeyword:
      detail.seo.primaryKeyword,

    relatedKeywords: [
      ...detail.seo.relatedKeywords,
    ],

    searchQuestions: [
      ...detail.seo.searchQuestions,
    ],
  });
}

async function ProjectRouteContent({
  params,
}: ProjectRouteProps) {
  const { slug } = await params;

  const { project, detail } =
    resolveProject(slug);

  return (
    <CaseStudyPage
      project={project}
      detail={detail}
    />
  );
}

function ProjectRouteFallback() {
  return (
    <main
      aria-busy="true"
      aria-label="Loading case study"
      style={{
        minHeight: "75vh",
        background: "#0B1012",
        padding: "32px 20px",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        <p
          style={{
            color: "#E8845C",
            fontSize: "12px",
            letterSpacing: ".12em",
            marginBottom: "24px",
          }}
        >
          YA. / CASE STUDY
        </p>

        <div
          aria-hidden="true"
          style={{
            width: "75%",
            maxWidth: "680px",
            height: "clamp(42px, 6vw, 72px)",
            background: "#1A2528",
            borderRadius: "12px",
            marginBottom: "20px",
          }}
        />

        <div
          aria-hidden="true"
          style={{
            minHeight: "280px",
            borderRadius: "24px",
            border: "1px solid #35484D",
            background:
              "linear-gradient(135deg, #141D20, #0F1619)",
          }}
        />

        <p
          role="status"
          style={{
            color: "#93A3A5",
            marginTop: "20px",
            fontSize: "13px",
          }}
        >
          Loading case study...
        </p>
      </div>
    </main>
  );
}

export default function ProjectRoute(
  props: ProjectRouteProps
) {
  return (
    <Suspense fallback={<ProjectRouteFallback />}>
      <ProjectRouteContent {...props} />
    </Suspense>
  );
}