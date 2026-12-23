export async function githubResponse<T>(request: () => Promise<Response>): Promise<T | null> {
  try {
    const response = await request();
    return response.ok ? await response.json() as T : null;
  } catch {
    return null;
  }
}
