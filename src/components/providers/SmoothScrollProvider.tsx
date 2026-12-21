"use client";

import {
  useEffect,
  useRef,
  type ReactNode,
} from "react";

import { usePathname } from "next/navigation";

import Lenis from "lenis";

import {
  gsap,
  ScrollTrigger,
} from "@/animations/gsap.config";

import "lenis/dist/lenis.css";

interface SmoothScrollProviderProps {
  children: ReactNode;
}

const SCROLL_STORAGE_PREFIX =
  "ya-route-scroll:";

function getScrollStorageKey(
  pathname: string
) {
  return `${SCROLL_STORAGE_PREFIX}${pathname}`;
}

function readSavedScroll(
  pathname: string
): number | null {
  try {
    const saved =
      window.sessionStorage.getItem(
        getScrollStorageKey(pathname)
      );

    if (!saved) return null;

    const scrollY = Number(saved);

    return Number.isFinite(scrollY) &&
      scrollY >= 0
      ? scrollY
      : null;
  } catch (error) {
    console.warn(
      "Unable to read saved route scroll position.",
      error
    );

    return null;
  }
}

function saveScroll(
  pathname: string,
  scrollY: number
) {
  try {
    window.sessionStorage.setItem(
      getScrollStorageKey(pathname),
      String(Math.max(scrollY, 0))
    );
  } catch (error) {
    console.warn(
      "Unable to save route scroll position.",
      error
    );
  }
}

