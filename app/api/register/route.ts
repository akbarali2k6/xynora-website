import { NextRequest, NextResponse } from "next/server";
import { registrationSchema } from "@/lib/schemas/registration";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // Validate payload against Zod schema
    const validationResult = registrationSchema.safeParse(body);

    if (!validationResult.success) {
      const firstError = validationResult.error.issues[0]?.message || "Invalid submission data";
      return NextResponse.json(
        {
          success: false,
          error: firstError,
        },
        { status: 400 }
      );
    }

    const { fullName, email, mobileNumber, batchTime } = validationResult.data;

    // Simulate database insertion or webhook call delay (500ms)
    await new Promise((resolve) => setTimeout(resolve, 500));

    /**
     * PRODUCTION INTEGRATION HOOKS:
     * ----------------------------------------------------
     * 1. Supabase:
     *    const { data, error } = await supabase.from('webinar_registrations').insert([{
     *       full_name: fullName,
     *       email: email,
     *       mobile: mobileNumber,
     *       batch_time: batchTime,
     *       created_at: new Date()
     *    }]);
     * 
     * 2. Google Sheets Webhook:
     *    await fetch(process.env.GOOGLE_SHEET_WEBHOOK_URL!, {
     *      method: 'POST',
     *      headers: { 'Content-Type': 'application/json' },
     *      body: JSON.stringify({ fullName, email, mobileNumber, batchTime, date: new Date() })
     *    });
     * ----------------------------------------------------
     */

    const registrationId = `REG-${Math.floor(100000 + Math.random() * 900000)}`;

    return NextResponse.json(
      {
        success: true,
        message: "Registration successful",
        data: {
          registrationId,
          fullName,
          email,
          mobileNumber,
          batchTime,
          registeredAt: new Date().toISOString(),
        },
      },
      { status: 200 }
    );
  } catch (err: unknown) {
    console.error("Registration error:", err);
    return NextResponse.json(
      {
        success: false,
        error: "Internal server error during registration",
      },
      { status: 500 }
    );
  }
}
