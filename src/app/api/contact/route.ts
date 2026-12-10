import { NextResponse } from 'next/server';

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export async function POST(request: Request) {
  try {
    const apiKey = process.env.BREVO_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: 'Email service is not configured yet (missing BREVO_API_KEY).' },
        { status: 500 }
      );
    }

    const body = await request.json();
    const name = typeof body?.name === 'string' ? body.name.trim() : '';
    const email = typeof body?.email === 'string' ? body.email.trim() : '';
    const category =
      typeof body?.category === 'string' && body.category.trim()
        ? body.category.trim()
        : 'General Professional Inquiry';
    const message = typeof body?.message === 'string' ? body.message.trim() : '';

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Please fill in all required fields.' },
        { status: 400 }
      );
    }

    const recipientEmail =
      process.env.BREVO_SENDER_EMAIL || 'tsakane.1578@gmail.com';

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeCategory = escapeHtml(category);
    const safeMessage = escapeHtml(message).replace(/\n/g, '<br />');

    const res = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: {
        'api-key': apiKey,
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        sender: { name: 'TsakaneOS Portfolio', email: recipientEmail },
        to: [{ email: recipientEmail, name: 'Tsakane Sithole' }],
        replyTo: { email, name },
        subject: `[Portfolio Inquiry] ${category} — from ${name}`,
        htmlContent: `
          <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #0f172a;">
            <h3 style="margin-bottom: 12px; color: #1d4ed8;">New Portfolio Inquiry</h3>
            <p><strong>Name / Organization:</strong> ${safeName}</p>
            <p><strong>Email:</strong> <a href="mailto:${safeEmail}">${safeEmail}</a></p>
            <p><strong>Category:</strong> ${safeCategory}</p>
            <hr style="border: 0; border-top: 1px solid #cbd5e1; margin: 16px 0;" />
            <p><strong>Message:</strong></p>
            <p>${safeMessage}</p>
          </div>
        `,
      }),
    });

    if (!res.ok) {
      const errorData = await res.json().catch(() => ({}));
      console.error('Brevo API error:', res.status, errorData);
      return NextResponse.json(
        {
          error:
            (errorData as { message?: string })?.message ||
            'Failed to transmit message via Brevo.',
        },
        { status: res.status }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Contact API route error:', error);
    return NextResponse.json(
      { error: 'Failed to transmit message.' },
      { status: 500 }
    );
  }
}
