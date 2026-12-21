"use client";

import {
  Inbox,
  CalendarDays,
  Briefcase,
  ArrowUpRight,
} from "lucide-react";

import type {
  AdminModuleId,
} from "@/types/backend/admin";

import styles from "../overview.module.css";

const activities = [
  {
    title: "Client inquiries",
    description: "Incoming messages and project briefs",
    icon: Inbox,
    destination: "inbox",
  },
  {
    title: "Booking requests",
    description: "Consultations and appointments",
    icon: CalendarDays,
    destination: "bookings",
  },
  {
    title: "Project updates",
    description: "Milestones and project progress",
    icon: Briefcase,
    destination: "projects",
  },
] as const;

export function RecentActivity({
  onNavigate,
}: {
  onNavigate: (id: AdminModuleId) => void;
}) {
  return (
    <section className={styles.panel}>
      <div className={styles.panelHeader}>
        <div>
          <h2>Recent activity</h2>
          <p>Latest updates across your business</p>
        </div>
      </div>

      <div className={styles.activityList}>
        {activities.map(item => {
          const Icon = item.icon;

          return (
            <button
              key={item.destination}
              type="button"
              onClick={() =>
                onNavigate(item.destination)
              }
            >
              <span className={styles.activityIcon}>
                <Icon size={19} />
              </span>

              <span className={styles.activityText}>
                <strong>{item.title}</strong>
                <small>{item.description}</small>
              </span>

              <ArrowUpRight size={15} />
            </button>
          );
        })}
      </div>

      <div className={styles.panelFooter}>
        <span>Activity feed not connected</span>
      </div>
    </section>
  );
}