import type {
  AuthenticationState,
} from "@/types/backend/auth";

/**
 * A future provider must validate the session token,
 * expiry, account status and workspace membership
 * against trusted server-side storage.
 */
export interface AuthenticationProvider {
  resolveSession(
    token: string
  ): Promise<AuthenticationState>;
}

/**
 * Fail closed until a real provider is connected.
 * Never create a mock authenticated session.
 */
export const unavailableAuthProvider:
  AuthenticationProvider = {

  async resolveSession() {
    return {
      status: "unavailable",
    };
  },
};