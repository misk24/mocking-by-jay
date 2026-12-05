import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

interface BookingShellProps {
  title: string;
  description: string;
  children: React.ReactNode;
}

/** Page frame shared by every booking form: back link, title, and the form card. */
export function BookingShell({
  title,
  description,
  children,
}: BookingShellProps) {
  return (
    <div className="min-h-screen bg-background">
      <div className="border-b border-border">
        <div className="animate-rise mx-auto max-w-7xl p-4 sm:p-6 lg:p-8">
          <Button variant="urban" className="mb-2" asChild>
            <Link href="/">
              <ArrowLeft />
              Back to Home
            </Link>
          </Button>
          <h1 className="font-display text-4xl text-primary md:text-5xl">
            {title}
          </h1>
          <p className="mt-2 text-muted-foreground">{description}</p>
        </div>
      </div>

      <div className="px-4 py-12">
        <Card className="animate-rise mx-auto max-w-2xl border-border bg-card">
          <CardContent className="p-4 md:p-6">{children}</CardContent>
        </Card>
      </div>
    </div>
  );
}
