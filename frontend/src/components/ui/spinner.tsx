"use client";

import * as React from "react";
import { cn } from "@/lib/cn";

export function Spinner({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-block h-4 w-4 animate-spin rounded-full",
        "border-2 border-slate-300 border-t-slate-900",
        className,
      )}
    />
  );
}
