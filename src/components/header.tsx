import Link from "next/link";
import { Logo } from "@/components/icons/logo";
import { Button } from "./ui/button";
import { ArrowRight } from "lucide-react";

export function Header() {
  return (
    <header className="px-4 lg:px-6 h-16 flex items-center bg-transparent z-20 absolute top-0 left-0 right-0">
      <Link href="/" className="flex items-center justify-center">
        <Logo className="h-8 w-8 text-primary" />
        <span className="ml-3 text-2xl font-bold font-headline">HealthFriend</span>
      </Link>
      <div className="ml-auto">
        <Button asChild>
          <Link href="/symptom-checker">
            Get Started <ArrowRight className="ml-2" />
          </Link>
        </Button>
      </div>
    </header>
  );
}
