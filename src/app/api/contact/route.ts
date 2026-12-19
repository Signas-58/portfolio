import { NextResponse } from 'next/server';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const BREVO_TIMEOUT_MS = 8_000;

// Bounded per-instance sliding-window counter (protects warm serverless instances without extra infra).
const ipRequestTimestamps = new Map<string, number[]>();

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getClientIp(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    const first = forwarded.split(',')[0]?.trim();
    if (first) return first;
  }
  return request.headers.get('x-real-ip')?.trim() || 'unknown';
}

function checkRateLimit(ip: string): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  const windowStart = now - RATE_LIMIT_WINDOW_MS;

  if (ipRequestTimestamps.size > 500) {
    for (const [key, timestamps] of ipRequestTimestamps.entries()) {
      if (timestamps.every((ts) => ts <= windowStart)) {
        ipRequestTimestamps.delete(key);
      }
    }
  }

  const recent = (ipRequestTimestamps.get(ip) ?? []).filter((ts) => ts > windowStart);
  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    const oldest = recent[0] ?? now;
    const retryAfterSec = Math.max(1, Math.ceil((oldest + RATE_LIMIT_WINDOW_MS - now) / 1000));
    ipRequestTimestamps.set(ip, recent);
    return { allowed: false, retryAfterSec };
  }

  recent.push(now);
  ipRequestTimestamps.set(ip, recent);
  return { allowed: true, retryAfterSec: 0 };
}

function jsonError(message: string, code: string, status: number, extraHeaders?: Record<string, string>) {
  return NextResponse.json(
    { error: message, code },
    { status, headers: extraHeaders }
  );
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    const parsed = await request.json();
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return jsonError('Invalid JSON payload.', 'INVALID_JSON', 400);
    }
    body = parsed as Record<string, unknown>;
  } catch {
    return jsonError('Malformed JSON request body.', 'MALFORMED_JSON', 400);
  }

  // Silent honeypot check: automated bots filling hidden fields are dropped without calling Brevo.
  const honeypot = typeof body.companyWebsite === 'string' ? body.companyWebsite.trim() : '';
  if (honeypot.length > 0) {
    return NextResponse.json({ success: true });
  }

  const ip = getClientIp(request);
  const { allowed, retryAfterSec } = checkRateLimit(ip);
  if (!allowed) {
    return jsonError(
      'Too many inquiry attempts. Please wait a minute and try again.',
      'RATE_LIMITED',
      429,
      { 'Retry-After': String(retryAfterSec) }
    );
  }

  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const rawCategory = typeof body.category === 'string' ? body.category.trim() : '';
  const category = rawCategory || 'General Professional Inquiry';
  const message = typeof body.message === 'string' ? body.message.trim() : '';

  if (name.length < 2 || name.length > 120) {
    return jsonError('Please enter a valid name (2–120 characters).', 'VALIDATION_ERROR', 400);
  }
  if (!EMAIL_REGEX.test(email) || email.length > 254) {
    return jsonError('Please provide a valid email address.', 'VALIDATION_ERROR', 400);
  }
  if (category.length > 100) {
    return jsonError('Inquiry category exceeds maximum length.', 'VALIDATION_ERROR', 400);
  }
  if (message.length < 5 || message.length > 4000) {
    return jsonError('Please enter a message (5–4000 characters).', 'VALIDATION_ERROR', 400);
  }

  const apiKey = process.env.BREVO_API_KEY;
  if (!apiKey) {
    return jsonError(
      'Email service is not configured yet (missing BREVO_API_KEY).',
      'CONFIG_MISSING',
      500
    );
  }

  const recipientEmail = process.env.BREVO_SENDER_EMAIL || 'tsakane.1578@gmail.com';
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeCategory = escapeHtml(category);
  const safeMessage = escapeHtml(message).replace(/\n/g, '<br />');

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), BREVO_TIMEOUT_MS);

  try {
    const res = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      signal: controller.signal,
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
            <h3 style="margin-bottom: 12px; color: #dc2626;">New Portfolio Inquiry</h3>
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
      console.error('Brevo API error:', res.status);
      const upstreamStatus = res.status >= 400 && res.status < 600 ? res.status : 502;
      return jsonError(
        (errorData as { message?: string })?.message || 'Failed to transmit message via Brevo.',
        'UPSTREAM_ERROR',
        upstreamStatus
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    if (error instanceof Error && error.name === 'AbortError') {
      return jsonError('Email service request timed out. Please try again.', 'UPSTREAM_TIMEOUT', 504);
    }
    console.error('Contact API route error');
    return jsonError('Failed to transmit message.', 'INTERNAL_ERROR', 500);
  } finally {
    clearTimeout(timeoutId);
  }
}
