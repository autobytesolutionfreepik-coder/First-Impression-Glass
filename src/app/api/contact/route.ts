import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/schemas";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Zod Validation
    const validatedData = contactSchema.parse(body);

    // Artificial delay simulating processing
    await new Promise((resolve) => setTimeout(resolve, 800));

    // TODO: Connect email provider (e.g. Resend, SendGrid, Postmark, or AWS SES)
    // await resend.emails.send({
    //   from: "consultation@firstimpressionglass.com",
    //   to: "leads@firstimpressionglass.com",
    //   subject: `New Consultation Booking: ${validatedData.fullName}`,
    //   html: `<p>Contact Details: ...</p>`,
    // });

    console.log("[API /api/contact] Validated booking request received:", validatedData);

    return NextResponse.json({
      ok: true,
      message: "Consultation request successfully received.",
      data: validatedData,
    });
  } catch (error: any) {
    return NextResponse.json(
      {
        ok: false,
        error: error.message || "Invalid request payload.",
      },
      { status: 400 }
    );
  }
}
