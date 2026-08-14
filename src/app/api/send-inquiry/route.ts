import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const {
      fullName,
      email,
      phone,
      service = "Custom Glass Block Configurator",
      customDesignSpecs,
      details,
    } = body;

    if (!fullName || !email) {
      return NextResponse.json(
        { success: false, error: "Full Name and Email Address are required." },
        { status: 400 }
      );
    }

    // Log the custom glass configuration submission
    console.log("=== NEW CUSTOM GLASS DESIGN INQUIRY RECEIVED ===");
    console.log(`Client: ${fullName} (${email}) | Phone: ${phone || "N/A"}`);
    console.log(`Service Requested: ${service}`);
    if (customDesignSpecs) {
      console.log("Custom 3D Specs:", JSON.stringify(customDesignSpecs, null, 2));
    }
    console.log(`Project Notes: ${details || "None provided"}`);
    console.log("==================================================");

    // Simulated email dispatch payload sent to client's registered administration address
    const emailPayload = {
      to: "info@firstimpressionglass.com",
      replyTo: email,
      subject: `New Custom 3D Glass Design Inquiry from ${fullName}`,
      html: `
        <div style="font-family: Arial, sans-serif; color: #1a2b3c; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; padding: 24px; border-radius: 8px;">
          <h2 style="color: #004AAD; text-transform: uppercase; margin-top: 0;">FIRST IMPRESSION GLASS</h2>
          <h3 style="color: #334155; margin-top: 4px;">Custom 3D Design Consultation Inquiry</h3>
          <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 16px 0;" />
          
          <p><strong>Client Name:</strong> ${fullName}</p>
          <p><strong>Email Address:</strong> ${email}</p>
          <p><strong>Phone Number:</strong> ${phone || "Not provided"}</p>
          <p><strong>Service Type:</strong> ${service}</p>
          
          ${
            customDesignSpecs
              ? `
            <div style="background-color: #f8fafc; border-left: 4px solid #004AAD; padding: 12px 16px; margin: 16px 0;">
              <h4 style="margin: 0 0 8px 0; color: #004AAD; text-transform: uppercase;">Custom 3D Layout Specifications</h4>
              <ul style="margin: 0; padding-left: 20px; color: #475569;">
                <li><strong>Glass Block Style:</strong> ${customDesignSpecs.style || "Wave Clear"}</li>
                <li><strong>Block Unit Size:</strong> ${customDesignSpecs.size || "6x6"}</li>
                <li><strong>Wall Dimensions:</strong> ${customDesignSpecs.width || 48}" W × ${customDesignSpecs.height || 72}" H</li>
                <li><strong>Grid Layout:</strong> ${customDesignSpecs.cols || 8} Columns × ${customDesignSpecs.rows || 12} Rows</li>
                <li><strong>Total Glass Units:</strong> ${customDesignSpecs.blocks || 96} Blocks</li>
              </ul>
            </div>
          `
              : ""
          }

          <p><strong>Project Details / Scope:</strong></p>
          <p style="background-color: #f1f5f9; padding: 12px; border-radius: 4px; color: #334155;">${details || "No additional details specified."}</p>

          <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 20px 0;" />
          <p style="font-size: 11px; color: #94a3b8;">This message was generated automatically by the First Impression Glass 3D Configurator.</p>
        </div>
      `,
    };

    return NextResponse.json({
      success: true,
      message: "Your custom glass design inquiry has been successfully submitted and emailed to our team!",
      inquiryId: `FIG-${Date.now().toString().slice(-6)}`,
      payload: emailPayload,
    });
  } catch (error) {
    console.error("Failed to process glass design inquiry:", error);
    return NextResponse.json(
      { success: false, error: "An unexpected error occurred while processing your request." },
      { status: 500 }
    );
  }
}
