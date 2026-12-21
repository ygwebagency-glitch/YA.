"use client";

import { useState } from "react";

import {
  UserPlus,
  ShieldCheck,
  Database,
} from "lucide-react";

import type {
  ClientFilter,
} from "@/types/backend/clients";

import {
  getUnavailableClients,
} from "./clients.data";

import {
  ClientStats,
} from "./components/ClientStats";

import {
  ClientDirectory,
} from "./components/ClientDirectory";

import {
  ClientProfilePanel,
} from "./components/ClientProfilePanel";

import styles from "./clients.module.css";

export function AdminClients() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] =
    useState<ClientFilter>("all");

  const [selectedId, setSelectedId] =
    useState<string | null>(null);

  const snapshot = getUnavailableClients();

  const selected = snapshot.clients.find(
    client => client.id === selectedId
  ) ?? null;

  return (
    <div className={styles.module}>
      <header className={styles.header}>
        <div>
          <span className={styles.eyebrow}>
            RELATIONSHIP MANAGEMENT
          </span>

          <h1>Clients</h1>

          <p>
            Build and manage meaningful
            business relationships.
          </p>
        </div>

        <button
          className={styles.primaryButton}
          type="button"
          disabled
          title="Available after secure backend integration"
        >
          <UserPlus
            size={18}
            aria-hidden="true"
          />
          Add client
        </button>
      </header>

      <div
        className={styles.notice}
        role="status"
      >
        <Database
          size={20}
          aria-hidden="true"
        />

        <div>
          <strong>
            Database connection pending
          </strong>

          <p>
            Client statistics and management actions
            will become available after secure integration.
          </p>
        </div>
      </div>

      <ClientStats snapshot={snapshot} />

      <div className={styles.workspace}>
        <ClientDirectory
          snapshot={snapshot}
          query={query}
          filter={filter}
          selectedId={selectedId}
          onQueryChange={setQuery}
          onFilterChange={setFilter}
          onSelect={setSelectedId}
        />

        <ClientProfilePanel
          client={selected}
        />
      </div>

      <footer className={styles.footer}>
        <ShieldCheck
          size={16}
          aria-hidden="true"
        />

        <span>
          Private workspace. Client information
          is protected by role-based access.
        </span>
      </footer>
    </div>
  );
}