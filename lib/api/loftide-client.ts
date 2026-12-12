export interface LoftideApiError {
  status: number;
  message: string;
  errors?: Record<string, string[]>;
}

export function isLoftideApiConfigured(): boolean {
  return Boolean(
    process.env.LOFTIDE_API_URL?.trim() && process.env.LOFTIDE_API_KEY?.trim()
  );
}

export async function loftideApiFetch<T>(
  path: string,
  init: RequestInit = {}
): Promise<{ ok: true; status: number; data: T } | { ok: false; status: number; error: LoftideApiError }> {
  const baseUrl = (process.env.LOFTIDE_API_URL ?? "").replace(/\/+$/, "");
  const apiKey = process.env.LOFTIDE_API_KEY ?? "";

  if (!baseUrl || !apiKey) {
    return {
      ok: false,
      status: 503,
      error: {
        status: 503,
        message: "LOFTIDE_API_URL atau LOFTIDE_API_KEY belum dikonfigurasi.",
      },
    };
  }

  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const url = `${baseUrl}${normalizedPath}`;

  try {
    const response = await fetch(url, {
      ...init,
      cache: "no-store",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        "X-Loftide-Api-Key": apiKey,
        ...(init.headers ?? {}),
      },
    });

    const json = await response.json().catch(() => ({}));

    if (!response.ok) {
      return {
        ok: false,
        status: response.status,
        error: {
          status: response.status,
          message:
            typeof json?.message === "string"
              ? json.message
              : `Loftide API error (${response.status})`,
          errors: json?.errors,
        },
      };
    }

    return {
      ok: true,
      status: response.status,
      data: json as T,
    };
  } catch (err) {
    return {
      ok: false,
      status: 502,
      error: {
        status: 502,
        message:
          err instanceof Error
            ? `Gagal terhubung ke Loftide API: ${err.message}`
            : "Gagal terhubung ke Loftide API.",
      },
    };
  }
}
