import { NextResponse } from "next/server";
import { getAppointmentServiceOptions } from "@/lib/hospital";
import { validateAppointmentPayload } from "@/lib/validation";
import { deliverHospitalEnquiry } from "@/lib/enquiryDelivery";

export async function POST(request) {
  try {
    const body = await request.json();
    const allowedServices = getAppointmentServiceOptions();
    const { isValid, errors, sanitized } = validateAppointmentPayload(
      body,
      allowedServices
    );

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
      type: "appointment",
      payload: sanitized,
    });

    return NextResponse.json({
      success: true,
      mode: delivery.mode,
      referenceId: delivery.referenceId,
      message:
        delivery.mode === "live"
          ? "Your appointment enquiry has been sent to the hospital reception team."
          : "Demo Mode: Your appointment request was validated successfully. No live hospital booking was transmitted in this preview environment.",
      summary: {
        service: sanitized.service,
        preferredDate: sanitized.preferredDate,
        preferredTime: sanitized.preferredTime || "Flexible",
      },
    });
  } catch {
    return NextResponse.json(
      {
        success: false,
        message:
          "We could not process your request right now. Please call the hospital directly at 092092 93148.",
      },
      { status: 500 }
    );
  }
}
