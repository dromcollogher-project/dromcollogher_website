import type { Metadata } from "next";
import { signIn, signOut, auth } from "@/auth";
import { isAdminAllowlistConfigured, isAdminEmail } from "@/lib/admin-auth";

export const metadata: Metadata = {
  title: "Admin sign in",
  robots: { index: false, follow: false },
};

const safeCallbackUrl = (value: string | string[] | undefined) => {
  const callbackUrl = Array.isArray(value) ? value[0] : value;
  return callbackUrl &&
    callbackUrl.startsWith("/") &&
    !callbackUrl.startsWith("//") &&
    !callbackUrl.startsWith("/admin-login")
    ? callbackUrl
    : "/admin";
};

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ callbackUrl?: string | string[]; error?: string | string[] }>;
}) {
  const params = await searchParams;
  const callbackUrl = safeCallbackUrl(params.callbackUrl);
  const error = Array.isArray(params.error) ? params.error[0] : params.error;
  const session = await auth();
  const email = session?.user?.email;
  const allowlistConfigured = isAdminAllowlistConfigured();
  const isAdmin = isAdminEmail(email);

  async function signInWithGoogle() {
    "use server";
    await signIn("google", { redirectTo: callbackUrl });
  }

  async function signOutAdmin() {
    "use server";
    await signOut({ redirectTo: "/admin-login" });
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4 py-16">
      <section className="w-full max-w-md rounded-2xl border border-border bg-card p-8 text-card-foreground shadow-sm">
        <p className="text-sm font-medium tracking-wide text-muted-foreground">Dromcollogher Broadford CE Scheme</p>
        <h1 className="mt-2 font-serif text-3xl font-medium tracking-[-0.03em]">Admin sign in</h1>
        <p className="mt-3 leading-7 text-muted-foreground">
          Sign in with an authorised Google account to edit the website.
        </p>

        {error ? (
          <p role="alert" className="mt-5 rounded-lg border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm leading-6">
            {error === "AccessDenied"
              ? allowlistConfigured
                ? "That email is not on the admin allowlist, so access was denied. Use an authorised account or contact the site owner."
                : "Admin allowlist environment variable is not configured."
              : "Sign-in could not be completed. Please try again."}
          </p>
        ) : null}

        {email ? (
          <p className="mt-5 text-sm leading-6 text-muted-foreground">
            Signed in as <span className="font-medium text-foreground">{email}</span>
            {isAdmin
              ? null
              : allowlistConfigured
                ? " — this email is not on the admin allowlist."
                : " — Admin allowlist environment variable is not configured."}
          </p>
        ) : null}

        <div className="mt-6 flex flex-col gap-3">
          <form action={signInWithGoogle}>
            <button
              type="submit"
              className="w-full rounded-lg bg-primary px-5 py-3 font-medium text-primary-foreground transition hover:opacity-90"
            >
              Sign in with Google
            </button>
          </form>
          {isAdmin ? (
            <a
              href={callbackUrl}
              className="w-full rounded-lg border border-border px-5 py-3 text-center font-medium transition hover:bg-muted"
            >
              Continue to admin
            </a>
          ) : null}
          {email ? (
            <form action={signOutAdmin}>
              <button
                type="submit"
                className="w-full rounded-lg border border-border px-5 py-3 font-medium transition hover:bg-muted"
              >
                Sign out
              </button>
            </form>
          ) : null}
        </div>
      </section>
    </main>
  );
}
