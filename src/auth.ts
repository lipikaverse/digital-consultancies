
import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { z } from "zod";
import clientPromise from "@/lib/mongodb";

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

const validRoles = ["SUPER_ADMIN", "ADMIN", "TEAM_MEMBER"] as const;

export const { handlers, auth, signIn, signOut } = NextAuth({
  secret: process.env.AUTH_SECRET,

  session: {
    strategy: "jwt",
    maxAge: 60 * 60 * 8,
  },

  pages: {
    signIn: "/admin/login",
  },

  providers: [
    Credentials({
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },

      async authorize(credentials) {
        const parsed = loginSchema.safeParse(credentials);

        if (!parsed.success) return null;

        const client = await clientPromise;
        const db = client.db("digital_consultancies");

        const user = await db.collection("admin_users").findOne({
          email: parsed.data.email.toLowerCase().trim(),
          active: true,
        });

        if (
          !user ||
          typeof user.passwordHash !== "string" ||
          typeof user.name !== "string" ||
          !validRoles.includes(user.role)
        ) {
          return null;
        }

        const validPassword = await bcrypt.compare(
          parsed.data.password,
          user.passwordHash
        );

        if (!validPassword) return null;

        await db.collection("admin_users").updateOne(
          { _id: user._id },
          { $set: { lastLogin: new Date() } }
        );

        return {
          id: user._id.toString(),
          name: user.name,
          email: user.email,
          role: user.role,
        };
      },
    }),
  ],

  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = user.role;
      }

      return token;
    },

    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
        session.user.role = token.role as
          | "SUPER_ADMIN"
          | "ADMIN"
          | "TEAM_MEMBER";
      }

      return session;
    },
  },
});
