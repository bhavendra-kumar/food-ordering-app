"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { getToken } from "@/lib/auth";
import { Spinner } from "@/components/ui/spinner";

export function Protected({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const token = getToken();

  useEffect(() => {
    if (!token) {
      router.push("/login");
    }
  }, [router, token]);

  if (!token)
    return (
      <div
        className="flex min-h-[60vh] items-center justify-center"
        aria-busy="true"
        aria-live="polite"
      >
        <div className="flex items-center gap-3 text-sm text-slate-600">
          <Spinner />
          <span>Redirecting…</span>
        </div>
      </div>
    );
  return <>{children}</>;
}
