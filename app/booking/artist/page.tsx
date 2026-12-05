import { ArtistBookingForm } from "@/components/booking/artist";
import { artistOption } from "@/components/booking/artist/constant";
import { BookingShell } from "@/components/booking/booking-shell";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Book Artist",
  description:
    "Book a Mocking by Jay artist for your concert, festival, club show or private event.",
};

export default async function BookArtistPage({
  searchParams,
}: {
  searchParams: Promise<{ artist?: string }>;
}) {
  const { artist } = await searchParams;
  // Only lock the form to artists that exist; ?artist=anything-else is ignored.
  const lockedArtist = artistOption.find((option) => option.value === artist)
    ?.value;

  return (
    <BookingShell
      title="Book an Artist"
      description="Fill out the form below and we'll get back to you within 24 hours."
    >
      <ArtistBookingForm lockedArtist={lockedArtist} />
    </BookingShell>
  );
}
