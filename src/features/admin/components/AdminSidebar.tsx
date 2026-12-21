"use client";

import {
  PanelLeftClose,
  PanelLeftOpen,
  ShieldCheck,
  X,
} from "lucide-react";

import { adminNavigation } from "@/config/admin-navigation";
import type { AdminModuleId } from "@/types/backend/admin";

import { adminIcons } from "../admin-icons";
import styles from "../admin.module.css";

interface AdminSidebarProps {
  active: AdminModuleId;
  collapsed: boolean;
  mobile?: boolean;
  onNavigate: (id: AdminModuleId) => void;
  onToggle: () => void;
}

export function AdminSidebar({
  active,
  collapsed,
  mobile = false,
  onNavigate,
  onToggle,
}: AdminSidebarProps) {
  const compact = collapsed && !mobile;

  return (
    <aside
      className={styles.sidebar}
      data-collapsed={compact}
    >
      <div className={styles.brandRow}>
        <div className={styles.brand}>
          <span>YA.</span>
          {!compact && <strong>Studio</strong>}
        </div>

        <button
          type="button"
          className={styles.iconButton}
          onClick={onToggle}
          aria-label={
            mobile
              ? "Close navigation"
              : compact
                ? "Expand sidebar"
                : "Collapse sidebar"
          }
        >
          {mobile ? <X size={19} /> :
            compact ? <PanelLeftOpen size={19} /> :
              <PanelLeftClose size={19} />}
        </button>
      </div>

      <nav
        className={styles.navigation}
        aria-label="Admin navigation"
      >
        {(["workspace", "management"] as const)
          .map(group => (
            <div
              key={group}
              className={styles.navGroup}
            >
              {!compact && (
                <p className={styles.navHeading}>
                  {group}
                </p>
              )}

              {adminNavigation
                .filter(item => item.group === group)
                .map(item => {
                  const Icon = adminIcons[item.id];
                  const selected = active === item.id;

                  return (
                    <button
                      key={item.id}
                      type="button"
                      className={styles.navItem}
                      data-active={selected}
                      aria-current={
                        selected ? "page" : undefined
                      }
                      aria-label={item.label}
                      title={compact ? item.label : undefined}
                      onClick={() => onNavigate(item.id)}
                    >
                      <Icon size={19} strokeWidth={1.7} />

                      {!compact && (
                        <span>{item.label}</span>
                      )}
                    </button>
                  );
                })}
            </div>
          ))}
      </nav>

      <div className={styles.sidebarFooter}>
        <ShieldCheck size={18} />

        {!compact && (
          <div>
            <strong>Private workspace</strong>
            <small>YA. Studio</small>
          </div>
        )}
      </div>
    </aside>
  );
}