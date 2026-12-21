import type {
  ClientFilter,
  ClientSnapshot,
} from "@/types/backend/clients";

export const clientFilters: readonly {
  value: ClientFilter;
  label: string;
}[] = [
  { value: "all", label: "All clients" },
  { value: "LEAD", label: "Leads" },
  { value: "ACTIVE", label: "Active" },
  { value: "INACTIVE", label: "Inactive" },
  { value: "ARCHIVED", label: "Archived" },
];

export function getUnavailableClients():
  ClientSnapshot {
  return {
    available: false,
    clients: [],
    totalClients: null,
    activeClients: null,
    leads: null,
    archivedClients: null,
    lastSyncedAt: null,
  };
}