import { NextRequest, NextResponse } from "next/server";
import { BookingSubmission } from "@/types/booking";
import { getSessionType, isQualified } from "@/lib/validation";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const {
      name,
      email,
      whatsapp,
      company,
      website,
      instagram,
      industry,
      employees,
      budget,
      challenges,
      challengeOther,
      goals,
      goalOther,
      selectedDate,
      selectedTime,
    } = body;

    // Build the submission payload
    const submission: BookingSubmission = {
      timestamp: new Date().toISOString(),
      name,
      email,
      whatsapp,
      company,
      website: website || "",
      instagram: instagram || "",
      industry,
      employees,
      budget,
      challenges: [
        ...challenges,
        ...(challengeOther ? [`Lainnya: ${challengeOther}`] : []),
      ],
      challengeOther,
      goals: [...goals, ...(goalOther ? [`Lainnya: ${goalOther}`] : [])],
      goalOther,
      selectedDate,
      selectedTime,
      source: "Strategy Session Booking",
      qualified: isQualified(budget),
      sessionType: getSessionType(budget),
    };

    // Get Zapier webhook URL from environment
    const zapierWebhookUrl = process.env.ZAPIER_WEBHOOK_URL;

    if (!zapierWebhookUrl) {
      console.error("ZAPIER_WEBHOOK_URL not configured");
      // Still return success to user, but log the error
      return NextResponse.json({
        success: true,
        message: "Booking received (webhook not configured)",
        data: submission,
      });
    }

    // Send to Zapier webhook
    try {
      const zapierResponse = await fetch(zapierWebhookUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(submission),
      });

      if (!zapierResponse.ok) {
        console.error("Zapier webhook failed:", await zapierResponse.text());
      }
    } catch (webhookError) {
      console.error("Failed to send to Zapier:", webhookError);
      // Continue anyway - don't fail the booking for webhook issues
    }

    return NextResponse.json({
      success: true,
      message: "Booking submitted successfully",
      data: {
        sessionType: submission.sessionType,
        qualified: submission.qualified,
      },
    });
  } catch (error) {
    console.error("Booking API error:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Failed to process booking",
      },
      { status: 500 }
    );
  }
}
