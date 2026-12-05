"use client";

import { DateField } from "@/components/form/date";
import { SelectField } from "@/components/form/select";
import { TextField } from "@/components/form/text";
import { TextAreaField } from "@/components/form/textarea";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { zodResolver } from "@hookform/resolvers/zod";
import { format } from "date-fns";
import { useTransition } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { submitArtistBooking } from "./action";
import { artistOption, eventTypes } from "./constant";
import { ArtistBookingFormValues, artistBookingSchema } from "./schema";

interface ArtistBookingFormProps {
  /** Artist chosen from the landing page; the select is locked to it. */
  lockedArtist?: string;
}

export function ArtistBookingForm({ lockedArtist }: ArtistBookingFormProps) {
  const [isPending, startTransition] = useTransition();

  const form = useForm<ArtistBookingFormValues>({
    resolver: zodResolver(artistBookingSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      eventType: "",
      eventDate: undefined,
      eventLocation: "",
      artist: lockedArtist ?? "",
      notes: "",
    },
  });

  function onSubmit({ eventDate, ...values }: ArtistBookingFormValues) {
    startTransition(async () => {
      try {
        const result = await submitArtistBooking({
          ...values,
          eventDate: format(eventDate, "yyyy-MM-dd"),
        });

        if (result.status === "success") {
          toast.success("Booking request submitted!");
          form.reset();
        } else {
          toast.error(result.message);
        }
      } catch {
        toast.error("Failed to send booking");
      }
    });
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <TextField name="name" label="Full Name" placeholder="Your name" />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <TextField name="email" label="Email" placeholder="your@email.com" />
          <TextField
            name="phone"
            label="Phone Number"
            type="tel"
            placeholder="+1 (555) 000-0000"
          />
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <SelectField
            name="eventType"
            label="Event Type"
            options={eventTypes}
            placeholder="Select event type"
          />
          <DateField name="eventDate" label="Event Date" />
        </div>

        <TextField
          name="eventLocation"
          label="Event Location"
          placeholder="City, State or Venue Name"
        />

        <SelectField
          name="artist"
          label="Select Artist"
          options={artistOption}
          placeholder="Choose an artist"
          disabled={Boolean(lockedArtist)}
        />

        <TextAreaField
          name="notes"
          label="Additional Notes (Optional)"
          placeholder="Tell us more about your event, expected audience size, budget range, etc."
        />

        <Button
          type="submit"
          variant="hero"
          size="xl"
          className="w-full"
          disabled={isPending}
        >
          {isPending ? "Submitting..." : "Submit Booking Request"}
        </Button>
      </form>
    </Form>
  );
}
