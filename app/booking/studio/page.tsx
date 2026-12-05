import { BookingShell } from "@/components/booking/booking-shell";
import { StudioBookingForm } from "@/components/booking/studio";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Book Studio",
  description:
    "Reserve recording, mixing and production time at the Mocking by Jay studio.",
};

export default function BookStudioPage() {
  return (
    <BookingShell
      title="Book Studio Time"
      description="Professional recording studio with top-tier equipment and experienced engineers."
    >
      <StudioBookingForm />
    </BookingShell>
  );
}
