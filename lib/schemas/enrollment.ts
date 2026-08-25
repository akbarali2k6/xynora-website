import { z } from "zod";

export const courseEnrollmentSchema = z.object({
  fullName: z
    .string()
    .min(2, { message: "Full name must be at least 2 characters." })
    .max(80, { message: "Full name cannot exceed 80 characters." }),

  email: z
    .string()
    .min(1, { message: "Email address is required." })
    .email({ message: "Please provide a valid email address." }),

  whatsappNumber: z
    .string()
    .min(10, { message: "WhatsApp number must be at least 10 digits." })
    .max(15, { message: "WhatsApp number is too long." })
    .regex(/^[0-9+\s-]+$/, { message: "Please enter a valid phone/WhatsApp number." }),
});

export type CourseEnrollmentData = z.infer<typeof courseEnrollmentSchema>;
