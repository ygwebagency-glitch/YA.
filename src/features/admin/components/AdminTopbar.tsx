"use client";

import {
  Menu,
  ChevronRight,
  CircleAlert,
} from "lucide-react";

import type {
  AdminModuleId,
  AdminNavigationItem,
} from "@/types/backend/admin";

import { AdminSearch } from "../search/AdminSearch";

import {
  NotificationCenter,
} from "../notifications/NotificationCenter";

import styles from "../admin.module.css";

interface AdminTopbarProps {
  current: AdminNavigationItem;
  preview: boolean;
  onOpenMenu: () => void;
  onNavigate: (id: AdminModuleId) => void;
}

export function AdminTopbar({
  current,
  preview,
  onOpenMenu,
  onNavigate,
}: AdminTopbarProps) {
  return (
    <header className={styles.topbar}>
      <div className={styles.topbarStart}>
        <button
          type="button"
          className={`${styles.iconButton} ${styles.mobileToggle}`}
          onClick={onOpenMenu}
          aria-label="Open navigation"
        >
          <Menu size={22} />
        </button>

        <div className={styles.breadcrumb}>
          <span>Workspace</span>
          <ChevronRight size={14} />
          <strong>{current.label}</strong>
        </div>
      </div>

      <div className={styles.topbarEnd}>
        {preview && (
          <span
            className={styles.previewStatus}
            title="Development preview"
          >
            <CircleAlert size={14} />
            <span>Development preview</span>
          </span>
        )}

        <AdminSearch onNavigate={onNavigate} />

        <NotificationCenter />

        <div
          className={styles.avatar}
          aria-label="YA. Studio workspace"
        >
          YA
        </div>
      </div>
    </header>
  );
}