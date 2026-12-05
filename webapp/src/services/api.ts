export const API_URL = "http://localhost:8000";

export async function request(
  path: string,
  errorMessage: string,
  init?: RequestInit
): Promise<Response> {
  const response = await fetch(`${API_URL}${path}`, init);
  if (!response.ok) throw new Error(errorMessage);
  return response;
}

export function jsonBody(method: "POST" | "PUT", data: unknown): RequestInit {
  return {
    method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  };
}
