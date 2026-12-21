
"use client";

import {
  useEffect,
  useRef,
  useState,
  useMemo,
  type KeyboardEvent,
} from "react";

import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";

import { Search, X } from "lucide-react";

import { gsap } from "@/animations/gsap.config";

import type { SearchItem } from "@/types/search";

import { searchPortfolio } from "./search.utils";

import SearchResults from "./SearchResults";

import styles from "./search.module.css";

interface SearchDialogProps {
  onClose: () => void;
}

export default function SearchDialog({
  onClose,
}: SearchDialogProps) {
  const router = useRouter();

  const dialogRef =
    useRef<HTMLDialogElement>(null);

  const panelRef =
    useRef<HTMLDivElement>(null);

  const inputRef =
    useRef<HTMLInputElement>(null);

  const [query, setQuery] = useState("");

  const [activeIndex, setActiveIndex] =
    useState(0);

  const results = useMemo(
    () => searchPortfolio(query),
    [query]
  );

  useEffect(() => {
    const dialog = dialogRef.current;
    const panel = panelRef.current;

    if (!dialog || !panel) return;

    const previousFocus =
      document.activeElement;

    const html = document.documentElement;
    const body = document.body;

    const previousHtmlOverflow =
      html.style.overflow;

    const previousBodyOverflow =
      body.style.overflow;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    dialog.showModal();

    html.style.overflow = "hidden";
    body.style.overflow = "hidden";

    window.dispatchEvent(
      new CustomEvent("ya:scroll-lock")
    );

    const animation = reducedMotion
      ? null
      : gsap.fromTo(
          panel,
          {
            opacity: 0,
            y: -12,
            scale: 0.98,
          },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.35,
            ease: "power3.out",
            clearProps: "opacity,transform",
          }
        );

    inputRef.current?.focus({
      preventScroll: true,
    });

    return () => {
      animation?.kill();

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

      if (
        previousFocus instanceof HTMLElement &&
        previousFocus.isConnected
      ) {
        previousFocus.focus({
          preventScroll: true,
        });
      }
    };
  }, []);

  useEffect(() => {
    document
      .getElementById(
        `ya-search-option-${activeIndex}`
      )
      ?.scrollIntoView({
        block: "nearest",
      });
  }, [activeIndex]);

  function selectResult(item: SearchItem) {
    onClose();

    router.push(item.href);
  }

  function handleKeyDown(
    event: KeyboardEvent<HTMLInputElement>
  ) {
    if (!results.length) return;

    if (event.key === "ArrowDown") {
      event.preventDefault();

      setActiveIndex((previous) =>
        (previous + 1) % results.length
      );
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();

      setActiveIndex((previous) =>
        (previous - 1 + results.length) %
        results.length
      );
    }

    if (event.key === "Enter") {
      event.preventDefault();

      const item = results[activeIndex];

      if (item) {
        selectResult(item);
      }
    }
  }

  return createPortal(
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-label="Search portfolio"
      data-lenis-prevent
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        ref={panelRef}
        className={styles.panel}
      >
        <div className={styles.searchHeader}>
          <Search
            size={23}
            strokeWidth={1.6}
            className={styles.searchIcon}
            aria-hidden="true"
          />

          <input
            ref={inputRef}
            type="text"
            role="combobox"
            aria-label="Search pages and services"
            aria-autocomplete="list"
            aria-expanded={true}
            aria-controls="ya-search-results"
            aria-activedescendant={
              results.length
                ? `ya-search-option-${activeIndex}`
                : undefined
            }
            autoComplete="off"
            spellCheck={false}
            placeholder="Search anything..."
            className={styles.input}
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActiveIndex(0);
            }}
            onKeyDown={handleKeyDown}
          />

          <button
            type="button"
            className={styles.closeButton}
            onClick={onClose}
            aria-label="Close search"
          >
            <span className={styles.escapeKey}>
              ESC
            </span>

            <X
              size={19}
              className={styles.closeIcon}
              aria-hidden="true"
            />
          </button>
        </div>

        <SearchResults
          results={results}
          query={query}
          activeIndex={activeIndex}
          onActiveChange={setActiveIndex}
          onSelect={selectResult}
        />

        <div className={styles.footer}>
          <div className={styles.shortcuts}>
            <span>
              <kbd>↑</kbd>
              <kbd>↓</kbd>
              Navigate
            </span>

            <span>
              <kbd>↵</kbd>
              Open
            </span>
          </div>

          <span className={styles.brand}>
            YA<span>.</span> SEARCH
          </span>
        </div>
      </div>
    </dialog>,
    document.body
  );
}
