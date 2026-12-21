"use client";
import Footer from "@/features/footer/Footer";

import type { ReactNode } from "react";

import { usePathname } from "next/navigation";

import SmoothScrollProvider from
  "./SmoothScrollProvider";

import SpotlightPreloader from
  "@/features/preloader/spotlight";

import SearchProvider from
  "@/features/search/SearchProvider";

import CustomCursor from
  "@/components/motion/CustomCursor";

import { Navbar } from
  "@/components/navigation";

export default function Providers({
  children,
}: {
  children: ReactNode;
}) {
  const pathname = usePathname();

  const isAdminRoute =
    pathname === "/admin" ||
    pathname.startsWith("/admin/");

  if (isAdminRoute) {
    return <>{children}</>;
  }

  return (
    <SmoothScrollProvider>
      <SearchProvider>
        <SpotlightPreloader />

        <Navbar />

        {children}

        <Footer />
        <CustomCursor />
      </SearchProvider>
    </SmoothScrollProvider>
  );
}