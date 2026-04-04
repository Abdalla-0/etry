import { type DefaultSession, type DefaultUser } from "next-auth";
import { Role } from "@prisma/client";

declare module "next-auth" {
  interface User extends DefaultUser {
    role?: Role;
    phone?: string | null;
  }

  interface Session extends DefaultSession {
    user: {
      id: string;
      role?: Role;
      phone?: string | null;
    } & DefaultSession["user"];
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    role?: Role;
    phone?: string | null;
  }
}
