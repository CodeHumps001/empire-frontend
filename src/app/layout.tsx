import type { Metadata, Viewport } from "next";
import "./globals.css";
import { AuthProvider } from "@/lib/auth-context";
import { Toaster } from "@/components/ui/sonner";

// 1. Enterprise OpenGraph, Metadata, and Favicon SEO Schema Config
export const metadata: Metadata = {
  title: "Presenza | Location-Verified Staff Attendance & Management",
  description:
    "Accurate, geofenced staff clock-in, real-time roster tracking, and automated payroll reporting built for modern healthcare facilities.",
  keywords: [
    "staff tracking",
    "geofenced clock in",
    "hospital attendance",
    "workforce management",
    "Presenza",
  ],
  authors: [{ name: "Presenza Development Team" }],

  // OpenGraph standard visual protocol configurations
  openGraph: {
    title: "Presenza | Location-Verified Staff Attendance",
    description:
      "Accurate, geofenced staff clock-in, real-time roster tracking, and automated payroll reporting built for modern healthcare facilities.",
    url: "https://presenza.com",
    siteName: "Presenza Workspace Engine",
    images: [
      {
        url: "/logo.png", // Direct path to your logo for rich text link previews
        width: 1200,
        height: 630,
        alt: "Presenza Smart Geofenced Workspace Interface Preview",
      },
    ],
    locale: "en_US",
    type: "website",
  },

  // Twitter dynamic analytics preview card hooks
  twitter: {
    card: "summary_large_image",
    title: "Presenza | Location-Verified Staff Attendance",
    description:
      "Accurate, geofenced staff clock-in and attendance logging for healthcare branches.",
    images: ["/logo.png"],
  },

  // Icon array schema binding your logo asset across all device sizes
  icons: {
    icon: [
      { url: "/logo.png", sizes: "32x32", type: "image/png" },
      { url: "/logo.png", sizes: "16x16", type: "image/png" },
      { url: "/logo.png", sizes: "192x192", type: "image/png" },
      { url: "/logo.png", sizes: "512x512", type: "image/png" },
    ],
    shortcut: ["/logo.png"],
    apple: [{ url: "/logo.png", sizes: "180x180", type: "image/png" }],
  },
};

// 2. Performance view ports configuration
export const viewport: Viewport = {
  themeColor: "#FF5A5F", // Sets the native phone browser status bar to Presenza Coral
  width: "device-width",
  initialScale: 1,
  maximumScale: 1, // Fixes sudden mobile viewport zoom bugs during user type actions
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="font-sans antialiased text-neutral-800 bg-neutral-50/30 selection:bg-[#FF5A5F]/20 selection:text-[#FF5A5F]">
        <AuthProvider>
          {children}

          {/* Polished Toaster position and theme alignment */}
          <Toaster
            position="top-right"
            richColors
            closeButton
            toastOptions={{
              style: {
                borderRadius: "12px",
                border: "1px solid #f0f0f0",
                boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.05)",
              },
            }}
          />
        </AuthProvider>
      </body>
    </html>
  );
}
