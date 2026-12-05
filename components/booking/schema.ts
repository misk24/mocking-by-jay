import * as z from "zod";

// Fields both booking forms collect.
export const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters").max(100),
  email: z.string().email("Invalid email address").max(255),
  phone: z.string().min(10, "Phone number must be at least 10 digits").max(20),
  notes: z
    .string()
    .max(1000, "Notes must be less than 1000 characters")
    .optional(),
});
