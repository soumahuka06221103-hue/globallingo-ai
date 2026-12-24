/**
 * Server-only environment inspection helpers.
 * Intentionally returns booleans/enums only—never raw secret values.
 */
export function assertServerContext(caller: string): void {
  if (typeof window !== "undefined") {
    throw new Error(`${caller} cannot be executed in a browser environment.`);
  }
}

export function getConfiguredAiProviderId(): "none" | "openai" | "gemini" | "anthropic" {
  assertServerContext("getConfiguredAiProviderId");

  const raw = (process.env.AI_PROVIDER ?? "none").toLowerCase().trim();
  if (raw === "openai" && process.env.OPENAI_API_KEY) return "openai";
  if (raw === "gemini" && process.env.GEMINI_API_KEY) return "gemini";
  if (raw === "anthropic" && process.env.ANTHROPIC_API_KEY) return "anthropic";
  return "none";
}
