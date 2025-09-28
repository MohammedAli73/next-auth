"use client";

import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useState } from "react";

export default function SignIn() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const result = await signIn("credentials", {
      username,
      password,
      redirect: false,
    });

    if (result?.ok) {
      router.push("/");
    } else {
      alert("Login failed! Try admin/password");
    }
  };

  const signInWithGoogle = async (e: React.MouseEvent) => {
    const result = await signIn("google");
    console.log("shit nigga");
    console.log("is Ok?", result?.ok);
    if (result?.ok) {
      console.log("ok redirect");
      router.push("/");
    } else {
      console.log("fuck no ");
      alert("Nigga sign in failed!");
    }
  };

  return (
    <div style={{ padding: "2rem" }}>
      <h1>Sign In</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Username:</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </div>
        <div>
          <label>Password:</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <button type="submit">Sign In</button>
      </form>
      <button onClick={signInWithGoogle}>Signin with Google</button>
      <p style={{ marginTop: "1rem", textAlign: "center" }}>
        Don't have an account?{" "}
        <Link href="/auth/register" style={{ color: "#0070f3" }}>
          Create one here
        </Link>
      </p>
    </div>
  );
}
