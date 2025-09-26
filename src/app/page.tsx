'use client';
import { Header } from "@/components/header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight, Briefcase, Calendar, LucideStethoscope } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-image');

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <section className="relative w-full h-screen flex items-center justify-center text-center overflow-hidden">
          {heroImage && (
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              className="object-cover opacity-10"
              priority
              data-ai-hint={heroImage.imageHint}
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-b from-background/5 via-background/50 to-background z-0"></div>
          <div className="relative container px-4 md:px-6 z-10 animate-fade-in">
            <div className="grid gap-6">
              <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl font-headline bg-clip-text text-transparent bg-gradient-to-r from-primary via-accent to-primary">
                HealthFriend: Your Personal Health Companion
              </h1>
              <p className="mx-auto max-w-[700px] text-foreground/80 md:text-xl">
                Get AI-powered insights into your symptoms, personalized recommendations, and help scheduling appointments—all in one place.
              </p>
              <div className="flex justify-center">
                <Button asChild size="lg" className="text-lg px-10 py-6 rounded-full shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <Link href="/symptom-checker">
                    Start Your Health Journey <ArrowRight className="ml-2" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section className="w-full py-12 md:py-24 lg:py-32 bg-background">
          <div className="container px-4 md:px-6">
             <div className="text-center mb-12">
               <h2 className="text-3xl font-bold font-headline">How It Works</h2>
               <p className="text-muted-foreground">A simple, three-step process to better health insights.</p>
             </div>
            <div className="grid gap-8 sm:grid-cols-1 md:grid-cols-3">
              <Card className="transform hover:scale-105 transition-transform duration-300 ease-in-out shadow-md hover:shadow-primary/20">
                <CardHeader className="flex flex-row items-center gap-4">
                  <div className="rounded-full bg-primary/10 p-3 text-primary">
                    <LucideStethoscope className="h-8 w-8" />
                  </div>
                  <CardTitle className="font-headline text-2xl">Symptom Checker</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-foreground/80">Describe your symptoms using text or voice to get an AI-powered preliminary analysis instantly.</p>
                </CardContent>
              </Card>
               <Card className="transform hover:scale-105 transition-transform duration-300 ease-in-out shadow-md hover:shadow-primary/20">
                <CardHeader className="flex flex-row items-center gap-4">
                  <div className="rounded-full bg-primary/10 p-3 text-primary">
                    <Briefcase className="h-8 w-8" />
                  </div>
                  <CardTitle className="font-headline text-2xl">Personalized Plan</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-foreground/80">Receive a custom health report with diet, lifestyle, and wellness recommendations tailored to you.</p>
                </CardContent>
              </Card>
               <Card className="transform hover:scale-105 transition-transform duration-300 ease-in-out shadow-md hover:shadow-primary/20">
                <CardHeader className="flex flex-row items-center gap-4">
                  <div className="rounded-full bg-primary/10 p-3 text-primary">
                    <Calendar className="h-8 w-8" />
                  </div>
                  <CardTitle className="font-headline text-2xl">Book Appointments</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-foreground/80">Schedule appointments, set reminders for medications, and find doctors near you on an interactive map.</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
