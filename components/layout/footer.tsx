import { SocialIcon } from "@/components/social-icon";
import { copy, footSub, logo, socials } from "@/constants/constant";

export function Footer() {
  return (
    <footer className="border-t border-border bg-deep-black">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 py-12 sm:flex-row sm:px-6 lg:px-8">
        <div className="text-center sm:text-left">
          <p className="mb-2 font-display text-2xl text-foreground uppercase">
            {logo}
          </p>
          <p className="text-sm text-muted-foreground">{footSub}</p>
        </div>

        <nav aria-label="Social media" className="flex gap-6">
          {socials.map((item) => (
            <a
              key={item.id}
              href={item.href}
              aria-label={item.label}
              className="text-muted-foreground transition-colors hover:text-primary"
            >
              <SocialIcon name={item.icon} className="h-6 w-6" />
            </a>
          ))}
        </nav>

        <p className="text-center text-sm text-muted-foreground sm:text-right">
          © {new Date().getFullYear()} {copy}
        </p>
      </div>
    </footer>
  );
}
