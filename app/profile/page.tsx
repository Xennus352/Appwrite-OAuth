import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { formatDate, getInitials } from "@/lib/user";

export const instant = false;

export default async function ProfilePage() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  const fields = [
    { label: "User ID", value: user.$id, mono: true },
    {
      label: "Email verification",
      value: user.emailVerification ? "Verified" : "Unverified",
    },
    {
      label: "Account status",
      value: user.status ? "Active" : "Disabled",
    },
    { label: "Member since", value: formatDate(user.registration) },
    { label: "Last updated", value: formatDate(user.$updatedAt) },
    {
      label: "Labels",
      value: user.labels.length > 0 ? user.labels.join(", ") : "None",
    },
  ];

  return (
    <div className="flex flex-1 flex-col items-center justify-center bg-zinc-50 px-6 py-16 dark:bg-black">
      <main className="w-full max-w-xl">
        <section className="rounded-2xl border border-black/[.08] bg-white p-8 shadow-sm dark:border-white/[.145] dark:bg-zinc-950">
          <div className="flex flex-col items-center gap-4 border-b border-black/[.08] pb-8 text-center dark:border-white/[.145]">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-zinc-900 text-2xl font-semibold text-white dark:bg-zinc-100 dark:text-zinc-900">
              {getInitials(user.name, user.email)}
            </div>
            <div>
              <h1 className="text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                {user.name || "Appwrite user"}
              </h1>
              <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                {user.email}
              </p>
            </div>
            <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
              Signed in with Google
            </span>
          </div>

          <dl className="mt-8 grid gap-4 text-sm">
            {fields.map((field) => (
              <div
                key={field.label}
                className="flex items-start justify-between gap-6"
              >
                <dt className="shrink-0 text-zinc-500 dark:text-zinc-400">
                  {field.label}
                </dt>
                <dd
                  className={`text-right font-medium text-zinc-900 dark:text-zinc-100 ${
                    field.mono ? "font-mono text-xs" : ""
                  }`}
                >
                  {field.value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 flex flex-col gap-3">
            <form action="/api/logout" method="post">
              <button
                type="submit"
                className="flex h-11 w-full items-center justify-center rounded-xl bg-zinc-900 text-sm font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
              >
                Sign out
              </button>
            </form>
            <Link
              href="/"
              className="flex h-11 w-full items-center justify-center rounded-xl border border-black/[.08] text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-white/[.145] dark:text-zinc-300 dark:hover:bg-zinc-900"
            >
              Back to home
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
