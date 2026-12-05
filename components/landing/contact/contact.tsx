import { Section, SectionTitle } from "@/components/landing/section";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { book, contacts, contactSection } from "./constant";

export function Contact() {
  return (
    <Section>
      <div className="mx-auto max-w-4xl">
        <SectionTitle>{contactSection.title}</SectionTitle>

        <div className="grid gap-8 md:grid-cols-2">
          <Card className="h-full border-border bg-card">
            <CardHeader>
              <CardTitle className="font-display text-2xl text-primary">
                {contacts.title}
              </CardTitle>
            </CardHeader>

            <CardContent className="space-y-4">
              {contacts.contacts.map(({ icon: Icon, label, href }) => (
                <div
                  key={label}
                  className="flex items-center gap-3 text-muted-foreground"
                >
                  <Icon className="h-5 w-5 text-primary" />
                  {href ? (
                    <a href={href} className="transition-colors hover:text-primary">
                      {label}
                    </a>
                  ) : (
                    <span>{label}</span>
                  )}
                </div>
              ))}
            </CardContent>
          </Card>

          {/* The whole card is the link */}
          <Card
            asChild
            className="block h-full border-border bg-card transition-colors hover:border-primary focus-visible:border-primary focus-visible:outline-none"
          >
            <Link href={book.button.href}>
              <CardHeader>
                <CardTitle className="font-display text-2xl text-primary">
                  {book.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex gap-3 text-muted-foreground">
                  <book.icon className="h-8 w-8 shrink-0 text-primary" />
                  <span>{book.button.label}</span>
                </div>
              </CardContent>
            </Link>
          </Card>
        </div>
      </div>
    </Section>
  );
}
