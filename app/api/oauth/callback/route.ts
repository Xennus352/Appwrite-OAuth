import { Account } from "node-appwrite";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { appwriteConfig, createAppwriteClient } from "@/lib/appwrite";

const STATE_COOKIE = "appwrite_oauth_state";

function redirectWithClearedState(path: string, request: Request) {
  const response = NextResponse.redirect(new URL(path, request.url));
  response.cookies.delete(STATE_COOKIE);
  return response;
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  const tokenId =
    url.searchParams.get("tokenId") ?? url.searchParams.get("userId");
  const secret = url.searchParams.get("secret");
  const state = url.searchParams.get("state");
  const storedState = (await cookies()).get(STATE_COOKIE)?.value;

  if (!state || !storedState || state !== storedState) {
    return redirectWithClearedState("/login?error=invalid_state", request);
  }

  if (!tokenId || !secret) {
    return redirectWithClearedState("/login?error=oauth_failed", request);
  }

  try {
    const account = new Account(createAppwriteClient());
    const session = await account.createSession({ tokenId, secret });

    const expiresAt = new Date(session.expire).getTime();
    const maxAge = Number.isFinite(expiresAt)
      ? Math.max(60, Math.floor((expiresAt - Date.now()) / 1000))
      : 60 * 60 * 24 * 30;

    const response = NextResponse.redirect(new URL("/profile", request.url));
    response.cookies.delete(STATE_COOKIE);
    response.cookies.set(appwriteConfig.sessionCookie, session.secret, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge,
    });

    return response;
  } catch (error) {
    console.error("Failed to exchange OAuth token for a session", error);
    return redirectWithClearedState("/login?error=session_failed", request);
  }
}
