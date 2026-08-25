import { NextRequest, NextResponse } from "next/server";
import { courseEnrollmentSchema } from "@/lib/schemas/enrollment";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const validationResult = courseEnrollmentSchema.safeParse(body);

    if (!validationResult.success) {
      const errorMsg = validationResult.error.issues[0]?.message || "Invalid registration data";
      return NextResponse.json({ success: false, error: errorMsg }, { status: 400 });
    }

    const { fullName, email, whatsappNumber } = validationResult.data;

    // Simulate saving registration details
    await new Promise((resolve) => setTimeout(resolve, 400));

    const registrationId = `ENR-${Math.floor(100000 + Math.random() * 900000)}`;

    /**
     * UPI / Payment Gateway Redirection URL:
     * (Replace with your actual Razorpay / Cashfree / Stripe / UPI link when ready)
     */
    const paymentUrl = process.env.PAYMENT_GATEWAY_URL || `/payment?ref=${registrationId}&email=${encodeURIComponent(email)}`;

    return NextResponse.json({
      success: true,
      message: "Registration submitted successfully",
      registrationId,
      paymentUrl,
    }, { status: 200 });

  } catch (err: unknown) {
    console.error("Course enrollment error:", err);
    return NextResponse.json({
      success: false,
      error: "Internal server error processing enrollment",
    }, { status: 500 });
  }
}
