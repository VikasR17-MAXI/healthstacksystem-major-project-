'use client';
import { AuthButton } from "@/components/auth-button";
import { Header } from "@/components/header";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight, Briefcase, Calendar, LucideStethoscope } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-image');
  const { user, loading } = useAuth();

  return (
    <>
      <Header />
      <main className="flex-1">
        <section className="relative w-full h-[60vh] md:h-[70vh] flex items-center justify-center text-center">
          {heroImage && (
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              className="object-cover opacity-20"
              priority
              data-ai-hint={heroImage.imageHint}
            />
          )}
          <div className="relative container px-4 md:px-6 z-10">
            <div className="grid gap-6">
              <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl font-headline">
                Your Personal Health Companion
              </h1>
              <p className="mx-auto max-w-[700px] text-foreground/80 md:text-xl">
                Get AI-powered insights into your symptoms, personalized recommendations, and help scheduling appointments.
              </p>
              <div className="flex justify-center">
                {!loading && !user && (
                  <div className="flex gap-4">
                     <AuthButton />
                  </div>
                )}
                 {!loading && user && (
                  <Button asChild size="lg">
                    <Link href="/symptom-checker">
                      Get Started <ArrowRight className="ml-2" />
                    </Link>
                  </Button>
                )}
              </div>
            </div>
          </div>
        </section>

        <section className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
              <div className="flex flex-col items-center text-center">
                <div className="mb-4 rounded-full bg-primary/10 p-4 text-primary">
                  <LucideStethoscope className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold font-headline">Symptom Checker</h3>
                <p className="text-foreground/80">Describe your symptoms to get an AI-powered preliminary analysis.</p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="mb-4 rounded-full bg-primary/10 p-4 text-primary">
                  <Briefcase className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold font-headline">Personalized Plan</h3>
                <p className="text-foreground/80">Receive custom diet, lifestyle, and health recommendations.</p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="mb-4 rounded-full bg-primary/10 p-4 text-primary">
                  <Calendar className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold font-headline">Stay Organized</h3>
                <p className="text-foreground/80">Schedule appointments and set reminders for medications and diet.</p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
