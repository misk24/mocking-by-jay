import { cn } from "@/lib/utils";

/** Shared spacing and background for landing sections. */
export function Section({
  className,
  ...props
}: React.ComponentProps<"section">) {
  return (
    <section
      className={cn(
        "bg-deep-black px-4 py-12 sm:px-6 lg:px-8 lg:py-24",
        className,
      )}
      {...props}
    />
  );
}

export function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-12 text-center font-display text-4xl text-primary md:text-5xl">
      {children}
    </h2>
  );
}
