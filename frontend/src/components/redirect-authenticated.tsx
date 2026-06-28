"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

import { useAuth } from "@/hooks/use-auth";

function RedirectAuthenticated({ to = "/baralhos" }: { to?: string }) {
  const router = useRouter();
  const { isAuthenticated, loading } = useAuth();

  useEffect(() => {
    if (!loading && isAuthenticated) {
      router.replace(to);
    }
  }, [loading, isAuthenticated, router, to]);

  return null;
}

export { RedirectAuthenticated };
