"use client";

import { useUser } from "@/firebase";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";

const PUBLIC_PATHS = ["/", "/login", "/signup"];

export function AuthGate({ children }: { children: React.ReactNode }) {
  const { user, isUserLoading } = useUser();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (isUserLoading) return; // Wait until user state is loaded

    const isPublicPath = PUBLIC_PATHS.includes(pathname);

    if (!user && !isPublicPath) {
      router.push("/login");
    } else if (user && (pathname === "/login" || pathname === "/signup")) {
      router.push("/dashboard");
    }
  }, [user, isUserLoading, router, pathname]);

  // While loading, or for public pages, show children.
  // Or if user is logged in.
  if (isUserLoading || PUBLIC_PATHS.includes(pathname) || user) {
    return <>{children}</>;
  }

  // If not logged in and on a protected page, you can show a loader
  // while the redirect happens.
  return (
    <div className="flex items-center justify-center h-screen">
      <div>Loading...</div>
    </div>
  );
}
