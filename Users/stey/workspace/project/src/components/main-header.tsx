"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useUser } from "@/firebase";
import { signOut } from "firebase/auth";
import { useAuth } from "@/firebase";
import { MountainIcon } from "lucide-react";
import { usePathname } from "next/navigation";

export default function MainHeader() {
  const { user, isUserLoading } = useUser();
  const auth = useAuth();
  const pathname = usePathname();


  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Error signing out: ", error);
    }
  };

  const navLinkClasses = (path: string) => 
    `text-sm font-medium hover:underline underline-offset-4 ${pathname === path ? 'text-primary' : ''}`;


  return (
    <header className="px-4 lg:px-6 h-14 flex items-center border-b">
      <Link href="/" className="flex items-center justify-center" prefetch={false}>
        <MountainIcon className="h-6 w-6" />
        <span className="sr-only">CivilCompass</span>
      </Link>
      <nav className="ml-auto flex items-center gap-4 sm:gap-6">
        {isUserLoading ? (
          <div className="text-sm">Loading...</div>
        ) : user ? (
          <>
            <Link href="/dashboard" className={navLinkClasses("/dashboard")} prefetch={false}>
              Dashboard
            </Link>
            <Link href="/knowledge-base" className={navLinkClasses("/knowledge-base")} prefetch={false}>
              Knowledge Base
            </Link>
            <Button variant="outline" size="sm" onClick={handleLogout}>
              Logout
            </Button>
          </>
        ) : (
          <>
            <Link href="/login" className="text-sm font-medium hover:underline underline-offset-4" prefetch={false}>
              Login
            </Link>
            <Button asChild size="sm">
              <Link href="/signup">Sign Up</Link>
            </Button>
          </>
        )}
      </nav>
    </header>
  );
}
