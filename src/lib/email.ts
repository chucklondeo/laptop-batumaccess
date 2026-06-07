import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || "smtp.gmail.com",
  port: parseInt(process.env.SMTP_PORT || "587"),
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

interface InquiryEmailData {
  company: string;
  contactName: string;
  phone: string;
  email: string;
  message?: string;
  items: {
    productName: string;
    model?: string | null;
    quantity: number;
    note?: string | null;
  }[];
}

export async function sendInquiryEmail(data: InquiryEmailData) {
  const itemsHtml = data.items
    .map(
      (item, i) => `
      <tr style="background:${i % 2 === 0 ? "#f9fafb" : "#fff"}">
        <td style="padding:10px 16px;border-bottom:1px solid #e5e7eb">${item.productName}</td>
        <td style="padding:10px 16px;border-bottom:1px solid #e5e7eb">${item.model || "-"}</td>
        <td style="padding:10px 16px;border-bottom:1px solid #e5e7eb;text-align:center">${item.quantity}</td>
        <td style="padding:10px 16px;border-bottom:1px solid #e5e7eb">${item.note || "-"}</td>
      </tr>`
    )
    .join("");

  const html = `
    <!DOCTYPE html>
    <html>
    <head><meta charset="utf-8"></head>
    <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 700px; margin: 0 auto; color: #1f2937;">
      <div style="background: linear-gradient(135deg, #1d4ed8, #0066ff); padding: 32px; border-radius: 12px 12px 0 0;">
        <h1 style="color: #fff; margin: 0; font-size: 24px;">New Inquiry Received</h1>
        <p style="color: rgba(255,255,255,0.8); margin: 8px 0 0;">Batum Technology — Smart Access Smart Parking</p>
      </div>
      <div style="background: #fff; padding: 32px; border: 1px solid #e5e7eb; border-top: none;">
        <h2 style="font-size: 18px; color: #111827; margin-top: 0">Contact Information</h2>
        <table style="width:100%; border-collapse: collapse; margin-bottom: 24px;">
          <tr><td style="padding: 8px 0; color: #6b7280; width: 140px">Company:</td><td style="padding: 8px 0; font-weight: 600">${data.company}</td></tr>
          <tr><td style="padding: 8px 0; color: #6b7280">Contact Person:</td><td style="padding: 8px 0; font-weight: 600">${data.contactName}</td></tr>
          <tr><td style="padding: 8px 0; color: #6b7280">Phone:</td><td style="padding: 8px 0">${data.phone}</td></tr>
          <tr><td style="padding: 8px 0; color: #6b7280">Email:</td><td style="padding: 8px 0"><a href="mailto:${data.email}" style="color: #2563eb">${data.email}</a></td></tr>
        </table>
        <h2 style="font-size: 18px; color: #111827">Product Inquiry (${data.items.length} items)</h2>
        <table style="width:100%; border-collapse: collapse; border-radius: 8px; overflow: hidden; border: 1px solid #e5e7eb;">
          <thead>
            <tr style="background: #1d4ed8; color: #fff;">
              <th style="padding: 12px 16px; text-align: left">Product Name</th>
              <th style="padding: 12px 16px; text-align: left">Model</th>
              <th style="padding: 12px 16px; text-align: center">Quantity</th>
              <th style="padding: 12px 16px; text-align: left">Note</th>
            </tr>
          </thead>
          <tbody>${itemsHtml}</tbody>
        </table>
        ${data.message ? `<div style="margin-top: 24px; padding: 16px; background: #f3f4f6; border-radius: 8px;"><strong>Message:</strong><p style="margin: 8px 0 0; color: #374151">${data.message}</p></div>` : ""}
      </div>
      <div style="background: #f9fafb; padding: 16px 32px; border: 1px solid #e5e7eb; border-top: none; border-radius: 0 0 12px 12px; text-align: center; color: #9ca3af; font-size: 13px;">
        © ${new Date().getFullYear()} Batum Technology. All rights reserved.
      </div>
    </body>
    </html>
  `;

  await transporter.sendMail({
    from: `"Batum Technology Website" <${process.env.SMTP_USER}>`,
    to: process.env.ADMIN_EMAIL_TO || process.env.SMTP_USER,
    replyTo: data.email,
    subject: `[New Inquiry] ${data.company} - ${data.items.length} product(s)`,
    html,
  });
}
