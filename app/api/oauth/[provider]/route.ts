import { Account, OAuthProvider } from "node-appwrite";
import { randomBytes } from "node:crypto";
import { NextResponse } from "next/server";
import { appwriteConfig, createAppwriteClient } from "@/lib/appwrite";

const STATE_COOKIE = "appwrite_oauth_state";
const STATE_MAX_AGE = 60 * 10;

const providers = {
  google: OAuthProvider.Google,
} as const;

type ProviderName = keyof typeof providers;

function isProvider(value: string): value is ProviderName {
  return Object.prototype.hasOwnProperty.call(providers, value);
}

export async function GET(
  request: Request,
  { params }: { params: Promise<{ provider: string }> }
) {
  const { provider } = await params;
  const origin = process.env.NEXT_PUBLIC_APP_URL ?? new URL(request.url).origin;

  if (!isProvider(provider)) {
    return NextResponse.redirect(
      new URL("/login?error=unsupported_provider", origin)
    );
  }

  if (!appwriteConfig.endpoint || !appwriteConfig.projectId) {
    return NextResponse.redirect(
      new URL("/login?error=missing_configuration", origin)
    );
  }

  const state = randomBytes(32).toString("hex");

  try {
    const account = new Account(createAppwriteClient());
    const redirectUrl = await account.createOAuth2Token({
      provider: providers[provider],
      success: `${origin}/api/oauth/callback`,
      failure: `${origin}/login?error=oauth_failed`,
      state,
    });

    const response = NextResponse.redirect(redirectUrl);
    response.cookies.set(STATE_COOKIE, state, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: STATE_MAX_AGE,
    });

    return response;
  } catch (error) {
    console.error(`OAuth sign-in with ${provider} failed`, error);
    return NextResponse.redirect(
      new URL("/login?error=oauth_unavailable", origin)
    );
  }
}
