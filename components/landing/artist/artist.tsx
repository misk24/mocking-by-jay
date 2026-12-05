import { AudioPlayer } from "@/components/audio-player";
import { Section, SectionTitle } from "@/components/landing/section";
import { Reveal } from "@/components/motion/reveal";
import { SocialIcon } from "@/components/social-icon";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { socials } from "@/constants/constant";
import { Music2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { artists, artistSection } from "./constant";

export function Artist() {
  return (
    <Section>
      <SectionTitle>{artistSection.title}</SectionTitle>

      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2 lg:gap-8">
        {artists.map((artist, index) => {
          const artistSocials = socials.filter((item) =>
            artist.socials.includes(item.id),
          );

          return (
            // Stagger by column so a row's two cards enter together-ish without long waits down the page
            <Reveal key={artist.id} delay={(index % 2) * 0.15}>
              <Card className="group h-full overflow-hidden border-border bg-card transition-colors duration-500 hover:border-primary">
                <div className="relative aspect-square overflow-hidden">
                  <Image
                    src={artist.image}
                    alt={artist.name}
                    fill
                    sizes="(min-width: 1152px) 560px, (min-width: 768px) 45vw, 100vw"
                    className="object-cover transition-transform duration-700 motion-safe:group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-linear-to-t from-deep-black via-deep-black/50 to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-40" />

                  <div className="absolute right-0 bottom-0 left-0 p-6 text-white">
                    <div className="mb-2 flex items-center gap-2">
                      <Music2 className="h-4 w-4 text-primary" />
                      <span className="text-sm font-semibold tracking-wider text-primary uppercase">
                        {artist.genre}
                      </span>
                    </div>

                    <h3 className="mb-2 font-display text-4xl uppercase transition-colors group-hover:text-primary">
                      {artist.name}
                    </h3>
                  </div>
                </div>

                <div className="space-y-4 p-6">
                  <p className="leading-relaxed text-muted-foreground">
                    {artist.bio}
                  </p>

                  <AudioPlayer
                    trackName={artist.track.name}
                    artistName={artist.name}
                    audioUrl={artist.track.url}
                  />

                  <div className="flex items-center justify-between border-t border-border pt-4">
                    <div className="flex gap-3">
                      {artistSocials.map((social) => (
                        <a
                          key={social.id}
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-muted-foreground transition-colors hover:text-primary"
                          aria-label={`${artist.name} on ${social.label}`}
                        >
                          <SocialIcon name={social.icon} className="h-5 w-5" />
                        </a>
                      ))}
                    </div>

                    <Button
                      variant="urban"
                      className="hover:text-primary"
                      asChild
                    >
                      <Link href={`${artistSection.book.href}${artist.slug}`}>
                        {artistSection.book.label} {artist.name}
                      </Link>
                    </Button>
                  </div>
                </div>
              </Card>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
