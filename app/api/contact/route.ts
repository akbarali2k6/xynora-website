import { NextRequest, NextResponse } from "next/server";
import { contactSchema } from "@/lib/schemas/contact";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const validationResult = contactSchema.safeParse(body);

    if (!validationResult.success) {
      const errorMsg = validationResult.error.issues[0]?.message || "Invalid inquiry data";
      return NextResponse.json({ success: false, error: errorMsg }, { status: 400 });
    }

    const { fullName, email, serviceType, budgetRange, message } = validationResult.data;

    // Simulate backend delivery / notification dispatch
    await new Promise((resolve) => setTimeout(resolve, 400));

    const inquiryId = `XYN-${Math.floor(100000 + Math.random() * 900000)}`;

    return NextResponse.json({
      success: true,
      message: "Inquiry received successfully",
      inquiryId,
      data: {
        fullName,
        email,
        serviceType,
        budgetRange,
        message,
        receivedAt: new Date().toISOString(),
      }
    }, { status: 200 });

  } catch (err: unknown) {
    console.error("Contact API error:", err);
    return NextResponse.json({
      success: false,
      error: "Internal server error processing inquiry",
    }, { status: 500 });
  }
}
