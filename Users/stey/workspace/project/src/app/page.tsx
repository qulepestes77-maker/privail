import Link from "next/link";
import { Button } from "@/components/ui/button";
import MainHeader from "@/components/main-header";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <MainHeader />
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
              <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-2">
                  <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none">
                    Navigate Your Engineering Career with CivilCompass
                  </h1>
                  <p className="max-w-[600px] text-gray-500 md:text-xl dark:text-gray-400">
                    Your ultimate resource hub for professional development, exam preparation, and career advancement in civil engineering.
                  </p>
                </div>
                <div className="flex flex-col gap-2 min-[400px]:flex-row">
                  <Button asChild>
                    <Link href="/signup">
                      Join Now
                    </Link>
                  </Button>
                  <Button variant="outline" asChild>
                    <Link href="/login">
                      Member Login
                    </Link>
                  </Button>
                </div>
              </div>
              <img
                src="https://picsum.photos/seed/1/600/400"
                width="600"
                height="400"
                alt="Hero"
                className="mx-auto aspect-video overflow-hidden rounded-xl object-cover sm:w-full lg:order-last lg:aspect-square"
                data-ai-hint="professional engineering blueprints"
              />
            </div>
          </div>
        </section>
      </main>
      <footer className="flex items-center justify-center py-4">
        <p className="text-xs text-gray-500 dark:text-gray-400">© 2024 CivilCompass. All rights reserved.</p>
      </footer>
    </div>
  );
}
