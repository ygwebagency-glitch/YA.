export type ClientStatus =
  | "LEAD"
  | "ACTIVE"
  | "INACTIVE"
  | "ARCHIVED";

export type ClientFilter =
  | "all"
  | "LEAD"
  | "ACTIVE"
  | "INACTIVE"
  | "ARCHIVED";

export interface ClientRecord {
  id: string;
  name: string;
  email: string;
  company: string | null;
  phone: string | null;
  website: string | null;
  country: string | null;
  status: ClientStatus;
  createdAt: string;
  updatedAt: string;
  conversationCount: number;
  projectCount: number;
  bookingCount: number;
}

export interface ClientProfile extends ClientRecord {
  notes: string | null;
}

export interface ClientSnapshot {
  available: boolean;
  clients: readonly ClientRecord[];
  totalClients: number | null;
  activeClients: number | null;
  leads: number | null;
  archivedClients: number | null;
  lastSyncedAt: string | null;
}

export interface ClientInput {
  name: string;
  email: string;
  company?: string;
  phone?: string;
  website?: string;
  country?: string;
  notes?: string;
}