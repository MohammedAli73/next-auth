import { NextRequest, NextResponse } from "next/server";
import { saveUser, getUsers } from "@/lib/users";

export async function POST(request: NextRequest) {
  try {
    const { username, email, password, name } = await request.json();

    // Basic validation
    if (!username || !email || !password) {
      return NextResponse.json(
        { error: "Username, email, and password are required" },
        { status: 400 }
      );
    }

    if (password.length < 6) {
      return NextResponse.json(
        { error: "Password must be at least 6 characters" },
        { status: 400 }
      );
    }

    // Save user (in real app, hash the password!)
    const user = saveUser({
      username,
      email,
      password, // ⚠️ In production, hash this!
      name: name || username,
      createdAt: "",
    });

    // Return user without password
    const { password: _, ...userWithoutPassword } = user;

    return NextResponse.json(
      { message: "User created successfully", user: userWithoutPassword },
      { status: 201 }
    );
  } catch (error) {
    if (error instanceof Error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

// Optional: GET route to see users (for debugging)
export async function GET() {
  const users = getUsers();
  // Remove passwords from response
  const usersWithoutPasswords = users.map(({ password, ...user }) => user);
  return NextResponse.json(usersWithoutPasswords);
}
