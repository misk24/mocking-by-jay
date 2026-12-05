"use client";

import { CheckboxField } from "@/components/form/checkbox";
import { DateField } from "@/components/form/date";
import { SelectField } from "@/components/form/select";
import { TextField } from "@/components/form/text";
import { TextAreaField } from "@/components/form/textarea";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { zodResolver } from "@hookform/resolvers/zod";
import { format } from "date-fns";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { equipments, timeSlots } from "./constant";
import { StudioBookingFormValues, studioBookingSchema } from "./schema";

export function StudioBookingForm() {
  const form = useForm<StudioBookingFormValues>({
    resolver: zodResolver(studioBookingSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      time: "",
      equipment: [],
      notes: "",
    },
  });

  function onSubmit(values: StudioBookingFormValues) {
    // shortcut: nothing is sent anywhere yet, so this only shows the toast. Add a server action like the artist form's before launch.
    toast.success("Booking request submitted!", {
      description: `We've received your studio booking for ${format(values.date, "PPP")} at ${values.time}. We'll contact you within 24 hours.`,
    });
    form.reset();
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <TextField name="name" label="Full Name" placeholder="Your name" />

        <div className="grid gap-6 md:grid-cols-2">
          <TextField name="email" label="Email" placeholder="your@email.com" />
          <TextField
            name="phone"
            label="Phone Number"
            type="tel"
            placeholder="+1 (555) 000-0000"
          />
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <DateField name="date" label="Select Date" />
          <SelectField
            name="time"
            label="Select Time Slot"
            options={timeSlots}
            placeholder="Select time slot"
          />
        </div>

        <CheckboxField
          name="equipment"
          label="Equipment & Add-ons"
          options={equipments}
        />

        <TextAreaField
          name="notes"
          label="Additional Notes (Optional)"
          placeholder="Tell us about your project, special requirements, or any questions..."
        />

        <Button type="submit" variant="hero" size="xl" className="w-full">
          Submit Booking Request
        </Button>
      </form>
    </Form>
  );
}
