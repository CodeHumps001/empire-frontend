"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  className?: string;
  size?: number;
  showText?: boolean;
}

export function BrandLogo({
  className,
  size = 36,
  showText = true,
}: BrandLogoProps) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <div
        className="relative overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm"
        style={{ width: size, height: size }}
      >
        <Image
          src="/logo.png"
          alt="Presenza logo"
          fill
          className="object-contain"
        />
      </div>
      {showText && (
        <span className="text-lg font-extrabold tracking-tight text-neutral-900">
          Presenza
        </span>
      )}
    </div>
  );
}
