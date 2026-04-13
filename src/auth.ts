import { PrismaAdapter } from "@auth/prisma-adapter";
import NextAuth from "next-auth";
import authConfig from "./auth.config";
import prisma from "./lib/prisma";

export const { handlers, signIn, signOut, auth } = NextAuth({
  callbacks: {
    async jwt({ token, user, trigger, session }) {
      if (user) {
        token.role = user.role;
        token.phone = user.phone;
      }

      if (trigger === "update" && session) {
        const userFromDB = await prisma.user.findUnique({
          where: { id: token.sub },
          select: {
            role: true,
            phone: true,
            name: true,
            image: true,
          },
        });
        if (userFromDB) {
          token.role = userFromDB.role as string;
          token.name = userFromDB.name;
          token.phone = userFromDB.phone;
          token.picture = userFromDB.image;
        }
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user && token.sub) {
        session.user.id = token.sub;
        session.user.role = token.role as string;
        session.user.name = token.name;
        session.user.phone = token.phone as string;
        session.user.image = token.picture;
      }

      return session;
    },
    async signIn({ user, account }) {
      if (account?.provider !== "credentials") return true;

      const userFromDB = await prisma.user.findUnique({
        where: { id: user.id },
      });

      if (!userFromDB?.emailVerified) return false;

      return true;
    },
  },
  events: {
    async linkAccount({ user }) {
      await prisma.user.update({
        where: { id: user.id },
        data: { emailVerified: new Date() },
      });
    },
  },
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  adapter: PrismaAdapter(prisma as any),
  session: { strategy: "jwt" },
  ...authConfig,
});
