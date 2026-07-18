import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "MétéoApp - Votre météo en temps réel",
  description: "Découvrez les prévisions météo pour vos villes préférées avec MétéoApp.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100">
        <header className="border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 sticky top-0 z-50">
          <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
            <Link href="/" className="text-xl font-bold flex items-center gap-2">
              <span className="text-2xl">☁️</span>
              <span>MétéoApp</span>
            </Link>
          </div>
        </header>
        {children}
        <footer className="border-t border-zinc-200 dark:border-zinc-800 py-8 mt-auto">
          <div className="max-w-5xl mx-auto px-4 text-center text-zinc-500 text-sm">
            <p>&copy; {new Date().getFullYear()} MétéoApp - Projet Next.js</p>
            <p className="mt-1">Données fournies par Open-Meteo</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
