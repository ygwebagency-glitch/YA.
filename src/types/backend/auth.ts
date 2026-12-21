import type { UserRole } from "./domain";

export interface LoginInput {
  email: string;
  password: string;
  rememberDevice: boolean;
}

export interface AuthenticatedUser {
  id: string;
  name: string | null;
  email: string;
}

export interface AuthenticatedWorkspace {
  id: string;
  name: string;
  role: UserRole;
}

export interface AuthenticatedSession {
  user: AuthenticatedUser;
  workspace: AuthenticatedWorkspace;
  expiresAt: string;
}

export type AuthenticationState =
  | {
      status: "authenticated";
      session: AuthenticatedSession;
    }
  | {
      status: "unauthenticated";
    }
  | {
      status: "unavailable";
    };