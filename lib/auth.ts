import NextAuth from "next-auth";
import Google from "next-auth/providers/google";

function getAdminEmails(): string[] {
  return (process.env.ADMIN_EMAILS ?? "")
    .split(",")
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean);
}

export function isAdminEmail(email: string | null | undefined): boolean {
  if (!email) return false;
  return getAdminEmails().includes(email.trim().toLowerCase());
}

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
  ],
  callbacks: {
    async signIn({ user }) {
      return isAdminEmail(user.email);
    },
  },
});

/**
 * Dev-only escape hatch so /admin can be tested on localhost without real
 * Google OAuth credentials. `NODE_ENV` is the actual safety net here, not
 * the flag - `next build`/`next start` always set NODE_ENV to "production"
 * regardless of what's in a deploy's environment variables, so this cannot
 * activate outside `next dev`, even if DEV_BYPASS_AUTH were mistakenly set
 * in production.
 */
export function getDevBypassEmail(): string | null {
  if (process.env.NODE_ENV !== "development") return null;
  if (process.env.DEV_BYPASS_AUTH !== "true") return null;
  return getAdminEmails()[0] ?? null;
}

/** The signed-in admin email, preferring the dev bypass when active. */
export async function getEffectiveAdminEmail(): Promise<string | null> {
  const bypassEmail = getDevBypassEmail();
  if (bypassEmail) return bypassEmail;
  const session = await auth();
  return session?.user?.email ?? null;
}
