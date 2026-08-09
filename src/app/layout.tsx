import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "@/lib/auth-context";
import { Toaster } from "@/components/ui/sonner";

// Note: intentionally NOT using next/font/google here. That helper fetches font
// files from fonts.googleapis.com at build time, and if that request fails
// (corporate proxy, firewall, offline CI, restricted host) the whole build
// fails and every route 404s. We use a plain system-first font stack instead
// (see --font-sans in globals.css) - zero network dependency, still looks
// clean everywhere. If you want actual Inter and know your build has internet
// access, you can reintroduce next/font/google yourself.

export const metadata: Metadata = {
  title: "Divine Netcare | Staff Attendance & Management",
  description: "Location-verified staff clock-in, attendance tracking, and workforce management built for hospitals.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <AuthProvider>
          {children}
          <Toaster position="top-right" richColors />
        </AuthProvider>
      </body>
    </html>
  );
}

