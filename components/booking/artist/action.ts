"use server";

import { resend } from "@/lib/resend";
import {
  artistBookingPayloadSchema,
  type ArtistBookingPayload,
} from "./schema";

type ActionState =
  | { status: "success" }
  | { status: "error"; message: string };

const HTML_ESCAPES: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

// Form input goes into an HTML email, so it has to be escaped.
const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (char) => HTML_ESCAPES[char]);

export async function submitArtistBooking(
  input: ArtistBookingPayload,
): Promise<ActionState> {
  const parsed = artistBookingPayloadSchema.safeParse(input);

  if (!parsed.success) {
    return { status: "error", message: "Please check the form and try again." };
  }

  const data = parsed.data;
  const rows: [label: string, value: string][] = [
    ["Name", data.name],
    ["Email", data.email],
    ["Phone", data.phone],
    ["Event", data.eventType],
    ["Date", data.eventDate],
    ["Location", data.eventLocation],
    ["Artist", data.artist],
    ["Details", data.notes || "-"],
  ];

  const { error } = await resend.emails.send({
    from: process.env.BOOKING_EMAIL_FROM ?? "onboarding@resend.dev",
    // shortcut: falls back to the original hard-coded inbox, drop the fallback once BOOKING_EMAIL_TO is set everywhere
    to: process.env.BOOKING_EMAIL_TO ?? "mail.sk2862@gmail.com",
    replyTo: data.email,
    subject: "New Artist Booking",
    html: `<h2>New Booking</h2>${rows
      .map(
        ([label, value]) =>
          `<p><strong>${label}:</strong> ${escapeHtml(value)}</p>`,
      )
      .join("")}`,
  });

  // Resend reports API failures in `error` instead of throwing.
  if (error) {
    console.error("Artist booking email failed:", error);
    return { status: "error", message: "Failed to send booking" };
  }

  return { status: "success" };
}
