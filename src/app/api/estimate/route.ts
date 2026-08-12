import { NextResponse } from "next/server";
import { estimateSchema } from "@/lib/schemas";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Zod Validation
    const validatedData = estimateSchema.parse(body);

    // Artificial delay simulating proposal generation
    await new Promise((resolve) => setTimeout(resolve, 800));

    // TODO: Connect email provider (e.g. Resend, SendGrid, Postmark)
    // await resend.emails.send({
    //   from: "estimates@firstimpressionglass.com",
    //   to: validatedData.email,
    //   subject: `Your First Impression Glass Estimate Proposal`,
    //   html: `<p>Estimate details...</p>`,
    // });

    console.log("[API /api/estimate] Validated estimate request received:", validatedData);

    return NextResponse.json({
      ok: true,
      message: "Estimate proposal successfully created.",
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
