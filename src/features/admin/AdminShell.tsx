"use client";

import {
  useEffect,
  useRef,
  useState,
} from "react";

import { adminNavigation } from "@/config/admin-navigation";
import type { AdminModuleId } from "@/types/backend/admin";

import { AdminSidebar } from "./components/AdminSidebar";
import { AdminTopbar } from "./components/AdminTopbar";
import {
  AdminModulePlaceholder,
} from "./components/AdminModulePlaceholder";

import { AdminOverview } from "./overview/AdminOverview";
import { AdminInbox } from "./inbox/AdminInbox";
import { AdminClients } from "./clients/AdminClients";
import { AdminProjects } from "./projects/AdminProjects";
import styles from "./admin.module.css";

export function AdminShell({
  preview = false,
}: {
  preview?: boolean;
}) {
  const [active, setActive] =
    useState<AdminModuleId>("overview");

  const [collapsed, setCollapsed] =
    useState(false);

  const [mobileOpen, setMobileOpen] =
    useState(false);

  const dialogRef =
    useRef<HTMLDialogElement>(null);

  const mainRef =
    useRef<HTMLElement>(null);

  const current =
    adminNavigation.find(item => item.id === active)
    ?? adminNavigation[0];

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    if (mobileOpen && !dialog.open) {
      dialog.showModal();
    } else if (!mobileOpen && dialog.open) {
      dialog.close();
    }
  }, [mobileOpen]);

  useEffect(() => {
    const media = window.matchMedia(
      "(min-width: 1024px)"
    );

    const handleChange = () => {
      if (media.matches) {
        setMobileOpen(false);
      }
    };

    media.addEventListener("change", handleChange);

    return () => {
      media.removeEventListener(
        "change",
        handleChange
      );
    };
  }, []);

  function navigate(id: AdminModuleId) {
    setActive(id);
    setMobileOpen(false);

    dialogRef.current?.close();

    requestAnimationFrame(() => {
      mainRef.current?.focus();
    });
  }

  return (
    <div
      className={styles.shell}
      data-collapsed={collapsed}
    >
      <div className={styles.desktopSidebar}>
        <AdminSidebar
          active={active}
          collapsed={collapsed}
          onNavigate={navigate}
          onToggle={() => setCollapsed(value => !value)}
        />
      </div>

      <div className={styles.workspace}>
        <AdminTopbar
          current={current}
          preview={preview}
          onOpenMenu={() => setMobileOpen(true)}
          onNavigate={navigate}
        />

        <main
          ref={mainRef}
          tabIndex={-1}
          className={styles.main}
          aria-label={current.label}
        >
          {active === "overview" ? (
            <AdminOverview onNavigate={navigate} />
          ) : (
            active === "inbox" ? (
            <AdminInbox />
          ) : (
            active === "clients" ? (
              <AdminClients />
            ) : (
              active === "projects" ? (
              <AdminProjects />
            ) : (
              <AdminModulePlaceholder item={current} />
            )
            )
          )
          )}
        </main>
      </div>

      <dialog
        ref={dialogRef}
        className={styles.mobileDialog}
        aria-label="Admin navigation"
        onClose={() => setMobileOpen(false)}
        onClick={event => {
          if (event.target === event.currentTarget) {
            setMobileOpen(false);
          }
        }}
      >
        <AdminSidebar
          active={active}
          collapsed={false}
          mobile
          onNavigate={navigate}
          onToggle={() => setMobileOpen(false)}
        />
      </dialog>
    </div>
  );
}