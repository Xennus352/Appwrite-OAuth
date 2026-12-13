"use client";

import { useSearchParams } from "next/navigation";

const messages: Record<string, string> = {
  oauth_failed: "The sign-in attempt was cancelled or failed. Please try again.",
  invalid_state:
    "The sign-in request expired or could not be verified. Please try again.",
  session_failed:
    "Google confirmed your identity, but the Appwrite session could not be created.",
  unsupported_provider: "That sign-in provider is not supported.",
  oauth_unavailable:
    "Google sign-in is not enabled in your Appwrite project. Add the Google client ID and secret in the Appwrite console.",
  missing_configuration:
    "Appwrite environment variables are missing. Check APPWRITE_PROJECT_ID and APPWRITE_PROJECT_ENDPOINT.",
};

export function LoginError() {
  const searchParams = useSearchParams();
  const error = searchParams.get("error");

  if (!error) {
    return null;
  }

  return (
    <p
      role="alert"
      className="mt-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900/60 dark:bg-red-950/50 dark:text-red-300"
    >
      {messages[error] ?? "Something went wrong. Please try again."}
    </p>
  );
}
