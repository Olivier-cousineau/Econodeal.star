import type { Metadata } from "next";
import "./globals.css";
import ThemeToggle from "@/components/ThemeToggle";

export const metadata: Metadata = {
  title: "EconoDeal",
  description: "Le meilleur outil pour dénicher, revendre et économiser.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className="dark">
      <body className="min-h-dvh antialiased">
        <header className="border-b border-neutral-800">
          <div className="container flex items-center justify-between py-4 gap-4">
            <div className="flex items-center gap-3">
              <img src="/logo.svg" alt="EconoDeal" className="h-8 w-8" />
              <span className="text-lg font-semibold tracking-tight">EconoDeal</span>
            </div>
            <nav className="flex items-center gap-3">
              <a href="#" className="badge">FR</a>
              <a href="#" className="badge">EN</a>
              <a href="#" className="badge">ES</a>
              <ThemeToggle />
            </nav>
          </div>
        </header>
        <main className="container py-10">{children}</main>
        <footer className="container py-10">
          © {new Date().getFullYear()} EconoDeal — Le meilleur outil pour dénicher, revendre et économiser.
        </footer>
      </body>
    </html>
  );
}