export default function SmoothScrollProvider({
  children,
}: SmoothScrollProviderProps) {
  const pathname = usePathname();
  const pathnameRef =
    useRef(pathname);
  const initialPathRef =
    useRef(true);

  useEffect(() => {
    const html = document.documentElement;
    const previousScrollRestoration =
      window.history.scrollRestoration;

    window.history.scrollRestoration =
      "manual";

    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const scrollLocks = new Set<string>();

    let lenis: Lenis | null = null;
    let refreshFrame = 0;
    let disposed = false;
    let pendingRestore = false;
    let pendingRestoreScroll = 0;
    let restoreFallbackTimer = 0;
    let saveFrame = 0;
    let queuedContactScroll: {
      target: HTMLElement;
      offset: number;
    } | null = null;

    function scrollToPosition(
      top: number
    ) {
      if (lenis && !motionPreference.matches) {
        lenis.scrollTo(top, {
          immediate: true,
          force: true,
          lock: false,
        });
      }

      window.scrollTo({
        top,
        behavior: "instant",
      });
    }

    function restoreSavedScroll() {
      window.history.scrollRestoration =
        "manual";

      const saved = readSavedScroll(
        pathnameRef.current
      );

      if (saved === null) {
        scrollToPosition(0);
        return;
      }

      pendingRestoreScroll = saved;

      requestAnimationFrame(() => {
        if (disposed) return;

        requestAnimationFrame(() => {
          if (disposed) return;

          scrollToPosition(
            pendingRestoreScroll
          );
        });
      });

      document.fonts.ready.then(() => {
        if (disposed) return;

        requestAnimationFrame(() => {
          if (disposed) return;

          scrollToPosition(
            pendingRestoreScroll
          );
        });
      });
    }

    function saveCurrentScroll() {
      saveScroll(
        pathnameRef.current,
        window.scrollY
      );
    }

    function scheduleScrollSave() {
      if (saveFrame) return;

      saveFrame = requestAnimationFrame(() => {
        saveFrame = 0;
        saveCurrentScroll();
      });
    }

    if (
      html.hasAttribute("data-preloader-active")
    ) {
      scrollLocks.add("preloader");
    }

    function syncScrollState() {
      if (!lenis) return;

      const isLocked =
        scrollLocks.size > 0 ||
        html.hasAttribute(
          "data-preloader-active"
        );

      if (isLocked) {
        lenis.stop();
      } else {
        lenis.start();
      }
    }

    function updateScrollTrigger() {
      ScrollTrigger.update();
    }

    function updateLenis(time: number) {
      lenis?.raf(time * 1000);
    }

    function refreshScrollTrigger() {
      cancelAnimationFrame(refreshFrame);

      refreshFrame = requestAnimationFrame(() => {
        lenis?.resize();
        ScrollTrigger.refresh();
      });
    }

    function initializeLenis() {
      if (
        disposed ||
        lenis ||
        motionPreference.matches
      ) {
        return;
      }

      lenis = new Lenis({
        duration: 1.2,

        easing: (time: number) =>
          Math.min(
            1,
            1.001 - Math.pow(2, -10 * time)
          ),

        orientation: "vertical",
        gestureOrientation: "vertical",

        smoothWheel: true,
        syncTouch: false,

        wheelMultiplier: 1,
        touchMultiplier: 1,

        infinite: false,
        autoResize: true,
        autoRaf: false,

        anchors: {
          offset: -100,
        },

        prevent: (node) =>
          Boolean(
            node.closest("[data-lenis-prevent]")
          ),
      });

      lenis.on(
        "scroll",
        updateScrollTrigger
      );

      gsap.ticker.add(updateLenis);

      syncScrollState();
      refreshScrollTrigger();
    }

    function destroyLenis() {
      if (!lenis) return;

      gsap.ticker.remove(updateLenis);

      lenis.off(
        "scroll",
        updateScrollTrigger
      );

      lenis.destroy();
      lenis = null;
    }

    function handlePreloaderStart() {
      scrollLocks.add("preloader");
      syncScrollState();
    }

    function handlePreloaderComplete() {
      scrollLocks.delete("preloader");
      syncScrollState();
      refreshScrollTrigger();

      if (pendingRestore) {
        pendingRestore = false;
        restoreSavedScroll();
      }

      const queued = queuedContactScroll;
      queuedContactScroll = null;

      if (queued) {
        requestAnimationFrame(() => {
          scrollToContactTarget(queued.target, queued.offset);
        });
      }
    }

    function handleScrollLock() {
      scrollLocks.add("overlay");
      syncScrollState();
    }

    function handleScrollUnlock() {
      scrollLocks.delete("overlay");
      syncScrollState();
      refreshScrollTrigger();
    }

    function scrollToContactTarget(
      target: HTMLElement,
      offset: number
    ) {
      if (!target?.isConnected) return;

      if (
        html.hasAttribute("data-preloader-active") ||
        scrollLocks.size > 0
      ) {
        queuedContactScroll = { target, offset };
        return;
      }

      if (lenis && !motionPreference.matches) {
        lenis.scrollTo(target, {
          offset,
          duration: 0.9,
          lock: false,
        });
        return;
      }

      const top =
        window.scrollY +
        target.getBoundingClientRect().top +
        offset;

      window.scrollTo({
        top,
        behavior: motionPreference.matches
          ? "instant"
          : "smooth",
      });
    }

    function handleScrollToContactForm(event: Event) {
      const request = event as CustomEvent<{
        target: HTMLElement;
        offset: number;
      }>;

      scrollToContactTarget(
        request.detail.target,
        request.detail.offset
      );
    }

    function handlePageHide() {
      saveCurrentScroll();
    }

    function handleMotionChange() {
      if (motionPreference.matches) {
        destroyLenis();
      } else {
        initializeLenis();
      }
    }

    const observer = new MutationObserver(() => {
      if (
        html.hasAttribute(
          "data-preloader-active"
        )
      ) {
        scrollLocks.add("preloader");
      } else {
        scrollLocks.delete("preloader");
      }

      syncScrollState();
    });

    observer.observe(html, {
      attributes: true,
      attributeFilter: [
        "data-preloader-active",
      ],
    });

    window.addEventListener(
      "ya:preloader-start",
      handlePreloaderStart
    );

    window.addEventListener(
      "ya:preloader-complete",
      handlePreloaderComplete
    );

    window.addEventListener(
      "ya:scroll-lock",
      handleScrollLock
    );

    window.addEventListener(
      "ya:scroll-unlock",
      handleScrollUnlock
    );

    window.addEventListener(
      "ya:scroll-to-contact-form",
      handleScrollToContactForm
    );

    window.addEventListener(
      "scroll",
      scheduleScrollSave,
      { passive: true }
    );

    window.addEventListener(
      "pagehide",
      handlePageHide
    );

    motionPreference.addEventListener(
      "change",
      handleMotionChange
    );

    initializeLenis();

    const navigationEntry =
      performance.getEntriesByType(
        "navigation"
      )[0] as
        | PerformanceNavigationTiming
        | undefined;

    if (
      navigationEntry?.type === "reload"
    ) {
      pendingRestore = true;

      restoreFallbackTimer = window.setTimeout(() => {
        if (
          disposed ||
          !pendingRestore ||
          html.hasAttribute(
            "data-preloader-active"
          )
        ) {
          return;
        }

        restoreSavedScroll();
        pendingRestore = false;
      }, 100);
    } else {
      scrollToPosition(0);
    }

    document.fonts.ready.then(() => {
      if (!disposed) {
        refreshScrollTrigger();
      }
    });

    return () => {
      disposed = true;

      cancelAnimationFrame(refreshFrame);
      window.clearTimeout(
        restoreFallbackTimer
      );

      observer.disconnect();

      window.removeEventListener(
        "ya:preloader-start",
        handlePreloaderStart
      );

      window.removeEventListener(
        "ya:preloader-complete",
        handlePreloaderComplete
      );

      window.removeEventListener(
        "ya:scroll-lock",
        handleScrollLock
      );

      window.removeEventListener(
        "ya:scroll-unlock",
        handleScrollUnlock
      );

      window.removeEventListener(
        "ya:scroll-to-contact-form",
        handleScrollToContactForm
      );

      window.removeEventListener(
        "scroll",
        scheduleScrollSave
      );

      window.removeEventListener(
        "pagehide",
        handlePageHide
      );

      motionPreference.removeEventListener(
        "change",
        handleMotionChange
      );

      destroyLenis();
      scrollLocks.clear();

      cancelAnimationFrame(saveFrame);

      window.history.scrollRestoration =
        previousScrollRestoration;
    };
  }, []);

  useEffect(() => {
    window.history.scrollRestoration =
      "manual";

    if (!initialPathRef.current) {
      saveScroll(
        pathnameRef.current,
        window.scrollY
      );
    }

    pathnameRef.current = pathname;

    if (initialPathRef.current) {
      initialPathRef.current = false;
    } else {
      requestAnimationFrame(() => {
        window.scrollTo({
          top: 0,
          behavior: "instant",
        });
      });
    }

    const refreshFrame = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      cancelAnimationFrame(refreshFrame);
    };
  }, [pathname]);

  return <>{children}</>;
}
