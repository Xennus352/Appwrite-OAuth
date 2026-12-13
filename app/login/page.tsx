import { Suspense } from "react";
import Link from "next/link";
import { OAuthButtons } from "@/app/oauth-buttons";
import { LoginError } from "@/app/login/login-error";

export default function LoginPage() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center bg-zinc-50 px-6 py-16 dark:bg-black">
      <main className="w-full max-w-md">
        <div className="rounded-2xl border border-black/[.08] bg-white p-8 shadow-sm dark:border-white/[.145] dark:bg-zinc-950">
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
            Sign in
          </h1>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            Continue with Google to create an Appwrite session.
          </p>

          <Suspense fallback={null}>
            <LoginError />
          </Suspense>

          <div className="mt-6">
            <OAuthButtons />
          </div>

          <p className="mt-6 text-center text-sm text-zinc-600 dark:text-zinc-400">
            <Link
              href="/"
              className="font-medium text-zinc-900 underline-offset-4 hover:underline dark:text-zinc-100"
            >
              Back to home
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
}
