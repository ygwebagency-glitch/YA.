"use client";

import { useId, useRef } from "react";

import {
  Bell,
  BellOff,
  X,
  Inbox,
  CalendarDays,
  Briefcase,
  MessageSquare,
} from "lucide-react";

import {
  getUnavailableNotifications,
} from "./notifications.data";

import styles from "../workspace-tools.module.css";

const categories = [
  {
    icon: Inbox,
    label: "New client inquiries",
  },
  {
    icon: MessageSquare,
    label: "Incoming client messages",
  },
  {
    icon: CalendarDays,
    label: "Booking requests",
  },
  {
    icon: Briefcase,
    label: "Project and milestone updates",
  },
] as const;

export function NotificationCenter() {
  const id = useId();

  const dialogRef =
    useRef<HTMLDialogElement>(null);

  const snapshot =
    getUnavailableNotifications();

  function openNotifications() {
    if (document.querySelector("dialog[open]")) {
      return;
    }

    dialogRef.current?.showModal();
  }

  return (
    <>
      <button
        type="button"
        className={styles.iconButton}
        onClick={openNotifications}
        aria-label="Open notification center"
        aria-haspopup="dialog"
        title="Notifications"
      >
        <Bell size={20} />
      </button>

      <dialog
        ref={dialogRef}
        className={styles.notificationDialog}
        aria-labelledby={`${id}-title`}
        onClick={event => {
          if (event.target === event.currentTarget) {
            dialogRef.current?.close();
          }
        }}
      >
        <div className={styles.notificationContent}>
          <header className={styles.dialogHeader}>
            <div>
              <h2 id={`${id}-title`}>
                Notifications
              </h2>

              <p>Business updates and alerts</p>
            </div>

            <button
              type="button"
              className={styles.iconButton}
              onClick={() =>
                dialogRef.current?.close()
              }
              aria-label="Close notifications"
            >
              <X size={21} />
            </button>
          </header>

          <div className={styles.notificationStatus}>
            {snapshot.available
              ? "Connected"
              : "Service not connected"}
          </div>

          <div className={styles.empty}>
            <span className={styles.largeIcon}>
              <BellOff size={28} />
            </span>

            <strong>
              Notification service unavailable
            </strong>

            <p>
              Business alerts will appear here
              after backend integration.
            </p>
          </div>

          <section className={styles.notificationCategories}>
            <h3>Planned notification types</h3>

            {categories.map(item => {
              const Icon = item.icon;

              return (
                <div key={item.label}>
                  <Icon size={18} />
                  <span>{item.label}</span>
                </div>
              );
            })}
          </section>

          <footer className={styles.dialogFooter}>
            <span>Last sync: Not connected</span>
          </footer>
        </div>
      </dialog>
    </>
  );
}