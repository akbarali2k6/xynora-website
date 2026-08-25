import { z } from "zod";

export const registrationSchema = z.object({
  fullName: z
    .string()
    .min(2, { message: "Full name must be at least 2 characters" })
    .max(60, { message: "Full name cannot exceed 60 characters" })
    .regex(/^[a-zA-Z\s.'-]+$/, { message: "Name can only contain letters and spaces" }),
  
  mobileNumber: z
    .string()
    .min(10, { message: "Mobile number must be 10 digits" })
    .max(10, { message: "Mobile number must be 10 digits" })
    .regex(/^[6-9]\d{9}$/, {
      message: "Enter a valid 10-digit Indian mobile number (starts with 6, 7, 8, or 9)",
    }),

  email: z
    .string()
    .min(1, { message: "Email address is required" })
    .email({ message: "Please enter a valid email address (e.g. name@domain.com)" }),

  batchTime: z
    .string()
    .min(1, { message: "Please select your preferred batch" }),

  agreedToTerms: z
    .boolean()
    .refine((val) => val === true, {
      message: "You must agree to be contacted regarding the webinar details",
    }),
});

export type RegistrationFormData = z.infer<typeof registrationSchema>;
