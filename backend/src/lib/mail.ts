// backend/src/lib/mail.ts
import nodemailer from 'nodemailer';
import { Resend } from 'resend';

export function getMailTransporter() {
  const host = process.env.SMTP_HOST || 'smtp-relay.brevo.com';
  const port = Number(process.env.SMTP_PORT) || 587;
  const isSecure = process.env.SMTP_SECURE === 'true' || port === 465;
  const user = process.env.SMTP_USER || '';
  const pass = process.env.SMTP_PASS || '';

  if (!user || !pass) {
    throw new Error('SMTP credentials (SMTP_USER and SMTP_PASS) are not configured in environment variables');
  }

  return nodemailer.createTransport({
    host,
    port,
    secure: isSecure,
    auth: {
      user,
      pass,
    },
    requireTLS: true,
    tls: {
      rejectUnauthorized: true,
    },
    connectionTimeout: 15000,
    greetingTimeout: 15000,
    socketTimeout: 20000,
  });
}

export async function verifySmtpConnection(): Promise<{ success: boolean; message: string }> {
  try {
    const transporter = getMailTransporter();
    await transporter.verify();
    return { success: true, message: 'SMTP connection successfully established and verified!' };
  } catch (error: any) {
    return { success: false, message: error.message || 'Failed to verify SMTP connection' };
  }
}

export async function sendEmail({
  to,
  subject,
  html,
  text,
  replyTo,
  sender,
}: {
  to: string;
  subject: string;
  html: string;
  text?: string;
  replyTo?: string;
  sender?: string;
}) {
  const brevoApiKey =
    process.env.BREVO_API_KEY ||
    (process.env.SMTP_HOST?.includes('brevo') ? process.env.SMTP_PASS : '') ||
    '';

  if (brevoApiKey) {
    const senderAddress =
      process.env.SMTP_FROM ||
      process.env.SMTP_USER ||
      'shashanksinghal883@gmail.com';
    const senderName = senderAddress.includes('<')
      ? senderAddress.split('<')[0].trim()
      : 'HRMS Pro';
    const senderEmail = senderAddress.includes('<')
      ? senderAddress.match(/<([^>]+)>/)?.[1] || senderAddress
      : senderAddress;

    try {
      const response = await fetch('https://api.brevo.com/v3/smtp/email', {
        method: 'POST',
        headers: {
          'api-key': brevoApiKey,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          sender: { name: senderName, email: senderEmail },
          to: [{ email: to }],
          replyTo: replyTo ? { email: replyTo } : undefined,
          subject,
          htmlContent: html,
          textContent: text,
        }),
      });

      if (!response.ok) {
        const responseBody = await response.text();
        throw new Error(`Brevo API failed: ${response.status} ${responseBody}`);
      }

      return response.json();
    } catch (brevoError) {
      console.error('[Brevo API Error]', brevoError);
    }
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  let resendError: unknown;

  if (resendApiKey) {
    try {
      const resend = new Resend(resendApiKey);
      const from = process.env.SMTP_FROM || 'HRMS Pro <onboarding@resend.dev>';
      const { data, error } = await resend.emails.send({
        from,
        to,
        subject,
        html,
        text,
        reply_to: replyTo,
      });

      if (error) {
        throw new Error(error.message || 'Failed to send email via Resend');
      }
      return data;
    } catch (error) {
      resendError = error;
    }
  }

  try {
    const transporter = getMailTransporter();
    const defaultFrom = process.env.SMTP_FROM || process.env.SMTP_USER || sender;
    const mailOptions = {
      from: defaultFrom,
      to,
      subject,
      text,
      html,
      replyTo,
    };

    try {
      return await transporter.sendMail(mailOptions);
    } catch (smtpError) {
      if (
        process.env.SMTP_HOST?.includes('brevo') &&
        Number(process.env.SMTP_PORT || 587) !== 465
      ) {
        const alternateTransporter = nodemailer.createTransport({
          host: process.env.SMTP_HOST,
          port: 465,
          secure: true,
          auth: {
            user: process.env.SMTP_USER || '',
            pass: process.env.SMTP_PASS || '',
          },
          requireTLS: true,
          tls: { rejectUnauthorized: true },
          connectionTimeout: 15000,
          greetingTimeout: 15000,
          socketTimeout: 20000,
        });
        return await alternateTransporter.sendMail(mailOptions);
      }
      throw smtpError;
    }
  } catch (smtpError) {
    if (resendError instanceof Error) {
      throw new Error(`${resendError.message}; SMTP fallback failed`);
    }
    throw smtpError;
  }
}

