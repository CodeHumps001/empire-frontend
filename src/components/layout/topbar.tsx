"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, LogOut, User as UserIcon } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { BrandLogo } from "@/components/shared/brand-logo";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuLabel,
} from "@/components/ui/dropdown-menu";
import { useAuth } from "@/lib/auth-context";
import { initials, cn } from "@/lib/utils";
import { NavItem } from "./sidebar";

export function Topbar({
  items,
  profileHref,
}: {
  items: NavItem[];
  profileHref: string;
}) {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <>
      {/* 1. MAIN GLOBAL DESKTOP & MOBILE HEADER ROW */}
      <header className="sticky top-0 z-40 flex h-16 w-full items-center justify-between border-b border-neutral-100 bg-white/80 backdrop-blur px-4 lg:px-8">
        {/* Mobile Menu Trigger Button */}
        <button
          type="button"
          className="lg:hidden p-2 -ml-2 text-neutral-600 hover:bg-neutral-50 rounded-xl transition-colors"
          onClick={() => setOpen(true)}
          aria-label="Open menu"
        >
          <Menu className="h-5 w-5" />
        </button>

        {/* Space clearing anchor for desktop views */}
        <div className="hidden lg:block" />

        {/* User Account Dropdown Menu Configuration */}
        <DropdownMenu>
          <DropdownMenuTrigger className="flex items-center gap-2 rounded-full outline-none hover:opacity-90 transition-opacity">
            <Avatar className="h-9 w-9 border border-neutral-100 shadow-sm">
              <AvatarFallback className="bg-gradient-to-tr from-[#FF5A5F]/10 to-[#FF7E67]/10 text-[#FF5A5F] font-bold text-xs">
                {initials(user?.firstName, user?.lastName)}
              </AvatarFallback>
            </Avatar>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="end"
            className="w-52 rounded-xl p-1.5 border-neutral-100 shadow-xl shadow-neutral-100/80"
          >
            <DropdownMenuLabel className="font-bold text-neutral-800 text-xs px-2.5 py-2">
              {user?.firstName} {user?.lastName}
            </DropdownMenuLabel>
            <DropdownMenuSeparator className="bg-neutral-50" />
            <DropdownMenuItem
              asChild
              className="rounded-lg font-semibold text-neutral-600 focus:text-neutral-900 focus:bg-neutral-50 cursor-pointer"
            >
              <Link
                href={profileHref}
                className="flex items-center gap-2 w-full py-1.5 px-2"
              >
                <UserIcon className="h-4 w-4 text-neutral-400" /> Profile
              </Link>
            </DropdownMenuItem>
            <DropdownMenuSeparator className="bg-neutral-50" />
            <DropdownMenuItem
              onClick={logout}
              className="rounded-lg font-semibold text-destructive focus:text-destructive focus:bg-destructive/5 cursor-pointer flex items-center gap-2 w-full py-1.5 px-2"
            >
              <LogOut className="h-4 w-4" /> Log out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </header>

      {/* ========================================================= */}
      {/* 2. ISOLATED FULL-SCREEN APP DRAWER MODAL OVERLAY         */}
      {/* ========================================================= */}
      {open && (
        <div className="fixed inset-0 h-screen w-screen bg-transparent z-[9999] lg:hidden">
          {/* Backdrop Mask Filter - Covers the absolute entire phone screen layout */}
          <div
            className="fixed inset-0 h-full w-full bg-neutral-900/50 backdrop-blur-md transition-opacity duration-300"
            onClick={() => setOpen(false)}
          />

          {/* Mobile Sliding Sidebar Body Panel */}
          <div className="fixed left-0 top-0 h-full w-72 bg-white border-r border-neutral-100 flex flex-col shadow-2xl animate-in slide-in-from-left duration-200">
            {/* Header Core branding lock */}
            <div className="flex items-center justify-between h-16 px-4 border-b border-neutral-100 bg-white shrink-0">
              <div className="flex items-center gap-2.5">
                <BrandLogo size={28} showText={false} />
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="p-1.5 rounded-lg text-neutral-400 hover:bg-neutral-50 hover:text-neutral-700 transition-colors"
                aria-label="Close menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Navigation Lists Links Section Container */}
            <nav className="flex-1 space-y-1.5 px-4 py-6 bg-white overflow-y-auto">
              {items.map((item) => {
                const active =
                  pathname === item.href ||
                  pathname?.startsWith(item.href + "/");
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-bold tracking-tight transition-all duration-150",
                      active
                        ? "bg-gradient-to-r from-[#FF5A5F] to-[#FF7E67] text-white shadow-md shadow-[#FF5A5F]/15"
                        : "text-neutral-500 hover:bg-neutral-50 hover:text-neutral-900",
                    )}
                  >
                    <item.icon
                      className={cn(
                        "h-4.5 w-4.5 shrink-0",
                        active ? "text-white" : "text-neutral-400",
                      )}
                    />
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>
      )}
    </>
  );
}
