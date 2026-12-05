import { Section } from "@/components/landing/section";
import { Quote } from "lucide-react";
import { quoteSection } from "./constant";

export function Quotes() {
  return (
    <Section className="px-8 sm:px-16 lg:px-8">
      <figure className="relative mx-auto max-w-4xl">
        <Quote
          aria-hidden
          className="absolute -top-4 -left-4 h-16 w-16 text-primary md:-left-8"
        />

        <blockquote className="relative z-10 px-6 pt-8 md:px-12">
          <p className="text-xl leading-relaxed font-light text-foreground italic md:text-2xl lg:text-3xl">
            {quoteSection.quote}
          </p>
        </blockquote>

        <figcaption className="px-6 pt-6 text-sm tracking-widest text-muted-foreground uppercase md:px-12 md:text-base">
          {quoteSection.author}
        </figcaption>
      </figure>
    </Section>
  );
}
