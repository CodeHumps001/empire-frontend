"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";
import { BrandLogo } from "@/components/shared/brand-logo";

export interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
}

export function Sidebar({
  items,
  hospitalName,
}: {
  items: NavItem[];
  hospitalName?: string;
}) {
  const pathname = usePathname();

  return (
    <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 border-r border-neutral-100 bg-white z-50">
      {/* Premium Presenza Header Module */}
      <div className="flex items-center gap-2.5 px-6 h-16 border-b border-neutral-100 bg-white">
        <div className="flex h-8 w-8 items-center justify-center">
          <BrandLogo size={28} showText={false} />
        </div>
        <div className="min-w-0">
          <p className="text-sm font-extrabold text-neutral-800 leading-none tracking-tight">
            Presenza
          </p>
          {hospitalName && (
            <p className="text-[10px] font-bold text-neutral-400 truncate mt-0.5 max-w-[150px]">
              {hospitalName}
            </p>
          )}
        </div>
      </div>

      {/* Nav Link Navigation Section */}
      <nav className="flex-1 space-y-1 px-3 py-4 bg-white">
        {items.map((item) => {
          const active =
            pathname === item.href || pathname?.startsWith(item.href + "/");
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-bold tracking-tight transition-all duration-200",
                active
                  ? "bg-gradient-to-r from-[#FF5A5F] to-[#FF7E67] text-white shadow-sm shadow-[#FF5A5F]/15"
                  : "text-neutral-500 hover:bg-neutral-50 hover:text-neutral-900",
              )}
            >
              <item.icon
                className={cn(
                  "h-4.5 w-4.5 shrink-0",
                  active
                    ? "text-white"
                    : "text-neutral-400 group-hover:text-neutral-600",
                )}
              />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
