import { Client } from "node-appwrite";
import { cookies } from "next/headers";

export const appwriteConfig = {
  endpoint:
    process.env.APPWRITE_PROJECT_ENDPOINT ??
    process.env.APPWRITE_ENDPOINT ??
    "",
  projectId: process.env.APPWRITE_PROJECT_ID ?? "",
  sessionCookie: `a_session_${process.env.APPWRITE_PROJECT_ID ?? ""}`,
};

export function createAppwriteClient() {
  return new Client()
    .setEndpoint(appwriteConfig.endpoint)
    .setProject(appwriteConfig.projectId);
}

type AppwriteSession = {
  $id: string;
  userId: string;
  expire: string;
  secret?: string;
};

export async function createSessionFromToken(tokenId: string, secret: string) {
  const response = await fetch(
    `${appwriteConfig.endpoint}/account/sessions/token`,
    {
      method: "POST",
      headers: {
        "X-Appwrite-Project": appwriteConfig.projectId,
        "content-type": "application/json",
        accept: "application/json",
      },
      body: JSON.stringify({ tokenId, secret }),
      cache: "no-store",
    }
  );

  if (!response.ok) {
    throw new Error(
      `Failed to create an Appwrite session (HTTP ${response.status})`
    );
  }

  const session = (await response.json()) as AppwriteSession;
  let sessionSecret = session.secret;

  if (!sessionSecret) {
    const fallbackCookies = response.headers.get("x-fallback-cookies");

    if (fallbackCookies) {
      const cookies = JSON.parse(fallbackCookies) as Record<string, string>;
      sessionSecret =
        cookies[appwriteConfig.sessionCookie] ??
        cookies[`${appwriteConfig.sessionCookie}_legacy`];
    }
  }

  if (!sessionSecret) {
    throw new Error("Appwrite did not return a session secret");
  }

  return { ...session, secret: sessionSecret };
}

export async function createSessionClient() {
  const secret = (await cookies()).get(appwriteConfig.sessionCookie)?.value;

  if (!secret) {
    throw new Error("No Appwrite session cookie found");
  }

  return createAppwriteClient().setSession(secret);
}
