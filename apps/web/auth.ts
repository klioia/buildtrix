import { PrismaAdapter } from "@auth/prisma-adapter";
import { prisma } from "@buildtrix/database";
import bcrypt from "bcryptjs";
import NextAuth from "next-auth";
import type { Provider } from "next-auth/providers";
import Credentials from "next-auth/providers/credentials";
import Google from "next-auth/providers/google";
import { z } from "zod";

const credentialsSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6)
});

const DEMO_EMAIL = process.env.BUILDTRIX_DEMO_EMAIL ?? "demo@buildtrix.app";
const DEMO_PASSWORD = process.env.BUILDTRIX_DEMO_PASSWORD ?? "buildtrix123";
const DEMO_NAME = process.env.BUILDTRIX_DEMO_NAME ?? "Buildtrix Demo";
const usePrismaAdapter = process.env.BUILDTRIX_USE_PRISMA_ADAPTER === "true";

const providers: Provider[] = [
  Credentials({
    name: "Credentials",
    credentials: {
      email: { label: "E-mail", type: "email" },
      password: { label: "Senha", type: "password" }
    },
    async authorize(rawCredentials) {
      try {
        const parsed = credentialsSchema.safeParse(rawCredentials);
        if (!parsed.success) return null;

        if (
          parsed.data.email.toLowerCase() === DEMO_EMAIL.toLowerCase() &&
          parsed.data.password === DEMO_PASSWORD
        ) {
          return {
            id: "demo-user",
            name: DEMO_NAME,
            email: DEMO_EMAIL,
            image: null,
            plan: "PRO",
            credits: 999
          };
        }

        const user = await prisma.user.findUnique({
          where: { email: parsed.data.email.toLowerCase() }
        });

        if (!user?.passwordHash) {
          return null;
        }

        const isValid = await bcrypt.compare(parsed.data.password, user.passwordHash);
        if (!isValid) return null;

        return {
          id: user.id,
          name: user.name,
          email: user.email,
          image: user.image,
          plan: user.plan,
          credits: user.credits
        };
      } catch (error) {
        console.error("[auth] credentials authorize failed", error);
        const parsed = credentialsSchema.safeParse(rawCredentials);
        if (
          parsed.success &&
          parsed.data.email.toLowerCase() === DEMO_EMAIL.toLowerCase() &&
          parsed.data.password === DEMO_PASSWORD
        ) {
          return {
            id: "demo-user",
            name: DEMO_NAME,
            email: DEMO_EMAIL,
            image: null,
            plan: "PRO",
            credits: 999
          };
        }

        return null;
      }
    }
  })
];

if (process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET) {
  providers.push(
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET
    })
  );
}

export const { handlers, signIn, signOut, auth } = NextAuth({
  adapter: usePrismaAdapter ? PrismaAdapter(prisma) : undefined,
  session: { strategy: "jwt" },
  secret: process.env.NEXTAUTH_SECRET ?? "buildtrix-local-dev-secret-change-me",
  trustHost: true,
  cookies: {
    sessionToken: {
      name: "buildtrix.session-token",
      options: {
        httpOnly: true,
        sameSite: "lax",
        path: "/",
        secure: false
      }
    },
    callbackUrl: {
      name: "buildtrix.callback-url",
      options: {
        sameSite: "lax",
        path: "/",
        secure: false
      }
    },
    csrfToken: {
      name: "buildtrix.csrf-token",
      options: {
        httpOnly: true,
        sameSite: "lax",
        path: "/",
        secure: false
      }
    }
  },
  pages: {
    signIn: "/login"
  },
  providers,
  events: {
    async createUser({ user }) {
      if (!user.id) return;
      try {
        const exists = await prisma.workspace.findFirst({
          where: { userId: user.id }
        });

        if (!exists) {
          await prisma.workspace.create({
            data: {
              userId: user.id,
              name: "Workspace Principal",
              isAgency: false
            }
          });
        }
      } catch (error) {
        console.error("[auth] createUser workspace bootstrap failed", error);
      }
    }
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.plan = user.plan;
        token.credits = user.credits;
      }

      if (!token.sub) return token;

      if (token.sub === "demo-user") {
        token.plan = "PRO";
        token.credits = 999;
        token.name = DEMO_NAME;
        token.email = DEMO_EMAIL;
        return token;
      }

      try {
        const dbUser = await prisma.user.findUnique({
          where: { id: token.sub },
          select: { plan: true, credits: true, name: true, email: true, image: true }
        });

        if (dbUser) {
          token.plan = dbUser.plan;
          token.credits = dbUser.credits;
          token.name = dbUser.name ?? token.name;
          token.email = dbUser.email ?? token.email;
          token.picture = dbUser.image ?? token.picture;
        }
      } catch (error) {
        console.error("[auth] jwt sync failed", error);
      }

      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.sub ?? "";
        session.user.plan = (token.plan as string | undefined) ?? "STARTER";
        session.user.credits = (token.credits as number | undefined) ?? 0;
      }

      return session;
    }
  }
});

