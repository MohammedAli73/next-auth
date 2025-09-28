import type { Metadata } from "next";
import AuthProvider from "@/components/AuthProvider";
export const metadata: Metadata = {
  title: "NextAuth.js Learning App",
  description: "Learning NextAuth.js step by step",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          {/* We'll move SessionProvider to a client component */}
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
