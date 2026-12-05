import * as z from "zod";
import { contactSchema } from "../schema";

export const artistBookingSchema = contactSchema.extend({
  eventType: z.string().min(1, "Please select an event type"),
  eventDate: z.date({ message: "Event date is required" }),
  eventLocation: z
    .string()
    .min(2, "Location must be at least 2 characters")
    .max(200),
  artist: z.string().min(1, "Please select an artist"),
});

export type ArtistBookingFormValues = z.infer<typeof artistBookingSchema>;

// What the server action receives. The date travels as yyyy-MM-dd so the
// visitor's timezone can't shift it to the previous day on the server.
export const artistBookingPayloadSchema = artistBookingSchema.extend({
  eventDate: z.iso.date(),
});

export type ArtistBookingPayload = z.infer<typeof artistBookingPayloadSchema>;
