"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

import { navigationItems, secondaryNavigation } from "@/config/navigation";

function getRouteActiveHref(
  pathname: string
): string {
  const activeItem = [...navigationItems, ...secondaryNavigation].find(
    (item) => {
      const routePathname = item.href.split("?")[0];

      if (routePathname === "/") {
        return pathname === "/";
      }

      return (
        pathname === routePathname ||
        pathname.startsWith(`${routePathname}/`)
      );
    }
  );

  return activeItem?.href ?? "";
}

export function useActiveNavigation() {
  const pathname = usePathname();

  const [activeSection, setActiveSection] =
    useState("/");

  useEffect(() => {
    if (pathname !== "/") return;

    let frame = 0;
    let disposed = false;

    function updateActiveSection() {
      if (disposed) return;

      const activationLine = Math.min(
        window.innerHeight * 0.35,
        280
      );

      let activeHref = "/";
      let nearestTop = -Infinity;

      for (const item of navigationItems) {
        const section =
          document.getElementById(
            item.sectionId
          );

        if (!section) continue;

        const rect =
          section.getBoundingClientRect();

        const isCurrentSection =
          rect.top <= activationLine &&
          rect.bottom > activationLine;

        if (
          isCurrentSection &&
          rect.top > nearestTop
        ) {
          nearestTop = rect.top;
          activeHref = item.href;
        }
      }

      setActiveSection((previous) =>
        previous === activeHref
          ? previous
          : activeHref
      );
    }

    function scheduleUpdate() {
      if (frame || disposed) return;

      frame = requestAnimationFrame(() => {
        frame = 0;
        updateActiveSection();
      });
    }

    window.addEventListener(
      "scroll",
      scheduleUpdate,
      { passive: true }
    );

    window.addEventListener(
      "resize",
      scheduleUpdate
    );

    window.addEventListener(
      "hashchange",
      scheduleUpdate
    );

    window.addEventListener(
      "ya:preloader-complete",
      scheduleUpdate
    );

    const resizeObserver =
      new ResizeObserver(scheduleUpdate);

    resizeObserver.observe(document.body);

    for (const item of navigationItems) {
      const section =
        document.getElementById(
          item.sectionId
        );

      if (section) {
        resizeObserver.observe(section);
      }
    }

    document.fonts.ready.then(() => {
      if (!disposed) {
        scheduleUpdate();
      }
    });

    scheduleUpdate();

    return () => {
      disposed = true;

      cancelAnimationFrame(frame);

      resizeObserver.disconnect();

      window.removeEventListener(
        "scroll",
        scheduleUpdate
      );

      window.removeEventListener(
        "resize",
        scheduleUpdate
      );

      window.removeEventListener(
        "hashchange",
        scheduleUpdate
      );

      window.removeEventListener(
        "ya:preloader-complete",
        scheduleUpdate
      );
    };
  }, [pathname]);

  return pathname === "/"
    ? activeSection
    : getRouteActiveHref(pathname);
}