import type { ProficiencyLevel } from "@/types/domain";

export type AiProviderId = "none" | "openai" | "gemini" | "anthropic" | "ollama";

export interface AiTutorRequest {
  prompt: string;
  targetLanguage: string;
  nativeLanguage: string;
  level: ProficiencyLevel;
  userConsentToExternalSend: boolean;
}

export interface AiTutorResponse {
  available: boolean;
  provider: AiProviderId;
  message: string;
  privacyNotice: string;
}

/**
 * Server-side pluggable AI adapter contract.
 * - Never import secret keys in client components.
 * - Phase 1 intentionally ships with no active external AI call so the app
 *   runs 100% free with zero API keys required.
 */
export interface AiProviderAdapter {
  readonly id: AiProviderId;
  isConfigured(): boolean;
  respond(request: AiTutorRequest): Promise<AiTutorResponse>;
}

export class LocalFreeModeAdapter implements AiProviderAdapter {
  readonly id: AiProviderId = "none";

  isConfigured(): boolean {
    return true;
  }

  async respond(): Promise<AiTutorResponse> {
    return {
      available: false,
      provider: "none",
      message:
        "AI chat is not enabled in Phase 1. Configure a server-side provider adapter in Phase 3 after reviewing privacy notices.",
      privacyNotice: "No data was sent to any external AI service.",
    };
  }
}
