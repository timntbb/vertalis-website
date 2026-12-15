import { NextResponse } from "next/server";
import { Resend } from "resend";
import { readEmailField, readJsonObject, readStringField, RequestValidationError } from "@/lib/request-validation";

const DEFAULT_FROM_EMAIL = "Vertalis <onboarding@resend.dev>";
const DEFAULT_TO_EMAIL = "tim@vertalislegal.com";

function getEmailConfig() {
  const apiKey = process.env.RESEND_API_KEY?.trim();

  if (!apiKey) {
    return null;
  }

  return {
    resend: new Resend(apiKey),
    from:
      process.env.RESEND_FROM_EMAIL?.trim() ||
      DEFAULT_FROM_EMAIL,
    to: process.env.CONTACT_TO_EMAIL?.trim() || DEFAULT_TO_EMAIL,
  };
}

function deliveryFailure() {
  // Keep provider diagnostics and inquiry contents out of logs and responses.
  console.error("Contact email delivery was not confirmed.");
  return NextResponse.json(
    { error: "Unable to confirm delivery. Please try again later." },
    { status: 503 },
  );
}

export async function POST(req: Request) {
  try {
    const body = await readJsonObject(req);
    const website = readStringField(body, "website", { maxLength: 500 });

    // Honeypot check (bots will fill this)
    if (website) {
      return NextResponse.json({ success: true });
    }

    const name = readStringField(body, "name", { maxLength: 120, required: true, singleLine: true });
    const email = readEmailField(body);
    const company = readStringField(body, "company", { maxLength: 160, singleLine: true });
    const message = readStringField(body, "message", { maxLength: 5000, required: true });

    const emailConfig = getEmailConfig();

    if (!emailConfig) {
      return deliveryFailure();
    }

    const { data, error } = await emailConfig.resend.emails.send({
      from: emailConfig.from,
      to: [emailConfig.to],
      replyTo: email,
      subject: `New Vertalis inquiry from ${name}`,
      text: `New Vertalis inquiry

Name: ${name}
Email: ${email}
Company: ${company || "Not provided"}

Message:
${message}`,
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
