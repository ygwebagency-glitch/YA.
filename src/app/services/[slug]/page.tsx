import { Suspense as RouteSuspense } from "react";
import type { Metadata } from "next";

import { notFound } from "next/navigation";

import {
  getActiveServicePages,
  getServicePageBySlug,
} from "@/content/services-page";

import {
  getServiceDetail,
} from "@/content/service-details";

import {
  isServicePublished,
} from "@/config/service-publication";

import { getCategoryMetadata, getServiceMetadata } from "@/content/service-catalog";
import type { ServiceCategoryId } from "@/types/service-catalog";
import ServiceCategoryLandingPage from "@/features/services-page/ServiceCategoryLandingPage";

import {
  createPageMetadata,
} from "@/lib/seo/metadata";

import {
  ServiceDetailPage,
} from "@/features/service-detail";

interface ServiceRouteProps {
  params: Promise<{
    slug: string;
  }>;
}

export function generateStaticParams() {
  return [
    { slug: "shopify" },
    { slug: "ebay" },
    ...getActiveServicePages().map(service => ({ slug: service.slug })),
  ];
}

export async function generateMetadata({
  params,
}: ServiceRouteProps): Promise<Metadata> {
  const { slug } = await params;

  if (slug === "shopify" || slug === "ebay") {
    return createPageMetadata(getCategoryMetadata(slug as ServiceCategoryId));
  }

  const service = getServicePageBySlug(slug);
  const detail = service ? getServiceDetail(service.slug) : undefined;

  if (
    !service ||
    !isServicePublished(service.slug) ||
    !detail
  ) {
    notFound();
  }

  const seo = getServiceMetadata(service);

  return createPageMetadata({
    ...seo,
  });
}

async function ServiceRouteContent({
  params,
}: ServiceRouteProps) {
  const { slug } = await params;

  if (slug === "shopify" || slug === "ebay") {
    return <ServiceCategoryLandingPage categoryId={slug as ServiceCategoryId} />;
  }

  const service = getServicePageBySlug(slug);
  const detail = service ? getServiceDetail(service.slug) : undefined;

  if (
    !service ||
    !isServicePublished(service.slug) ||
    !detail
  ) {
    notFound();
  }

  return (
    <ServiceDetailPage
      service={service}
      detail={detail}
    />
  );
}

function ServiceRouteFallback() {
  return (
    <main
      aria-busy="true"
      aria-label="Loading service details"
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
            letterSpacing: "0.12em",
            marginBottom: "28px",
          }}
        >
          YA. / SERVICE DETAILS
        </p>

        <div
          aria-hidden="true"
          style={{
            width: "75%",
            maxWidth: "680px",
            height: "clamp(42px, 6vw, 72px)",
            background: "#1A2528",
            borderRadius: "12px",
            marginBottom: "16px",
          }}
        />

        <div
          aria-hidden="true"
          style={{
            width: "55%",
            height: "24px",
            background: "#141D20",
            borderRadius: "8px",
            marginBottom: "32px",
          }}
        />

        <div
          aria-hidden="true"
          style={{
            width: "100%",
            minHeight: "280px",
            background:
              "linear-gradient(135deg, #141D20, #0F1619)",
            border: "1px solid #35484D",
            borderRadius: "20px",
          }}
        />

        <p
          role="status"
          style={{
            color: "#93A3A5",
            fontSize: "13px",
            marginTop: "20px",
          }}
        >
          Loading service details...
        </p>
      </div>
    </main>
  );
}

export default function ServiceRoute(
  props: ServiceRouteProps
) {
  return (
    <RouteSuspense fallback={<ServiceRouteFallback />}>
      <ServiceRouteContent {...props} />
    </RouteSuspense>
  );
}
