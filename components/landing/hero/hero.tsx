import { Button } from "@/components/ui/button";
import heroImage from "@/public/images/hero-studio.jpg";
import Image from "next/image";
import Link from "next/link";
import { heroSection } from "./constant";

export function Hero() {
  return (
    <section className="relative flex min-h-svh items-center justify-center overflow-hidden pt-16 sm:pt-20">
      {/* next/image resizes the photo and preloads it, which the old CSS background did not */}
      <Image
        src={heroImage}
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-linear-to-b from-[#0c0a0a]/70 to-[#0c0a0a]/90" />
      <div className="absolute inset-0 bg-gradient-hero opacity-80" />

      <div className="relative z-10 mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <div className="animate-rise mb-8">
          <h1 className="mb-4 font-display text-7xl tracking-tight text-foreground uppercase sm:text-8xl md:text-9xl">
            {heroSection.title}
          </h1>

          <div className="mx-auto mb-6 h-1 w-32 bg-primary" />

          <p className="text-xl tracking-widest text-muted-foreground uppercase sm:text-2xl">
            {heroSection.sub}
          </p>
        </div>

        <div className="animate-rise mt-12 [--rise-delay:150ms]">
          <Button
            variant="hero"
            size="xl"
            className="px-16 py-8 text-xl sm:text-2xl"
            asChild
          >
            <Link href={heroSection.cta.href}>{heroSection.cta.label}</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
