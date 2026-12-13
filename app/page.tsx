import { Suspense } from "react";
import Link from "next/link";
import { getCurrentUser } from "@/lib/auth";
import { getInitials } from "@/lib/user";
import { OAuthButtons } from "@/app/oauth-buttons";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center bg-zinc-50 px-6 py-16 dark:bg-black">
      <main className="w-full max-w-xl">
        <div className="mb-8 text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
            Appwrite Cloud + Next.js
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
            Server-side OAuth sessions
          </h1>
          <p className="mt-3 text-zinc-600 dark:text-zinc-400">
            Sign in with Google. The Appwrite session is stored in an HTTP-only
            cookie and read on the server.
          </p>
        </div>

        <Suspense fallback={<AccountCardSkeleton />}>
          <AccountCard />
        </Suspense>
      </main>
    </div>
  );
}

async function AccountCard() {
  const user = await getCurrentUser();

  return (
    <section className="rounded-2xl border border-black/[.08] bg-white p-8 shadow-sm dark:border-white/[.145] dark:bg-zinc-950">
      {user ? (
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-zinc-900 text-lg font-semibold text-white dark:bg-zinc-100 dark:text-zinc-900">
              {getInitials(user.name, user.email)}
            </div>
            <div className="min-w-0">
              <p className="truncate text-lg font-semibold text-zinc-950 dark:text-zinc-50">
                {user.name || "Appwrite user"}
              </p>
              <p className="truncate text-sm text-zinc-600 dark:text-zinc-400">
                {user.email}
              </p>
            </div>
          </div>

          <dl className="grid gap-3 rounded-xl bg-zinc-50 p-4 text-sm dark:bg-zinc-900">
            <div className="flex items-center justify-between gap-4">
              <dt className="text-zinc-500 dark:text-zinc-400">User ID</dt>
              <dd className="truncate font-mono text-xs text-zinc-800 dark:text-zinc-200">
                {user.$id}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-4">
              <dt className="text-zinc-500 dark:text-zinc-400">Status</dt>
              <dd className="font-medium text-emerald-600 dark:text-emerald-400">
                {user.status ? "Active" : "Disabled"}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-4">
              <dt className="text-zinc-500 dark:text-zinc-400">Email</dt>
              <dd className="font-medium text-zinc-800 dark:text-zinc-200">
                {user.emailVerification ? "Verified" : "Unverified"}
              </dd>
            </div>
          </dl>

          <Link
            href="/profile"
            className="flex h-11 w-full items-center justify-center rounded-xl bg-zinc-900 text-sm font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
          >
            View profile
          </Link>

          <form action="/api/logout" method="post">
            <button
              type="submit"
              className="flex h-11 w-full items-center justify-center rounded-xl border border-black/[.08] text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-white/[.145] dark:text-zinc-300 dark:hover:bg-zinc-900"
            >
              Sign out
            </button>
          </form>
        </div>
      ) : (
        <div className="flex flex-col gap-6">
          <div>
            <h2 className="text-lg font-semibold text-zinc-950 dark:text-zinc-50">
              Sign in to continue
            </h2>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
              You are not signed in. Continue with Google below.
            </p>
          </div>
          <OAuthButtons />
          <Link
            href="/login"
            className="text-center text-sm font-medium text-zinc-600 underline-offset-4 hover:underline dark:text-zinc-400"
          >
            More sign-in options
          </Link>
        </div>
      )}
    </section>
  );
}

function AccountCardSkeleton() {
  return (
    <section className="h-56 animate-pulse rounded-2xl border border-black/[.08] bg-white/70 dark:border-white/[.145] dark:bg-zinc-950/70" />
  );
}
