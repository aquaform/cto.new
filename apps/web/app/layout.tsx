import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Monorepo Starter",
  description: "Next.js frontend for the FastAPI ML service",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="min-h-screen bg-slate-950 text-slate-100">
          <main className="mx-auto flex max-w-4xl flex-col gap-8 px-6 py-16">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
