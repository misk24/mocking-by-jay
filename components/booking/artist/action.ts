"use server";

import { sendBookingEmail } from "@/lib/booking-email";
import {
  artistBookingPayloadSchema,
  type ArtistBookingPayload,
} from "./schema";

export async function submitArtistBooking(input: ArtistBookingPayload) {
  const parsed = artistBookingPayloadSchema.safeParse(input);

  if (!parsed.success) {
    return {
      status: "error",
      message: "Please check the form and try again.",
    } as const;
  }

  const data = parsed.data;

  return sendBookingEmail({
    subject: "New Artist Booking",
    title: "New Booking",
    replyTo: data.email,
    rows: [
      ["Name", data.name],
      ["Email", data.email],
      ["Phone", data.phone],
      ["Event", data.eventType],
      ["Date", data.eventDate],
      ["Location", data.eventLocation],
      ["Artist", data.artist],
      ["Details", data.notes || "-"],
    ],
  });
}
