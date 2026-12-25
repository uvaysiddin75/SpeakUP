import { cache } from "react";
import NextAuth from "next-auth";
import Google from "next-auth/providers/google";
import GitHub from "next-auth/providers/github";
import { PrismaAdapter } from "@auth/prisma-adapter";
import { isAdminUser } from "@/lib/admin";
import { prisma } from "@/lib/prisma";

function slugUsername(login: string | null | undefined, email: string | null | undefined) {
  const base =
    (login || email?.split("@")[0] || "user")
      .toLowerCase()
      .replace(/[^a-z0-9_]+/g, "_")
      .replace(/^_+|_+$/g, "")
      .slice(0, 24) || "user";
  return base;
}

const adapter = PrismaAdapter(prisma);

const providers = [
  ...(process.env.AUTH_GOOGLE_ID && process.env.AUTH_GOOGLE_SECRET
    ? [
        Google({
          clientId: process.env.AUTH_GOOGLE_ID,
          clientSecret: process.env.AUTH_GOOGLE_SECRET,
          allowDangerousEmailAccountLinking: true,
        }),
      ]
    : []),
  ...(process.env.AUTH_GITHUB_ID && process.env.AUTH_GITHUB_SECRET
    ? [
        GitHub({
          clientId: process.env.AUTH_GITHUB_ID,
          clientSecret: process.env.AUTH_GITHUB_SECRET,
          allowDangerousEmailAccountLinking: true,
        }),
      ]
    : []),
];

const nextAuth = NextAuth({
  adapter: {
    ...adapter,
    async createUser(data) {
      const email = data.email ?? `user_${Date.now()}@users.noreply.speakup.app`;
      let username = slugUsername(data.name, email);
      const existing = await prisma.user.findUnique({ where: { username } });
      if (existing) {
        username = `${username}_${Math.random().toString(36).slice(2, 6)}`;
      }

      return prisma.user.create({
        data: {
          email,
          emailVerified: data.emailVerified ?? null,
          name: data.name ?? null,
          image: data.image ?? null,
          avatarUrl: data.image ?? null,
          username,
          passwordHash: null,
          settings: {
            create: {
              language: "en",
              theme: "system",
            },
          },
        },
      });
    },
  },
  providers,
  session: { strategy: "database" },
  pages: {
    signIn: "/en/login",
  },
  callbacks: {
    // This object is sent to the browser. With database sessions `session` holds the
    // whole user row (password hash included), so return only the fields the UI needs.
    async session({ session, user }) {
      return {
        expires: session.expires,
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          image: user.image,
          isAdmin: isAdminUser(user as { email?: string | null; role?: string | null }),
        },
      };
    },
  },
  trustHost: true,
});

export const { handlers, signIn, signOut } = nextAuth;

/** The layout, the page and the services all ask who is signed in: look it up once per request. */
export const auth = cache(() => nextAuth.auth());
