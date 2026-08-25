import { RegistrationFormData } from "../schemas/registration";

export interface RegistrationResponse {
  success: boolean;
  message: string;
  data?: {
    registrationId: string;
    fullName: string;
    email: string;
    batchTime: string;
    registeredAt: string;
  };
  error?: string;
}

/**
 * Reusable Form Submission API Handler
 * 
 * Production Connection Instructions:
 * --------------------------------------------------
 * 1. SUPABASE INTEGRATION:
 *    import { createClient } from '@supabase/supabase-js'
 *    const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!)
 *    const { data, error } = await supabase.from('webinar_registrations').insert([formData])
 * 
 * 2. FIREBASE FIRESTORE:
 *    import { db } from '@/lib/firebase'
 *    import { collection, addDoc } from 'firebase/firestore'
 *    await addDoc(collection(db, "registrations"), { ...formData, createdAt: new Date() })
 * 
 * 3. GOOGLE SHEETS / WEBHOOK (n8n / Make / Zapier):
 *    await fetch(process.env.NEXT_PUBLIC_WEBHOOK_URL!, {
 *      method: 'POST',
 *      headers: { 'Content-Type': 'application/json' },
 *      body: JSON.stringify(formData)
 *    })
 * --------------------------------------------------
 */

export async function submitWebinarRegistration(
  formData: RegistrationFormData
): Promise<RegistrationResponse> {
  try {
    // Call server-side Next.js API Route for security & network delivery
    const response = await fetch("/api/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error || "Failed to complete registration");
    }

    return result;
  } catch (err: unknown) {
    const errorMessage = err instanceof Error ? err.message : "An unexpected error occurred.";
    return {
      success: false,
      message: "Registration submission failed.",
      error: errorMessage,
    };
  }
}
