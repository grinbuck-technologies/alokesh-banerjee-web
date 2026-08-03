const GITHUB_API = "https://api.github.com";

function contentsUrl(path: string): string {
  const repo = process.env.GITHUB_REPO;
  if (!repo) throw new Error("GITHUB_REPO is not set");
  return `${GITHUB_API}/repos/${repo}/contents/${path}`;
}

function authHeaders(): Record<string, string> {
  const token = process.env.GITHUB_TOKEN;
  if (!token) throw new Error("GITHUB_TOKEN is not set");
  return {
    Authorization: `Bearer ${token}`,
    Accept: "application/vnd.github+json",
  };
}

export interface GithubFile<T> {
  data: T;
  sha: string;
}

export async function getFile<T>(path: string): Promise<GithubFile<T>> {
  const res = await fetch(contentsUrl(path), {
    headers: authHeaders(),
    cache: "no-store",
  });
  if (!res.ok) {
    throw new Error(
      `GitHub getFile failed for ${path}: ${res.status} ${await res.text()}`,
    );
  }
  const json = await res.json();
  const content = Buffer.from(json.content, "base64").toString("utf-8");
  return { data: JSON.parse(content) as T, sha: json.sha as string };
}

/**
 * Low-level write primitive: PUTs pre-encoded base64 content to the GitHub
 * Contents API. Omit `sha` to create a new file; pass it to overwrite one.
 * Used directly for binary writes (images) and via `updateFile` for JSON.
 */
export async function putFile(
  path: string,
  base64Content: string,
  message: string,
  sha?: string,
): Promise<void> {
  const res = await fetch(contentsUrl(path), {
    method: "PUT",
    headers: { ...authHeaders(), "Content-Type": "application/json" },
    body: JSON.stringify({
      message,
      content: base64Content,
      ...(sha ? { sha } : {}),
      branch: process.env.GITHUB_BRANCH || "main",
    }),
  });

  if (!res.ok) {
    throw new Error(
      `GitHub putFile failed for ${path}: ${res.status} ${await res.text()}`,
    );
  }
}

export async function updateFile(
  path: string,
  data: unknown,
  sha: string,
  message: string,
): Promise<void> {
  const content = Buffer.from(
    JSON.stringify(data, null, 2) + "\n",
    "utf-8",
  ).toString("base64");
  await putFile(path, content, message, sha);
}
