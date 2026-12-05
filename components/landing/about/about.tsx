import { Section, SectionTitle } from "@/components/landing/section";
import { aboutSection } from "./constant";

export function About() {
  return (
    <Section>
      <div className="mx-auto max-w-4xl">
        <SectionTitle>{aboutSection.title}</SectionTitle>

        <div className="space-y-6 text-base leading-relaxed text-muted-foreground sm:text-lg">
          {aboutSection.descriptions.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </Section>
  );
}
