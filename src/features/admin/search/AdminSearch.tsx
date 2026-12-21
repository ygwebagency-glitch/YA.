"use client";

import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from "react";

import {
  Search,
  X,
  ArrowUpRight,
} from "lucide-react";

import type {
  AdminModuleId,
} from "@/types/backend/admin";

import { adminIcons } from "../admin-icons";
import { searchAdminModules } from "./admin-search.utils";

import styles from "../workspace-tools.module.css";

export function AdminSearch({
  onNavigate,
}: {
  onNavigate: (id: AdminModuleId) => void;
}) {
  const id = useId();

  const dialogRef =
    useRef<HTMLDialogElement>(null);

  const inputRef =
    useRef<HTMLInputElement>(null);

  const triggerRef =
    useRef<HTMLButtonElement>(null);

  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  const results = useMemo(
    () => searchAdminModules(query),
    [query]
  );

  const index = Math.min(
    activeIndex,
    Math.max(0, results.length - 1)
  );

  function openSearch() {
    const dialog = dialogRef.current;

    if (!dialog || dialog.open) return;

    if (document.querySelector("dialog[open]")) {
      return;
    }

    setQuery("");
    setActiveIndex(0);

    dialog.showModal();
    inputRef.current?.focus();
  }

  useEffect(() => {
    function handleShortcut(event: KeyboardEvent) {
      if (
        (event.ctrlKey || event.metaKey) &&
        event.key.toLowerCase() === "k"
      ) {
        event.preventDefault();

        if (dialogRef.current?.open) {
          dialogRef.current.close();
        } else {
          triggerRef.current?.click();
        }
      }
    }

    window.addEventListener(
      "keydown",
      handleShortcut
    );

    return () => {
      window.removeEventListener(
        "keydown",
        handleShortcut
      );
    };
  }, []);

  function selectModule(moduleId: AdminModuleId) {
    dialogRef.current?.close();
    onNavigate(moduleId);
  }

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className={styles.searchTrigger}
        onClick={openSearch}
        aria-label="Search workspace"
        aria-haspopup="dialog"
      >
        <Search size={18} />
        <span>Search workspace</span>
        <kbd>Ctrl K</kbd>
      </button>

      <dialog
        ref={dialogRef}
        className={styles.searchDialog}
        aria-labelledby={`${id}-title`}
        onClick={event => {
          if (event.target === event.currentTarget) {
            dialogRef.current?.close();
          }
        }}
      >
        <div className={styles.dialogContent}>
          <header className={styles.dialogHeader}>
            <h2 id={`${id}-title`}>
              Workspace search
            </h2>

            <button
              type="button"
              className={styles.iconButton}
              onClick={() =>
                dialogRef.current?.close()
              }
              aria-label="Close search"
            >
              <X size={20} />
            </button>
          </header>

          <div className={styles.searchField}>
            <Search size={21} />

            <input
              ref={inputRef}
              value={query}
              placeholder="Search modules, pages and tools..."
              aria-label="Search dashboard modules"
              role="combobox"
              aria-expanded={true}
              aria-controls={`${id}-results`}
              aria-autocomplete="list"
              aria-activedescendant={
                results.length
                  ? `${id}-result-${index}`
                  : undefined
              }
              onChange={event => {
                setQuery(event.target.value);
                setActiveIndex(0);
              }}
              onKeyDown={event => {
                if (event.key === "ArrowDown") {
                  event.preventDefault();

                  setActiveIndex(
                    Math.min(
                      index + 1,
                      Math.max(0, results.length - 1)
                    )
                  );
                }

                if (event.key === "ArrowUp") {
                  event.preventDefault();

                  setActiveIndex(
                    Math.max(0, index - 1)
                  );
                }

                if (
                  event.key === "Enter" &&
                  results[index]
                ) {
                  event.preventDefault();

                  selectModule(results[index].id);
                }
              }}
            />

            {query && (
              <button
                type="button"
                className={styles.iconButton}
                aria-label="Clear search"
                onClick={() => {
                  setQuery("");
                  setActiveIndex(0);
                  inputRef.current?.focus();
                }}
              >
                <X size={17} />
              </button>
            )}
          </div>

          <p
            className={styles.resultCount}
            aria-live="polite"
          >
            {results.length} matching modules
          </p>

          <div
            id={`${id}-results`}
            role="listbox"
            aria-label="Matching modules"
            className={styles.results}
          >
            {results.map((item, position) => {
              const Icon = adminIcons[item.id];

              return (
                <div
                  key={item.id}
                  id={`${id}-result-${position}`}
                  role="option"
                  aria-selected={position === index}
                  className={styles.result}
                  data-active={position === index}
                  ref={element => {
                    if (element && position === index) {
                      element.scrollIntoView({
                        block: "nearest",
                      });
                    }
                  }}
                  onMouseDown={event =>
                    event.preventDefault()
                  }
                  onClick={() =>
                    selectModule(item.id)
                  }
                >
                  <span className={styles.resultIcon}>
                    <Icon size={19} />
                  </span>

                  <span className={styles.resultText}>
                    <strong>{item.label}</strong>
                    <small>{item.description}</small>
                  </span>

                  <ArrowUpRight size={16} />
                </div>
              );
            })}
          </div>

          {!results.length && (
            <div className={styles.empty}>
              <Search size={28} />
              <strong>No matching modules</strong>
              <p>Try a different search term.</p>
            </div>
          )}

          <footer className={styles.dialogFooter}>
            <span>Arrow keys to navigate</span>
            <span>Enter to open</span>
            <span>Esc to close</span>
          </footer>
        </div>
      </dialog>
    </>
  );
}