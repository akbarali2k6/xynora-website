import { z } from "zod";

export const contactSchema = z.object({
  fullName: z
    .string()
    .min(2, { message: "Name must be at least 2 characters." })
    .max(80, { message: "Name cannot exceed 80 characters." }),
  
  email: z
    .string()
    .min(1, { message: "Email address is required." })
    .email({ message: "Please provide a valid email address (e.g. name@company.com)." }),

  serviceType: z
    .string()
    .min(1, { message: "Please select a service area." }),

  budgetRange: z
    .string()
    .min(1, { message: "Please select an estimated budget range." }),

  message: z
    .string()
    .min(10, { message: "Please provide a brief overview of your project (min 10 characters)." })
    .max(1500, { message: "Message cannot exceed 1500 characters." }),
});

export type ContactFormData = z.infer<typeof contactSchema>;
