import { NextResponse } from "next/server";
import { Resend } from "resend";
import { readEmailField, readJsonObject, readStringField, RequestValidationError } from "@/lib/request-validation";

const DEFAULT_FROM_EMAIL = "Vertalis <onboarding@resend.dev>";
const DEFAULT_TO_EMAIL = "tim@vertalislegal.com";

function deliveryFailure() {
  // Log only a static category, never provider diagnostics or signup details.
  console.error("Insights signup delivery was not confirmed.");
  return NextResponse.json(
    { error: "Unable to confirm delivery. Please try again later." },
    { status: 503 },
  );
}

export async function POST(req: Request) {
  try {
    const body = await readJsonObject(req);
    const website = readStringField(body, "website", { maxLength: 500 });

    if (website) return NextResponse.json({ success: true });
    const email = readEmailField(body);

    const apiKey = process.env.RESEND_API_KEY?.trim();
    if (!apiKey) {
      return deliveryFailure();
    }

    const resend = new Resend(apiKey);
    const { data, error } = await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL?.trim() || DEFAULT_FROM_EMAIL,
      to: [process.env.CONTACT_TO_EMAIL?.trim() || DEFAULT_TO_EMAIL],
      replyTo: email,
      subject: "New Vertalis Insights Signup",
      text: `A visitor requested Vertalis updates.\n\nEmail: ${email}`,
    });

    if (error || typeof data?.id !== "string" || !data.id.trim()) {
      return deliveryFailure();
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    if (error instanceof RequestValidationError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }
    return deliveryFailure();
  }
}
