"use client";

import * as React from "react";
import { cn } from "@/lib/cn";

type AlertVariant = "info" | "warning" | "danger";

const variantClasses: Record<AlertVariant, string> = {
  info: "border-slate-200 bg-white text-slate-800",
  warning: "border-amber-200 bg-amber-50 text-amber-900",
  danger: "border-rose-200 bg-rose-50 text-rose-900",
};

export function Alert({
  className,
  variant = "info",
  ...props
}: React.HTMLAttributes<HTMLDivElement> & { variant?: AlertVariant }) {
  return (
    <div
      role="status"
      className={cn(
        "rounded-lg border p-3 text-sm",
        variantClasses[variant],
        className,
      )}
      {...props}
    />
  );
}
