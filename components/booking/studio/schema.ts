import * as z from "zod";
import { contactSchema } from "../schema";

export const studioBookingSchema = contactSchema.extend({
  date: z.date({ message: "Please select a date" }),
  time: z.string().min(1, "Please select a time slot"),
  equipment: z
    .array(z.string())
    .min(1, "Please select at least one equipment option"),
});

export type StudioBookingFormValues = z.infer<typeof studioBookingSchema>;

// What the server action receives. The date travels as yyyy-MM-dd so the
// visitor's timezone can't shift it to the previous day on the server.
export const studioBookingPayloadSchema = studioBookingSchema.extend({
  date: z.iso.date(),
});

export type StudioBookingPayload = z.infer<typeof studioBookingPayloadSchema>;
