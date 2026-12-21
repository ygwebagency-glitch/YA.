"use client";

import {
  createContext,
  useContext,
  useCallback,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import SearchDialog from "./SearchDialog";

interface SearchContextValue {
  openSearch: () => void;
  closeSearch: () => void;
}

const SearchContext =
  createContext<SearchContextValue | null>(null);

export function useSearch() {
  const context = useContext(SearchContext);

  if (!context) {
    throw new Error(
      "useSearch must be used inside SearchProvider"
    );
  }

  return context;
}

export default function SearchProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);

  const openSearch = useCallback(() => {
    if (
      document.documentElement.hasAttribute(
        "data-preloader-active"
      ) ||
      document.querySelector("dialog[open]")
    ) {
      return;
    }

    setOpen(true);
  }, []);

  const closeSearch = useCallback(() => {
    setOpen(false);
  }, []);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      const isShortcut =
        (event.ctrlKey || event.metaKey) &&
        event.key.toLowerCase() === "k";

      if (!isShortcut) return;

      event.preventDefault();

      if (open) {
        closeSearch();
      } else {
        openSearch();
      }
    }

    window.addEventListener(
      "keydown",
      handleKeyDown
    );

    return () => {
      window.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };
  }, [open, openSearch, closeSearch]);

  return (
    <SearchContext.Provider
      value={{ openSearch, closeSearch }}
    >
      {children}

      {open && (
        <SearchDialog onClose={closeSearch} />
      )}
    </SearchContext.Provider>
  );
}