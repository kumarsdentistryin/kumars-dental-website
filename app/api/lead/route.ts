import { NextResponse } from "next/server";

const CLINIC_EMAIL = "kumarsdentistry.in@gmail.com";

type LeadPayload = {
  formType?: "quick_callback" | "appointment_booking";
  name?: string;
  phone?: string;
  treatment?: string;
  preferredDate?: string;
  preferredTime?: string;
  choice?: string;
  pageUrl?: string;
  company?: string; // honeypot
};

function clean(value: unknown, maxLen = 200): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLen);
}

export async function POST(req: Request) {
  let body: LeadPayload;
  try {
    body = (await req.json()) as LeadPayload;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request body" }, { status: 400 });
  }

  // Honeypot check: pretend success without sending email
  if (clean(body.company, 100) !== "") {
    return NextResponse.json({ ok: true, blocked: true });
  }

  const name = clean(body.name, 120);
  const rawPhone = clean(body.phone, 30);
  const digits = rawPhone.replace(/\D/g, "");
  const formType = body.formType === "appointment_booking" ? "appointment_booking" : "quick_callback";
  const treatment = clean(body.treatment, 120) || clean(body.choice, 60) || "General Consultation";
  const preferredDate = clean(body.preferredDate, 40);
  const preferredTime = clean(body.preferredTime, 40);
  const pageUrl = clean(body.pageUrl, 300);

  if (!name || name.length < 2) {
    return NextResponse.json({ ok: false, error: "Please enter your name." }, { status: 400 });
  }

  if (digits.length < 10) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid 10-digit mobile number." },
      { status: 400 }
    );
  }

  const subjectPrefix =
    formType === "appointment_booking" ? "New Appointment Request" : "Quick 10-Min Callback Request";
  const subject = `${subjectPrefix} — ${name} (${digits.slice(-10)})`;

  const lines = [
    `Form Type: ${subjectPrefix}`,
    `Name: ${name}`,
    `Phone: ${rawPhone}`,
    `Treatment / Patient: ${treatment}`,
    ...(preferredDate ? [`Preferred Date: ${preferredDate}`] : []),
    ...(preferredTime ? [`Preferred Time: ${preferredTime}`] : []),
    ...(pageUrl ? [`Page URL: ${pageUrl}`] : []),
    `Submitted At (IST): ${new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })}`,
  ];
  const textBody = lines.join("\n");

  // 1. Optional custom webhook (e.g. Zapier / Make / Google Sheet Apps Script)
  const webhookUrl = process.env.LEAD_WEBHOOK_URL;
  if (webhookUrl) {
    try {
      const whRes = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          formType,
          name,
          phone: rawPhone,
          treatment,
          preferredDate,
          preferredTime,
          pageUrl,
          submittedAt: new Date().toISOString(),
        }),
      });
      if (whRes.ok) {
        return NextResponse.json({ ok: true, provider: "webhook" });
      }
    } catch {
      // Fall through to email providers
    }
  }

  // 2. Resend HTTP API (recommended when RESEND_API_KEY is configured in Vercel)
  const resendApiKey = process.env.RESEND_API_KEY;
  if (resendApiKey) {
    try {
      const fromEmail =
        process.env.LEAD_FROM_EMAIL || "Kumar's Dental Website <onboarding@resend.dev>";
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [CLINIC_EMAIL],
          subject,
          text: textBody,
        }),
      });

      if (res.ok) {
        return NextResponse.json({ ok: true, provider: "resend" });
      }
      const errText = await res.text().catch(() => "");
      console.error("Resend email delivery failed:", res.status, errText);
    } catch (err) {
      console.error("Resend email delivery error:", err);
    }
  }

  // 3. Zero-config fallback: FormSubmit.co AJAX delivery to kumarsdentistry.in@gmail.com
  // Note: Owner receives a one-time activation email on the very first submission.
  try {
    const fsRes = await fetch(`https://formsubmit.co/ajax/${CLINIC_EMAIL}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        _subject: subject,
        _template: "table",
        _captcha: "false",
        Form: subjectPrefix,
        Name: name,
        Phone: rawPhone,
        Treatment: treatment,
        ...(preferredDate ? { "Preferred Date": preferredDate } : {}),
        ...(preferredTime ? { "Preferred Time": preferredTime } : {}),
        ...(pageUrl ? { "Page URL": pageUrl } : {}),
      }),
    });

    if (fsRes.ok) {
      return NextResponse.json({ ok: true, provider: "formsubmit" });
    }
    const errText = await fsRes.text().catch(() => "");
    console.error("FormSubmit delivery failed:", fsRes.status, errText);
  } catch (err) {
    console.error("FormSubmit delivery error:", err);
  }

  return NextResponse.json(
    {
      ok: false,
      error: "Could not send your request right now. Please call us directly on +91 81972 80019.",
    },
    { status: 502 }
  );
}
