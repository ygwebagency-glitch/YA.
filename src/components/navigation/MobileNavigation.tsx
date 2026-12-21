"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import { createPortal } from "react-dom";

import { usePathname } from "next/navigation";

import {
  gsap,
  useGSAP,
} from "@/animations/gsap.config";

import {
  createMobileMenuAnimation,
} from "@/animations/mobile-menu.animations";

import MobileMenuButton from "./MobileMenuButton";
import MobileMenuPanel from "./MobileMenuPanel";

import styles from "./mobile-navigation.module.css";

export default function MobileNavigation() {
  const pathname = usePathname();

  const [open, setOpen] = useState(false);

  const dialogRef =
    useRef<HTMLDialogElement>(null);

  const triggerRef =
    useRef<HTMLButtonElement>(null);

  const timelineRef =
    useRef<gsap.core.Timeline | null>(null);

  const closingRef = useRef(false);

  const previousPathRef = useRef(pathname);

  const finishClose = useCallback(() => {
    const dialog = dialogRef.current;

    if (dialog?.open) {
      dialog.close();
    }

    closingRef.current = false;

    setOpen(false);
  }, []);

  const closeMenu = useCallback(() => {
    if (closingRef.current) return;

    closingRef.current = true;

    const timeline = timelineRef.current;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (
      reducedMotion ||
      !timeline ||
      timeline.progress() === 0
    ) {
      finishClose();

      return;
    }

    timeline.eventCallback(
      "onReverseComplete",
      finishClose
    );

    timeline.timeScale(2).reverse();
  }, [finishClose]);

  const openMenu = useCallback(() => {
    closingRef.current = false;

    setOpen(true);
  }, []);

  const handleNavigate = useCallback(() => {
    timelineRef.current?.kill();

    finishClose();
  }, [finishClose]);

  useGSAP(
    () => {
      if (!open) return;

      const dialog = dialogRef.current;

      if (!dialog) return;

      const html = document.documentElement;
      const body = document.body;

      const previousHtmlOverflow =
        html.style.overflow;

      const previousBodyOverflow =
        body.style.overflow;

      const motionQuery = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      );

      if (!dialog.open) {
        dialog.showModal();
      }

      html.style.overflow = "hidden";
      body.style.overflow = "hidden";

      window.dispatchEvent(
        new CustomEvent("ya:scroll-lock")
      );

      const timeline =
        createMobileMenuAnimation({
          root: dialog,
          reducedMotion: motionQuery.matches,
        });

      timelineRef.current = timeline;

      timeline.play(0);

      const focusFrame =
        requestAnimationFrame(() => {
          const closeButton =
            dialog.querySelector<HTMLButtonElement>(
              'button[aria-expanded="true"]'
            );

          closeButton?.focus({
            preventScroll: true,
          });
        });

      function handleMotionChange() {
        if (!motionQuery.matches) return;

        if (closingRef.current) {
          finishClose();
        } else {
          timeline.progress(1).pause();
        }
      }

      motionQuery.addEventListener(
        "change",
        handleMotionChange
      );

      return () => {
        cancelAnimationFrame(focusFrame);

        motionQuery.removeEventListener(
          "change",
          handleMotionChange
        );

        timeline.kill();

        timelineRef.current = null;

        closingRef.current = false;

        if (dialog.open) {
          dialog.close();
        }

        html.style.overflow =
          previousHtmlOverflow;

        body.style.overflow =
          previousBodyOverflow;

        window.dispatchEvent(
          new CustomEvent("ya:scroll-unlock")
        );

        const trigger = triggerRef.current;

        if (
          trigger &&
          trigger.isConnected &&
          trigger.getClientRects().length > 0
        ) {
          trigger.focus({
            preventScroll: true,
          });
        }
      };
    },
    {
      dependencies: [open, finishClose],
      revertOnUpdate: true,
    }
  );

  useEffect(() => {
    const desktopQuery = window.matchMedia(
      "(min-width: 1024px)"
    );

    function handleResize() {
      if (desktopQuery.matches) {
        finishClose();
      }
    }

    desktopQuery.addEventListener(
      "change",
      handleResize
    );

    return () => {
      desktopQuery.removeEventListener(
        "change",
        handleResize
      );
    };
  }, [finishClose]);

  useEffect(() => {
    if (previousPathRef.current === pathname) {
      return;
    }

    previousPathRef.current = pathname;

    if (!open) return;

    const frame = requestAnimationFrame(() => {
      finishClose();
    });

    return () => {
      cancelAnimationFrame(frame);
    };
  }, [pathname, open, finishClose]);

  return (
    <>
      <MobileMenuButton
        open={open}
        onClick={
          open ? closeMenu : openMenu
        }
        buttonRef={triggerRef}
      />

      {open &&
        createPortal(
          <dialog
            ref={dialogRef}
            id="ya-mobile-menu"
            className={styles.dialog}
            aria-label="Website navigation"
            data-lenis-prevent
            onCancel={(event) => {
              event.preventDefault();

              closeMenu();
            }}
            onClick={(event) => {
              if (
                event.target ===
                event.currentTarget
              ) {
                closeMenu();
              }
            }}
          >
            <MobileMenuPanel
              onClose={closeMenu}
              onNavigate={handleNavigate}
            />
          </dialog>,
          document.body
        )}
    </>
  );
}