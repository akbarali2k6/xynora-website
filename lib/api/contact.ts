import { ContactFormData } from "../schemas/contact";

export interface ContactResponse {
  success: boolean;
  message: string;
  inquiryId?: string;
  error?: string;
}

export async function submitContactInquiry(data: ContactFormData): Promise<ContactResponse> {
  try {
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error || "Failed to submit inquiry");
    }

    return result;
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : "An unexpected error occurred.";
    return {
      success: false,
      message: "Submission failed",
      error: errorMsg,
    };
  }
}
