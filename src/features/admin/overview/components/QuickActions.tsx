"use client";

import {
  Inbox,
  Briefcase,
  Wallet,
  FileText,
  ArrowRight,
} from "lucide-react";

import type {
  AdminModuleId,
} from "@/types/backend/admin";

import styles from "../overview.module.css";

const actions = [
  {
    label: "Open inbox",
    icon: Inbox,
    destination: "inbox",
  },
  {
    label: "Manage projects",
    icon: Briefcase,
    destination: "projects",
  },
  {
    label: "Manage pricing",
    icon: Wallet,
    destination: "pricing",
  },
  {
    label: "Website content",
    icon: FileText,
    destination: "content",
  },
] as const;

export function QuickActions({
  onNavigate,
}: {
  onNavigate: (id: AdminModuleId) => void;
}) {
  return (
    <section className={styles.quickActions}>
      <h2>Quick access</h2>

      <div className={styles.quickGrid}>
        {actions.map(action => {
          const Icon = action.icon;

          return (
            <button
              key={action.destination}
              type="button"
              onClick={() =>
                onNavigate(action.destination)
              }
            >
              <Icon size={20} />
              <span>{action.label}</span>
              <ArrowRight size={16} />
            </button>
          );
        })}
      </div>
    </section>
  );
}