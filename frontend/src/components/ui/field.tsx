"use client";

import * as React from "react";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/cn";

export function Field({
  label,
  htmlFor,
  hint,
  error,
  className,
  children,
}: {
  label: string;
  htmlFor: string;
  hint?: string;
  error?: string;
  className?: string;
  children: React.ReactNode;
}) {
  const describedBy = hint || error ? `${htmlFor}-desc` : undefined;

  return (
    <div className={cn("space-y-1.5", className)}>
      <Label htmlFor={htmlFor}>{label}</Label>
      <div aria-describedby={describedBy}>{children}</div>
      {(hint || error) && (
        <p
          id={`${htmlFor}-desc`}
          className={cn(
            "text-xs",
            error ? "text-rose-700" : "text-slate-500",
          )}
        >
          {error ?? hint}
        </p>
      )}
    </div>
  );
}
