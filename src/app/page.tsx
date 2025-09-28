"use client";

import { useSession, signOut } from "next-auth/react";
import Link from "next/link";
// ... existing imports ...

export default function Home() {
  const { data: session, status } = useSession();

  if (status === "loading") {
    return <div style={{ padding: "2rem" }}>Loading...</div>;
  }

  if (session) {
    return (
      <div style={{ padding: "2rem" }}>
        <h1>Welcome, {session.user?.name}!</h1>
        <p>Username: {}</p>
        <p>Email: {session.user?.email}</p>
        <button onClick={() => signOut()}>Sign Out</button>
      </div>
    );
  }

  return (
    <div style={{ padding: "2rem" }}>
      <h1>Welcome to NextAuth.js Learning!</h1>
      <p>You are not signed in.</p>

      <div style={{ display: "flex", gap: "1rem", marginTop: "1rem" }}>
        <Link href="/auth/signin" style={{ color: "blue" }}>
          Sign In
        </Link>
        <Link href="/auth/register" style={{ color: "green" }}>
          Create Account
        </Link>
      </div>
    </div>
  );
}
