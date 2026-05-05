import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";

import { BottomNav } from "@/components/BottomNav";
import { ServiceWorkerRegister } from "@/components/ServiceWorkerRegister";

import { DEV_SW_CLEANUP_SCRIPT } from "./dev-sw-cleanup";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Note App",
  description: "A simple notes-style app with an installable shell",
  manifest: "/manifest.json",
  icons: {
    icon: [{ url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" }],
    apple: "/icons/icon-192.png",
  },
  appleWebApp: {
    capable: true,
    title: "Note App",
    statusBarStyle: "default",
  },
  formatDetection: {
    telephone: false,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8fafc" },
    { media: "(prefers-color-scheme: dark)", color: "#0f172a" },
  ],
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.className}>
      <body className="min-h-dvh antialiased">
        {process.env.NODE_ENV === "development" ? (
          <Script
            id="dev-sw-cleanup"
            strategy="beforeInteractive"
            dangerouslySetInnerHTML={{ __html: DEV_SW_CLEANUP_SCRIPT }}
          />
        ) : null}
        <ServiceWorkerRegister />
        <div className="flex min-h-dvh flex-col">
          <main className="flex min-h-0 flex-1 flex-col pb-[calc(var(--nav-height)+var(--nav-safe))]">
            {children}
          </main>
          <BottomNav />
        </div>
      </body>
    </html>
  );
}
