import Link from "next/link";
import { HeartPulse } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border bg-white py-12">
      <div className="container flex flex-col items-center justify-between gap-6 sm:flex-row">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <HeartPulse className="h-4.5 w-4.5" />
          </div>
          <span className="text-sm font-bold">Divine Netcare</span>
        </div>
        <p className="text-xs text-muted-foreground text-center">
          © {new Date().getFullYear()} Divine Netcare. Built for hospitals that value accuracy.
        </p>
        <div className="flex items-center gap-5">
          <Link href="/login" className="text-xs font-medium text-muted-foreground hover:text-foreground">Log in</Link>
          <a href="#features" className="text-xs font-medium text-muted-foreground hover:text-foreground">Features</a>
          <a href="#faq" className="text-xs font-medium text-muted-foreground hover:text-foreground">FAQ</a>
        </div>
      </div>
    </footer>
  );
}
