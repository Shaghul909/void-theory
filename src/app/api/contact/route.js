import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  const { name, email, subject, message } = body;

  if (!name?.trim() || !email?.trim() || !subject?.trim() || !message?.trim()) {
    return Response.json({ error: "All fields are required." }, { status: 400 });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email.trim())) {
    return Response.json({ error: "Invalid email address." }, { status: 400 });
  }

  try {
    await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL || "orders@shopvoidtheory.com",
      to: "support@shopvoidtheory.com",
      replyTo: email.trim(),
      subject: `Contact Form: ${subject}`,
      html: `
        <div style="font-family: 'Helvetica Neue', Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #241816;">

          <div style="background: #3D1010; padding: 32px 40px;">
            <p style="color: #C9A571; font-size: 11px; letter-spacing: 3px; margin: 0 0 6px;">VOID THEORY</p>
            <h1 style="color: #FBF8F3; font-size: 22px; font-weight: 400; margin: 0;">New Contact Form Message</h1>
          </div>

          <div style="background: #FBF8F3; padding: 40px;">

            <table style="width: 100%; border-collapse: collapse; margin-bottom: 28px;">
              <tr>
                <td style="padding: 12px 0; border-bottom: 1px solid #E8D5C4; width: 100px;">
                  <p style="font-size: 10px; letter-spacing: 2px; color: #98766A; margin: 0;">FROM</p>
                </td>
                <td style="padding: 12px 0; border-bottom: 1px solid #E8D5C4;">
                  <p style="font-size: 14px; color: #241816; margin: 0;">${name.trim()}</p>
                </td>
              </tr>
              <tr>
                <td style="padding: 12px 0; border-bottom: 1px solid #E8D5C4;">
                  <p style="font-size: 10px; letter-spacing: 2px; color: #98766A; margin: 0;">EMAIL</p>
                </td>
                <td style="padding: 12px 0; border-bottom: 1px solid #E8D5C4;">
                  <a href="mailto:${email.trim()}" style="font-size: 14px; color: #3D1010; margin: 0;">${email.trim()}</a>
                </td>
              </tr>
              <tr>
                <td style="padding: 12px 0; border-bottom: 1px solid #E8D5C4;">
                  <p style="font-size: 10px; letter-spacing: 2px; color: #98766A; margin: 0;">SUBJECT</p>
                </td>
                <td style="padding: 12px 0; border-bottom: 1px solid #E8D5C4;">
                  <p style="font-size: 14px; color: #241816; margin: 0;">${subject}</p>
                </td>
              </tr>
            </table>

            <p style="font-size: 10px; letter-spacing: 2px; color: #98766A; margin: 0 0 12px;">MESSAGE</p>
            <div style="background: #F7F1E8; border: 1px solid #E8D5C4; padding: 20px; font-size: 14px; line-height: 1.8; color: #241816; white-space: pre-wrap;">${message.trim()}</div>

            <div style="margin-top: 32px; padding-top: 24px; border-top: 1px solid #E8D5C4;">
              <p style="font-size: 11px; color: #98766A; margin: 0;">
                Reply directly to this email to respond to ${name.trim()}.
              </p>
            </div>

          </div>

          <div style="background: #3D1010; padding: 20px 40px; text-align: center;">
            <p style="font-size: 9px; letter-spacing: 3px; color: rgba(251,248,243,0.4); margin: 0;">
              VOID THEORY · BEYOND THE ORDINARY · MADE IN PAKISTAN
            </p>
          </div>

        </div>
      `,
    });

    // Send auto-reply to the customer
    await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL || "orders@shopvoidtheory.com",
      to: email.trim(),
      subject: "We received your message — VOID THEORY",
      html: `
        <div style="font-family: 'Helvetica Neue', Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #241816;">

          <div style="background: #3D1010; padding: 32px 40px;">
            <p style="color: #C9A571; font-size: 11px; letter-spacing: 3px; margin: 0 0 6px;">VOID THEORY</p>
            <h1 style="color: #FBF8F3; font-size: 22px; font-weight: 400; margin: 0;">Thank you, ${name.trim().split(" ")[0]}.</h1>
          </div>

          <div style="background: #FBF8F3; padding: 40px;">
            <p style="font-size: 15px; line-height: 1.8; color: #5C4038; margin: 0 0 20px;">
              We have received your message and will get back to you within 24 hours on working days.
            </p>
            <p style="font-size: 13px; color: #98766A; margin: 0 0 8px;">
              Your subject: <strong style="color: #241816;">${subject}</strong>
            </p>
            <p style="font-size: 13px; color: #98766A; margin: 0 0 32px;">
              If your query is urgent, WhatsApp us at <strong style="color: #241816;">03322604333</strong>.
            </p>
            <div style="border-top: 1px solid #E8D5C4; padding-top: 24px;">
              <p style="font-size: 11px; letter-spacing: 2px; color: #98766A; margin: 0 0 4px;">VOID THEORY</p>
              <p style="font-size: 11px; color: #98766A; margin: 0;">support@shopvoidtheory.com</p>
            </div>
          </div>

          <div style="background: #3D1010; padding: 20px 40px; text-align: center;">
            <p style="font-size: 9px; letter-spacing: 3px; color: rgba(251,248,243,0.4); margin: 0;">
              VOID THEORY · BEYOND THE ORDINARY · MADE IN PAKISTAN
            </p>
          </div>

        </div>
      `,
    });

    return Response.json({ success: true });

  } catch (err) {
    console.error("Contact form email error:", err);
    return Response.json({ error: "Failed to send message. Please try again." }, { status: 500 });
  }
}
