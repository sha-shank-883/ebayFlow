import { NextResponse } from "next/server";
import { z } from "zod";
import { sendEmail } from "@/lib/mail";
import { withRateLimit } from "@/lib/rate-limit";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

const inquirySchema = z.object({
  name: z.string().trim().min(1).max(100),
  email: z.string().trim().email().max(254),
  company: z.string().trim().max(150).optional().default(""),
  message: z.string().trim().min(1).max(3000),
  website: z.string().max(0).optional().default(""),
});

const htmlEscapeMap: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

async function ensureInquiryTable() {
  await prisma.$executeRawUnsafe(`
    CREATE TABLE IF NOT EXISTS "Inquiry" (
      "id" TEXT NOT NULL,
      "type" TEXT NOT NULL DEFAULT 'DOMAIN',
      "name" TEXT NOT NULL,
      "email" TEXT NOT NULL,
      "company" TEXT,
      "subject" TEXT,
      "message" TEXT NOT NULL,
      "ipAddress" TEXT,
      "emailSent" BOOLEAN NOT NULL DEFAULT false,
      "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
      CONSTRAINT "Inquiry_pkey" PRIMARY KEY ("id")
    )
  `);
  await prisma.$executeRawUnsafe(
    'CREATE INDEX IF NOT EXISTS "Inquiry_type_createdAt_idx" ON "Inquiry"("type", "createdAt" DESC)'
  );
  await prisma.$executeRawUnsafe(
    'CREATE INDEX IF NOT EXISTS "Inquiry_email_idx" ON "Inquiry"("email")'
  );
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => htmlEscapeMap[character]);
}

async function handler(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { message: "Please submit a valid inquiry." },
      { status: 400 }
    );
  }

  const parsed = inquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { message: "Please provide a valid name, email, and message." },
      { status: 400 }
    );
  }

  const { name, email, company, message } = parsed.data;
  const recipient =
    process.env.CONTACT_RECEIVER_EMAIL ||
    process.env.SMTP_USER ||
    "info@hrmspro.online";

  if (!recipient) {
    return NextResponse.json(
      { message: "Mail server recipient is not configured." },
      { status: 500 }
    );
  }

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeCompany = escapeHtml(company);
  const safeMessage = escapeHtml(message);

  let inquiryId: string | null = null;
  try {
    await ensureInquiryTable();
    const forwardedFor = request.headers.get("x-forwarded-for");
    const ipAddress =
      forwardedFor?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip")?.trim() ||
      null;
    const inquiry = await prisma.inquiry.create({
      data: {
        type: "DOMAIN",
        name,
        email,
        company: company || null,
        subject: "Domain purchase inquiry for ebayflow.com",
        message,
        ipAddress,
      },
    });
    inquiryId = inquiry.id;
  } catch (error) {
    console.error("[Domain Inquiry Storage Error]", error);
    return NextResponse.json(
      { message: "We couldn't save your inquiry. Please try again later." },
      { status: 500 }
    );
  }

  try {
    await sendEmail({
      to: recipient,
      sender: process.env.SMTP_FROM,
      subject: "Domain purchase inquiry for ebayflow.com",
      replyTo: email,
      text: [
        "Domain purchase inquiry for ebayflow.com",
        `Name: ${name}`,
        `Email: ${email}`,
        `Company: ${company || "Not provided"}`,
        "",
        "Message:",
        message,
      ].join("\n"),
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px;">
          <h2>Domain purchase inquiry: ebayflow.com</h2>
          <p><strong>Name:</strong> ${safeName}</p>
          <p><strong>Email:</strong> ${safeEmail}</p>
          <p><strong>Company:</strong> ${safeCompany || "Not provided"}</p>
          <p><strong>Message:</strong></p>
          <div style="white-space: pre-wrap;">${safeMessage}</div>
        </div>
      `,
    });
    await prisma.inquiry.update({
      where: { id: inquiryId! },
      data: { emailSent: true },
    });
  } catch (error) {
    console.error("[Domain Inquiry Error]", error);
  }

  return NextResponse.json({
    success: true,
    message: "Your inquiry has been sent.",
  });
}

export const POST = withRateLimit(handler, {
  windowMs: 15 * 60 * 1000,
  max: 10,
});
