import { NextResponse } from 'next/server';
import { sendEmail } from '@/lib/mail';
import { withRateLimit } from '@/lib/rate-limit';
import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

const htmlEscapeMap: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
};

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => htmlEscapeMap[character]);
}

async function ensureInquiryTable() {
  await prisma.$executeRawUnsafe(`
    CREATE TABLE IF NOT EXISTS "Inquiry" (
      "id" TEXT NOT NULL,
      "type" TEXT NOT NULL DEFAULT 'CONTACT',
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

async function handler(request: Request) {
  if (request.method !== 'POST') {
    return NextResponse.json({ message: 'Method not allowed' }, { status: 405 });
  }

  try {
    const body = await request.json();
    const { name, email, company, subject, message, website } = body;

    if (!name || !email || !message) {
      return NextResponse.json(
        { message: 'Name, email, and message are required fields.' },
        { status: 400 }
      );
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(String(email))) {
      return NextResponse.json(
        { message: 'Please provide a valid email address.' },
        { status: 400 }
      );
    }

    if (typeof website === 'string' && website.trim()) {
      return NextResponse.json(
        { message: 'Unable to accept this inquiry.' },
        { status: 400 }
      );
    }

    if (
      String(name).length > 100 ||
      String(email).length > 254 ||
      String(company || '').length > 150 ||
      String(subject || '').length > 200 ||
      String(message).length > 3000
    ) {
      return NextResponse.json(
        { message: 'Please shorten the inquiry and try again.' },
        { status: 400 }
      );
    }

    const safeName = escapeHtml(String(name));
    const safeEmail = escapeHtml(String(email));
    const safeCompany = escapeHtml(String(company || ''));
    const safeSubject = escapeHtml(String(subject || ''));
    const safeMessage = escapeHtml(String(message));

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
          type: "CONTACT",
          name: String(name),
          email: String(email),
          company: company ? String(company) : null,
          subject: subject ? String(subject) : null,
          message: String(message),
          ipAddress,
        },
      });
      inquiryId = inquiry.id;
    } catch (error) {
      console.error("[Contact Inquiry Storage Error]", error);
      return NextResponse.json(
        { message: "We couldn't save your inquiry. Please try again later." },
        { status: 500 }
      );
    }

    const recipient =
      process.env.CONTACT_RECEIVER_EMAIL ||
      process.env.SMTP_USER ||
      "info@hrmspro.online";

    if (!recipient) {
      return NextResponse.json(
        { message: 'Mail server recipient is not configured.' },
        { status: 500 }
      );
    }

    const emailHtml = `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; border: 1px solid #e2e8f0; border-radius: 8px;">
        <h2 style="color: #0f172a; margin-top: 0;">New Contact Form Message</h2>
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
          <tr>
            <td style="padding: 8px 0; color: #64748b; width: 100px;"><strong>From:</strong></td>
            <td style="padding: 8px 0; color: #0f172a;">${safeName} (${safeEmail})</td>
          </tr>
          ${safeCompany ? `<tr><td style="padding: 8px 0; color: #64748b;"><strong>Company:</strong></td><td style="padding: 8px 0; color: #0f172a;">${safeCompany}</td></tr>` : ''}
          ${safeSubject ? `<tr><td style="padding: 8px 0; color: #64748b;"><strong>Subject:</strong></td><td style="padding: 8px 0; color: #0f172a;">${safeSubject}</td></tr>` : ''}
        </table>
        <div style="padding: 16px; background-color: #f8fafc; border-radius: 6px; border: 1px solid #e2e8f0; color: #334155; line-height: 1.6; white-space: pre-wrap;">${safeMessage}</div>
      </div>
    `;

    try {
      await sendEmail({
        to: recipient,
        subject: `[Contact Form] ${subject || 'New Message from ' + name}`,
        html: emailHtml,
        text: `From: ${name} (${email})\nCompany: ${company || 'N/A'}\nSubject: ${subject || 'N/A'}\n\nMessage:\n${message}`,
        replyTo: email,
      });
      await prisma.inquiry.update({
        where: { id: inquiryId! },
        data: { emailSent: true },
      });
    } catch (error) {
      console.error("[Contact Email Error]", error);
    }

    return NextResponse.json({ success: true, message: 'Message sent successfully!' });
  } catch (error: any) {
    console.error('[Contact Form Error]:', error);
    return NextResponse.json(
      { message: error.message || 'Failed to send message. Please try again later.' },
      { status: 500 }
    );
  }
}

export const POST = withRateLimit(handler, {
  windowMs: 15 * 60 * 1000,
  max: 10,
});

