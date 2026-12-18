import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const body = await request.json();
    const { name, email, phone, topic, message, consent } = body || {};

    const emailValid =
      typeof email === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (
      !name ||
      !String(name).trim() ||
      !emailValid ||
      !message ||
      !String(message).trim() ||
      !consent
    ) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Please complete every required field and agree to the privacy notice.",
        },
        { status: 400 }
      );
    }

    // Structured enquiry record ready for CRM / email provider integration
    const enquiryRecord = {
      id: `ibgh_${Date.now()}`,
      name: String(name).trim(),
      email: String(email).trim(),
      phone: phone ? String(phone).trim() : "",
      topic: topic ? String(topic).trim() : "General enquiry",
      message: String(message).trim(),
      receivedAt: new Date().toISOString(),
    };

    return NextResponse.json({
      ok: true,
      id: enquiryRecord.id,
      message: "Enquiry received successfully.",
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
