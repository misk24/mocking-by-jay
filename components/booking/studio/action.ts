"use server";

import { sendBookingEmail } from "@/lib/booking-email";
import { equipments } from "./constant";
import { studioBookingPayloadSchema, type StudioBookingPayload } from "./schema";

export async function submitStudioBooking(input: StudioBookingPayload) {
  const parsed = studioBookingPayloadSchema.safeParse(input);

  if (!parsed.success) {
    return {
      status: "error",
      message: "Please check the form and try again.",
    } as const;
  }

  const data = parsed.data;
  const equipment = data.equipment
    .map((id) => equipments.find((item) => item.id === id)?.label ?? id)
    .join(", ");

  return sendBookingEmail({
    subject: "New Studio Booking",
    title: "New Studio Booking",
    replyTo: data.email,
    rows: [
      ["Name", data.name],
      ["Email", data.email],
      ["Phone", data.phone],
      ["Date", data.date],
      ["Time", data.time],
      ["Equipment", equipment],
      ["Details", data.notes || "-"],
    ],
  });
}
