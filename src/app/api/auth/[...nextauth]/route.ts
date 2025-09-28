import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import Google from "next-auth/providers/google";
import { validateUser } from "@/lib/users";

const handler = NextAuth({
  providers: [
    Google({
      name: "google",
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
    }),
    CredentialsProvider({
      name: "credentials",
      credentials: {
        username: { label: "Username", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        // This is where you validate credentials
        // For now, we'll use a simple hardcoded check
        const user = validateUser(
          credentials?.username as string,
          credentials?.password as string
        );
        if (user) {
          const { password, ...person } = user;
          return user;
        }
        return null; // Login failed
      },
    }),
  ],
  session: {
    strategy: "jwt",
  },
  pages: {
    signIn: "/auth/signin", // We'll create this page next
  },
  callbacks: {
    async signIn(params) {
      return true;
    },
    async jwt({ token, user }) {
      if (user) {
        token.username = user.name;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.email = token.sub;
        session.user.name = token.username as string;
      }
      return session;
    },
  },
});

export { handler as GET, handler as POST };
