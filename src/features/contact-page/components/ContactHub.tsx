"use client";

import {
  useState,
  useId,
  useRef,
  useEffect,
  type KeyboardEvent,
} from "react";
import { useRouter } from "next/navigation";

import {
  ClipboardList,
  CalendarDays,
  MessageCircle,
} from "lucide-react";

import {
  contactModes,
} from "@/content/contact-page";

import type {
  ContactMode,
  ContactServiceOption,
} from "@/types/contact-page";

import ProjectBrief from "./ProjectBrief";

import BookingRequest from "./BookingRequest";

import QuickMessage from "./QuickMessage";

import styles from "../contact-page.module.css";

const icons = {
  brief: ClipboardList,
  booking: CalendarDays,
  message: MessageCircle,
};

function normalizeMode(value: string | undefined): ContactMode {
  return value === "booking" || value === "message"
    ? value
    : "brief";
}

export default function ContactHub({
  services,
  requestedMode,
  requestedCategory,
  requestedService,
}: {
  services: readonly ContactServiceOption[];
  requestedMode?: string | string[];
  requestedCategory?: string | string[];
  requestedService?: string | string[];
}) {
  const router = useRouter();
  const requestedModeValue = Array.isArray(requestedMode)
    ? requestedMode[0]
    : requestedMode;
  const requestedCategoryValue = Array.isArray(requestedCategory)
    ? requestedCategory[0]
    : requestedCategory;
  const requestedServiceValue = Array.isArray(requestedService)
    ? requestedService[0]
    : requestedService;
  const [mode, setMode] = useState<ContactMode>(
    normalizeMode(requestedModeValue)
  );

  const id = useId();

  const tabRefs =
    useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const nextMode = normalizeMode(requestedModeValue);
    setMode(nextMode);

    if (requestedModeValue) {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          const panel = document.querySelector<HTMLElement>(
            `[data-contact-mode-panel="${nextMode}"]`
          );
          if (!panel) return;
          const offset = window.innerWidth <= 767 ? -88 : -112;
          window.dispatchEvent(
            new CustomEvent("ya:scroll-to-contact-form", {
              detail: { target: panel, offset },
            })
          );
        });
      });
    }
  }, [requestedModeValue]);

  function selectMode(nextMode: ContactMode) {
    setMode(nextMode);

    const params = new URLSearchParams(window.location.search);
    params.set("mode", nextMode);
    router.push(`/contact?${params.toString()}`, { scroll: false });
  }

  function handleKey(
    event: KeyboardEvent<HTMLButtonElement>,
    index: number
  ) {
    let next = index;

    if (event.key === "ArrowRight") {
      next =
        (index + 1) % contactModes.length;
    } else if (event.key === "ArrowLeft") {
      next =
        (index - 1 + contactModes.length) %
        contactModes.length;
    } else if (event.key === "Home") {
      next = 0;
    } else if (event.key === "End") {
      next = contactModes.length - 1;
    } else {
      return;
    }

    event.preventDefault();

    selectMode(contactModes[next].id);

    tabRefs.current[next]?.focus();
  }

  return (
    <div className={styles.hub}>
      <div
        className={styles.modeTabs}
        role="tablist"
        aria-label="Contact options"
      >
        {contactModes.map((item, index) => {
          const Icon = icons[item.id];

          return (
            <button
              key={item.id}
              ref={element => {
                tabRefs.current[index] = element;
              }}
              type="button"
              role="tab"
              id={`${id}-${item.id}-tab`}
              aria-controls={
                `${id}-${item.id}-panel`
              }
              aria-selected={mode === item.id}
              tabIndex={
                mode === item.id ? 0 : -1
              }
              className={styles.modeTab}
              onClick={() => selectMode(item.id)}
              onKeyDown={event =>
                handleKey(event, index)
              }
            >
              <Icon
                size={25}
                strokeWidth={1.5}
                aria-hidden="true"
              />

              <strong>{item.title}</strong>

              <small>{item.description}</small>
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        data-contact-mode-panel="brief"
        id={`${id}-brief-panel`}
        aria-labelledby={`${id}-brief-tab`}
        hidden={mode !== "brief"}
      >
        <ProjectBrief
          services={services}
          requestedCategory={requestedCategoryValue}
          requestedService={requestedServiceValue}
        />
      </div>

      <div
        role="tabpanel"
        data-contact-mode-panel="booking"
        id={`${id}-booking-panel`}
        aria-labelledby={`${id}-booking-tab`}
        hidden={mode !== "booking"}
      >
        <BookingRequest />
      </div>

      <div
        role="tabpanel"
        data-contact-mode-panel="message"
        id={`${id}-message-panel`}
        aria-labelledby={`${id}-message-tab`}
        hidden={mode !== "message"}
      >
        <QuickMessage />
      </div>
    </div>
  );
}
