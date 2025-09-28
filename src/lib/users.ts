// Simple file-based user storage (for learning purposes)
import fs from "fs";
import path from "path";

const usersFilePath = path.join(process.cwd(), "data", "users.json");

// Ensure data directory exists
const dataDir = path.dirname(usersFilePath);
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

// Initialize users file if it doesn't exist
if (!fs.existsSync(usersFilePath)) {
  fs.writeFileSync(usersFilePath, JSON.stringify([]));
}

export interface User {
  id: string;
  email: string;
  username: string;
  password: string; // In real apps, this should be hashed!
  name: string;
  createdAt: string;
}

export function getUsers(): User[] {
  try {
    const data = fs.readFileSync(usersFilePath, "utf8");
    return JSON.parse(data);
  } catch (error) {
    return [];
  }
}

export function saveUser(user: Omit<User, "id">): User {
  const users = getUsers();

  // Check if user already exists
  if (users.find((u) => u.email === user.email)) {
    throw new Error("User already exists with this email");
  }

  if (users.find((u) => u.username === user.username)) {
    throw new Error("User already exists with this username");
  }

  const newUser: User = {
    ...user,
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
  };

  users.push(newUser);
  fs.writeFileSync(usersFilePath, JSON.stringify(users, null, 2));

  return newUser;
}

export function validateUser(username: string, password: string): User | null {
  const users = getUsers();
  const user = users.find(
    (u) => u.username === username && u.password === password
  );
  return user || null;
}
