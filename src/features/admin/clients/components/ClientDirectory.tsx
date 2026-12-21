"use client";

import {
  Search,
  ContactRound,
  ArrowUpRight,
} from "lucide-react";

import type {
  ClientFilter,
  ClientRecord,
  ClientSnapshot,
} from "@/types/backend/clients";

import { clientFilters } from "../clients.data";

import styles from "../clients.module.css";

interface ClientDirectoryProps {
  snapshot: ClientSnapshot;
  query: string;
  filter: ClientFilter;
  selectedId: string | null;
  onQueryChange: (value: string) => void;
  onFilterChange: (value: ClientFilter) => void;
  onSelect: (id: string) => void;
}

function initials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map(part => part[0]?.toUpperCase() ?? "")
    .join("");
}

function matches(
  client: ClientRecord,
  query: string,
  filter: ClientFilter
) {
  if (
    filter !== "all" &&
    client.status !== filter
  ) {
    return false;
  }

  const text = [
    client.name,
    client.email,
    client.company,
    client.phone,
  ].filter(Boolean).join(" ").toLowerCase();

  return query
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .every(token => text.includes(token));
}

export function ClientDirectory({
  snapshot,
  query,
  filter,
  selectedId,
  onQueryChange,
  onFilterChange,
  onSelect,
}: ClientDirectoryProps) {
  const clients = snapshot.clients.filter(
    client => matches(client, query, filter)
  );

  return (
    <section className={styles.panel}>
      <div className={styles.panelHeader}>
        <div>
          <h2>Client directory</h2>
          <p>Manage your business relationships.</p>
        </div>
      </div>

      <div className={styles.directoryTools}>
        <label className={styles.search}>
          <Search size={18} aria-hidden="true" />

          <input
            aria-label="Search clients"
            placeholder="Search name, email or company..."
            value={query}
            maxLength={200}
            onChange={event =>
              onQueryChange(event.target.value)
            }
          />
        </label>

        <div className={styles.filters}>
          {clientFilters.map(item => (
            <button
              key={item.value}
              type="button"
              aria-pressed={filter === item.value}
              className={
                filter === item.value
                  ? styles.filterActive
                  : styles.filter
              }
              onClick={() =>
                onFilterChange(item.value)
              }
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {!snapshot.available ? (
        <div className={styles.empty}>
          <ContactRound
            size={36}
            aria-hidden="true"
          />

          <h3>Client directory unavailable</h3>

          <p>
            Actual client records will appear
            after secure database integration.
          </p>
        </div>
      ) : clients.length === 0 ? (
        <div className={styles.empty}>
          <ContactRound
            size={36}
            aria-hidden="true"
          />

          <h3>No matching clients</h3>

          <p>
            Try a different search or status filter.
          </p>
        </div>
      ) : (
        <div className={styles.clientList}>
          {clients.map(client => (
            <button
              key={client.id}
              type="button"
              aria-pressed={
                selectedId === client.id
              }
              className={
                selectedId === client.id
                  ? styles.clientRowActive
                  : styles.clientRow
              }
              onClick={() =>
                onSelect(client.id)
              }
            >
              <span className={styles.avatar}>
                {initials(client.name)}
              </span>

              <span className={styles.clientIdentity}>
                <strong>{client.name}</strong>
                <small>{client.email}</small>
              </span>

              <span
                className={styles.status}
                data-status={client.status}
              >
                {client.status.toLowerCase()}
              </span>

              <ArrowUpRight
                size={16}
                aria-hidden="true"
              />
            </button>
          ))}
        </div>
      )}
    </section>
  );
}