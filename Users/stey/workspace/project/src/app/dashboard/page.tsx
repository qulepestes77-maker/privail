"use client";

import Link from "next/link";
import { useUser } from "@/firebase";
import MainHeader from "@/components/main-header";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";

export default function Dashboard() {
  const { user } = useUser();

  return (
    <div className="flex flex-col min-h-screen">
      <MainHeader />
      <main className="flex-1 p-4 md:p-6 lg:p-8">
        <div className="container mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold">Welcome, {user?.displayName || 'User'}!</h1>
            <p className="text-gray-500 dark:text-gray-400">Here's your starting point for engineering excellence.</p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <Link href="/knowledge-base">
              <Card className="hover:shadow-lg transition-shadow h-full flex flex-col">
                <CardHeader>
                  <CardTitle>Knowledge Base</CardTitle>
                  <CardDescription>
                    Browse articles, share insights, and learn from the community.
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex-grow flex items-end justify-between">
                  <p className="text-sm font-medium">Go to Knowledge Base</p>
                  <ArrowRight className="h-4 w-4" />
                </CardContent>
              </Card>
            </Link>
            
            <Card className="bg-muted/40 cursor-not-allowed h-full flex flex-col">
               <CardHeader>
                  <CardTitle>CPD Tracker (Coming Soon)</CardTitle>
                  <CardDescription>
                    Log and manage your Continuing Professional Development hours.
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex-grow flex items-end justify-between">
                    <p className="text-sm font-medium text-muted-foreground">Unavailable</p>
                </CardContent>
            </Card>

            <Card className="bg-muted/40 cursor-not-allowed h-full flex flex-col">
               <CardHeader>
                  <CardTitle>AI Career Suggester (Coming Soon)</CardTitle>
                  <CardDescription>
                    Get AI-powered career suggestions based on your profile.
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex-grow flex items-end justify-between">
                    <p className="text-sm font-medium text-muted-foreground">Unavailable</p>
                </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
