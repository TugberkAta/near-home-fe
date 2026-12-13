import { getAccessToken } from "@/utils/access-token";

export class ApiError extends Error {
  readonly status: number;
  /** Validation messages by field, from the API's 400 responses. */
  readonly fields: Record<string, string>;

  constructor(status: number, fields: Record<string, string> = {}) {
    super(`API request failed with status ${status}`);
    this.status = status;
    this.fields = fields;
  }
}

async function readFieldErrors(response: Response) {
  const body: unknown = await response.json().catch(() => null);
  if (!Array.isArray(body)) return {};
  return Object.fromEntries(
    body.map(({ path, message }) => [String(path), String(message)]),
  );
}

async function request<T>(
  method: string,
  endpoint: string,
  data?: unknown,
): Promise<T> {
  const token = getAccessToken();
  const response = await fetch(
    `${import.meta.env.VITE_API_BASE_URL}${endpoint}`,
    {
      method,
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: data === undefined ? undefined : JSON.stringify(data),
    },
  );

  if (!response.ok) {
    throw new ApiError(
      response.status,
      response.status === 400 ? await readFieldErrors(response) : {},
    );
  }
  return response.json() as Promise<T>;
}

type Query = Record<string, string | number | undefined>;

function withQuery(endpoint: string, query: Query = {}) {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) {
    if (value !== undefined && value !== "") params.set(key, String(value));
  }
  return params.size > 0 ? `${endpoint}?${params}` : endpoint;
}

const http = {
  get: <T>(endpoint: string, query?: Query) =>
    request<T>("GET", withQuery(endpoint, query)),
  post: <T>(endpoint: string, data?: unknown) =>
    request<T>("POST", endpoint, data),
  put: <T>(endpoint: string, data?: unknown) =>
    request<T>("PUT", endpoint, data),
};

export default http;
