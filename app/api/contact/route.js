import { NextResponse } from "next/server";
import { validateContactPayload } from "@/lib/validation";
import { deliverHospitalEnquiry } from "@/lib/enquiryDelivery";

export async function POST(request) {
  try {
    const body = await request.json();
    const { isValid, errors, sanitized } = validateContactPayload(body);

    if (!isValid) {
      return NextResponse.json(
        {
          success: false,
          message: "Please review the highlighted fields and try again.",
          errors,
        },
        { status: 400 }
      );
    }

    const delivery = await deliverHospitalEnquiry({
      type: "contact",
      payload: sanitized,
    });

    return NextResponse.json({
      success: true,
      mode: delivery.mode,
      referenceId: delivery.referenceId,
      message:
        delivery.mode === "live"
          ? "Your message has been delivered to our hospital team."
          : "Demo Mode: Your enquiry passed validation. Email delivery is disabled in this demo preview—please call 092092 93148 for direct assistance.",
    });
  } catch {
    return NextResponse.json(
      {
        success: false,
        message:
          "We encountered an issue sending your message. Please call 092092 93148 directly.",
      },
      { status: 500 }
    );
  }
}
