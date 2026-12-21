import {
  UserRound,
  Mail,
  Building2,
  Phone,
  Globe,
  MapPin,
  Briefcase,
  MessagesSquare,
  CalendarDays,
} from "lucide-react";

import type {
  ClientRecord,
} from "@/types/backend/clients";

import styles from "../clients.module.css";

export function ClientProfilePanel({
  client,
}: {
  client: ClientRecord | null;
}) {
  if (!client) {
    return (
      <aside className={styles.panel}>
        <div className={styles.panelHeader}>
          <div>
            <h2>Client profile</h2>
            <p>Relationship overview</p>
          </div>
        </div>

        <div className={styles.empty}>
          <UserRound
            size={34}
            aria-hidden="true"
          />

          <h3>No client selected</h3>

          <p>
            Select an available client to view
            contact details and relationship history.
          </p>
        </div>
      </aside>
    );
  }

  const details = [
    {
      label: "Email",
      value: client.email,
      Icon: Mail,
    },
    {
      label: "Company",
      value: client.company,
      Icon: Building2,
    },
    {
      label: "Phone",
      value: client.phone,
      Icon: Phone,
    },
    {
      label: "Website",
      value: client.website,
      Icon: Globe,
    },
    {
      label: "Country",
      value: client.country,
      Icon: MapPin,
    },
  ];

  const activity = [
    {
      label: "Projects",
      value: client.projectCount,
      Icon: Briefcase,
    },
    {
      label: "Conversations",
      value: client.conversationCount,
      Icon: MessagesSquare,
    },
    {
      label: "Bookings",
      value: client.bookingCount,
      Icon: CalendarDays,
    },
  ];

  return (
    <aside className={styles.panel}>
      <div className={styles.panelHeader}>
        <div>
          <h2>Client profile</h2>
          <p>{client.name}</p>
        </div>
      </div>

      <div className={styles.profileDetails}>
        {details.map(({ label, value, Icon }) => (
          <div
            className={styles.detail}
            key={label}
          >
            <Icon size={17} aria-hidden="true" />

            <div>
              <small>{label}</small>
              <strong>
                {value || "Not provided"}
              </strong>
            </div>
          </div>
        ))}
      </div>

      <div className={styles.activity}>
        <h3>Relationship history</h3>

        {activity.map(({ label, value, Icon }) => (
          <div
            className={styles.activityRow}
            key={label}
          >
            <Icon size={17} aria-hidden="true" />
            <span>{label}</span>
            <strong>{value}</strong>
          </div>
        ))}
      </div>
    </aside>
  );
}