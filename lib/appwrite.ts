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

export async function createSessionClient() {
  const secret = (await cookies()).get(appwriteConfig.sessionCookie)?.value;

  if (!secret) {
    throw new Error("No Appwrite session cookie found");
  }

  return createAppwriteClient().setSession(secret);
}
