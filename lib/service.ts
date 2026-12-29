import "server-only";

export type ActionResult<T> = { data: T; error?: never } | { data?: never; error: string };

const serviceUrl = (process.env.MESSAGE_TEMPLATE_SERVICE_URL || "http://localhost:8787").replace(/\/$/, "");

export const requestService = async <T>(path: string, options?: RequestInit): Promise<ActionResult<T>> => {
  try {
    const response = await fetch(`${serviceUrl}${path}`, {
      ...options,
      headers: { "Content-Type": "application/json" },
      cache: "no-store",
      signal: AbortSignal.timeout(25_000),
    });
    const data = await response.json();

    if (!response.ok) return { error: data.error || "The request failed. Please try again." };

    return { data };
  } catch {
    return { error: "Could not reach the template service. Please try again." };
  }
};
