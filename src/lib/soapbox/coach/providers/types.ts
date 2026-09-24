/**
 * One shape for three providers (plan §11.2). An adapter lists the models a
 * key can use and runs one request that returns the reply's raw text; parsing
 * and validation happen once, in `run.ts`, for all of them.
 */

export const PROVIDERS = ["gemini", "anthropic", "openai"] as const;
export type ProviderId = (typeof PROVIDERS)[number];

export interface ModelOption {
  id: string;
  label: string;
}

export interface RunRequest {
  model: string;
  system: string;
  user: string;
  schema: Record<string, unknown>;
  signal: AbortSignal;
}

export interface CoachProvider {
  id: ProviderId;
  listModels(key: string, signal: AbortSignal): Promise<ModelOption[]>;
  run(key: string, request: RunRequest): Promise<string>;
}

export type CoachErrorKind =
  | "bad-key"
  | "no-access"
  | "model"
  | "rate-limit"
  | "credit"
  | "network"
  | "timeout"
  | "refused"
  | "shape"
  | "unknown";

export class CoachError extends Error {
  constructor(
    readonly kind: CoachErrorKind,
    message = kind,
  ) {
    super(message);
    this.name = "CoachError";
  }
}

/**
 * Map any provider's error to one friendly set. All three SDKs put the HTTP
 * status on the error; the message only decides the few cases a status can't.
 * The key never appears in what this returns.
 */
export function classify(err: unknown): CoachErrorKind {
  if (err instanceof CoachError) return err.kind;
  const e = err as { status?: unknown; name?: unknown; message?: unknown };
  const status = typeof e?.status === "number" ? e.status : null;
  const message = String(e?.message ?? "").toLowerCase();
  const name = String(e?.name ?? "");
  if (
    name === "AbortError" ||
    name.includes("Timeout") ||
    message.includes("timed out")
  )
    return "timeout";
  // Gemini's free-tier "quota exceeded" is a 429 and means slow down, so only
  // these words mean the account itself is out of money.
  if (/credit balance|insufficient_quota|billing/.test(message))
    return "credit";
  if (status === 401) return "bad-key";
  if (status === 400 && /api key|api_key|invalid key/.test(message))
    return "bad-key";
  if (status === 403) return "no-access";
  if (status === 404) return "model";
  if (status === 429) return "rate-limit";
  if (status === null && /fetch|network|cors|connection/.test(message))
    return "network";
  if (status === null && name.includes("Connection")) return "network";
  return "unknown";
}
