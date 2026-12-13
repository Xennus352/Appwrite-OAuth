import { Account } from "node-appwrite";
import { NextResponse } from "next/server";
import { appwriteConfig, createSessionClient } from "@/lib/appwrite";

export async function POST(request: Request) {
  try {
    const client = await createSessionClient();
    await new Account(client).deleteSession("current");
  } catch {
    // The session may already be expired or missing; clearing the cookie is enough.
  }

  const response = NextResponse.redirect(new URL("/login", request.url), 303);
  response.cookies.delete(appwriteConfig.sessionCookie);
  return response;
}
