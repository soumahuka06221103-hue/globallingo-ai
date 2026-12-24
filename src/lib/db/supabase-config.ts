/**
 * Future Supabase integration contract.
 *
 * Security rules:
 * - Never commit real URLs or keys to source control.
 * - Only public anon keys may use NEXT_PUBLIC_ (and only once Row Level Security is enabled).
 * - Service role keys (SUPABASE_SERVICE_ROLE_KEY) MUST remain server-only.
 */
export interface SupabaseIntegrationStatus {
  enabled: boolean;
  hasPublicUrl: boolean;
  hasAnonKey: boolean;
}

export function getSupabaseIntegrationStatus(): SupabaseIntegrationStatus {
  if (typeof window !== "undefined") {
    throw new Error("getSupabaseIntegrationStatus must only be called on the server.");
  }

  const hasPublicUrl = Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL?.trim());
  const hasAnonKey = Boolean(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim());

  return {
    enabled: hasPublicUrl && hasAnonKey,
    hasPublicUrl,
    hasAnonKey,
  };
}
