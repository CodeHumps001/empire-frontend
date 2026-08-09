"use client";

import * as React from "react";
import { Eye, EyeOff } from "lucide-react";
import { Input, type InputProps } from "@/components/ui/input";
import { cn } from "@/lib/utils";

const PasswordInput = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, ...props }, ref) => {
    const [show, setShow] = React.useState(false);

    return (
      <div className="relative group/password">
        <Input
          ref={ref}
          type={show ? "text" : "password"}
          className={cn(
            "pr-11 rounded-xl border-neutral-200 transition-all focus-visible:ring-[#FF5A5F]/20 focus-visible:border-[#FF5A5F]",
            className,
          )}
          {...props}
        />
        <button
          type="button"
          onClick={() => setShow((s) => !s)}
          className="absolute right-3 top-1/2 -translate-y-1/2 h-8 w-8 flex items-center justify-center rounded-lg text-neutral-400 hover:text-neutral-600 hover:bg-neutral-50 active:scale-95 transition-all outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A5F]/20"
          tabIndex={-1}
          aria-label={show ? "Hide password" : "Show password"}
        >
          {show ? (
            <EyeOff className="h-4 w-4 transition-transform duration-200" />
          ) : (
            <Eye className="h-4 w-4 transition-transform duration-200" />
          )}
        </button>
      </div>
    );
  },
);
PasswordInput.displayName = "PasswordInput";

export { PasswordInput };
