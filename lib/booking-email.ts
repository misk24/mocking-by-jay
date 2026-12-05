import { resend } from "@/lib/resend";

export type ActionState =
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

/** Emails a booking request to the label. Shared by the artist and studio actions. */
export async function sendBookingEmail({
  subject,
  title,
  replyTo,
  rows,
}: {
  subject: string;
  title: string;
  replyTo: string;
  rows: [label: string, value: string][];
}): Promise<ActionState> {
  const { error } = await resend.emails.send({
    from: process.env.BOOKING_EMAIL_FROM ?? "onboarding@resend.dev",
    // shortcut: falls back to the original hard-coded inbox, drop the fallback once BOOKING_EMAIL_TO is set everywhere
    to: process.env.BOOKING_EMAIL_TO ?? "mail.sk2862@gmail.com",
    replyTo,
    subject,
    html: `<h2>${escapeHtml(title)}</h2>${rows
      .map(
        ([label, value]) =>
          `<p><strong>${label}:</strong> ${escapeHtml(value)}</p>`,
      )
      .join("")}`,
  });

  // Resend reports API failures in `error` instead of throwing.
  if (error) {
    console.error(`${title} email failed:`, error);
    return { status: "error", message: "Failed to send booking" };
  }

  return { status: "success" };
}
