/* global process, Buffer */
import { createHash } from 'node:crypto';

const DEFAULT_TO_EMAIL = 'raffi.barzally@gmail.com';
const DEFAULT_FROM_EMAIL = 'Portfolio Contact <onboarding@resend.dev>';
const MAX_BODY_BYTES = 10 * 1024; // 10 KB
const MIN_FILL_MS = 2000; // reject instant bot submissions (< 2s)
const MAX_FORM_AGE_MS = 1000 * 60 * 60 * 24; // 24 hours

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const RATE_LIMIT_MAX_REQUESTS = 5;
const RATE_LIMIT_MAX_BUCKETS = 1000;
const rateBuckets = new Map();

const EMAIL_RE = /^[^\s@<>",;:()[\]\\]+@[^\s@<>",;:()[\]\\]+\.[^\s@<>",;:()[\]\\]{2,}$/;

function stripControlChars(value, allowNewlines = false) {
  let out = '';
  for (let i = 0; i < value.length; i += 1) {
    const code = value.charCodeAt(i);
    if (allowNewlines && (code === 10 || code === 13 || code === 9)) {
      out += value[i];
      continue;
    }
    if (code >= 32 && code !== 127) {
      out += value[i];
    }
  }
  return out;
}

function jsonResponse(payload, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
      ...extraHeaders,
    },
  });
}

function escapeHtml(value) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function stripHeaderBreaks(value) {
  return stripControlChars(value.replace(/[\r\n]+/g, ' '), false).trim();
}

function getClientIp(request) {
  const realIp = request.headers.get('x-real-ip');
  if (realIp) return realIp.trim();
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) return forwarded.split(',')[0].trim();
  return 'unknown';
}

function hashIp(ip) {
  return createHash('sha256').update(ip).digest('hex').slice(0, 24);
}

function isOriginAllowed(request) {
  const originHeader = request.headers.get('origin');
  const refererHeader = request.headers.get('referer');
  const candidate = originHeader || refererHeader;
  if (!candidate) return false;

  let parsedCandidate;
  try {
    parsedCandidate = new URL(candidate);
  } catch {
    return false;
  }

  const requestHost = (
    request.headers.get('x-forwarded-host') ||
    request.headers.get('host') ||
    ''
  )
    .split(',')[0]
    .trim()
    .toLowerCase();

  if (requestHost && parsedCandidate.host.toLowerCase() === requestHost) {
    return true;
  }

  const configuredOrigins = (process.env.ALLOWED_ORIGINS || '')
    .split(',')
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean);

  const allowList = new Set([
    'https://rapi-dev.vercel.app',
    'http://localhost:5173',
    'http://127.0.0.1:5173',
    'http://localhost:4173',
    'http://127.0.0.1:4173',
    ...configuredOrigins,
  ]);

  return allowList.has(parsedCandidate.origin.toLowerCase());
}

async function checkUpstashRateLimit(ipHash) {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return null;

  const key = `contact:rl:${ipHash}`;
  const windowSeconds = Math.ceil(RATE_LIMIT_WINDOW_MS / 1000);

  const res = await fetch(`${url.replace(/\/$/, '')}/pipeline`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify([
      ['INCR', key],
      ['EXPIRE', key, String(windowSeconds), 'NX'],
      ['TTL', key],
    ]),
  });

  if (!res.ok) return null;
  const data = await res.json();
  const count = Number(data?.[0]?.result ?? 0);
  const ttl = Number(data?.[2]?.result ?? windowSeconds);

  return {
    allowed: count <= RATE_LIMIT_MAX_REQUESTS,
    retryAfter: Math.max(1, ttl > 0 ? ttl : windowSeconds),
  };
}

function checkMemoryRateLimit(ipHash) {
  const now = Date.now();
  const cutoff = now - RATE_LIMIT_WINDOW_MS;

  if (rateBuckets.size >= RATE_LIMIT_MAX_BUCKETS) {
    for (const [k, stamps] of rateBuckets) {
      const fresh = stamps.filter((ts) => ts > cutoff);
      if (fresh.length === 0) rateBuckets.delete(k);
      else rateBuckets.set(k, fresh);
    }
    if (rateBuckets.size >= RATE_LIMIT_MAX_BUCKETS) {
      const oldestKey = rateBuckets.keys().next().value;
      if (oldestKey) rateBuckets.delete(oldestKey);
    }
  }

  const prev = rateBuckets.get(ipHash) || [];
  const active = prev.filter((ts) => ts > cutoff);

  if (active.length >= RATE_LIMIT_MAX_REQUESTS) {
    const oldest = active[0];
    const retryAfter = Math.max(1, Math.ceil((oldest + RATE_LIMIT_WINDOW_MS - now) / 1000));
    rateBuckets.set(ipHash, active);
    return { allowed: false, retryAfter };
  }

  active.push(now);
  rateBuckets.set(ipHash, active);
  return { allowed: true, retryAfter: 0 };
}

async function checkRateLimit(ipHash) {
  try {
    const distributed = await checkUpstashRateLimit(ipHash);
    if (distributed) return distributed;
  } catch {
    // Fall back to in-memory limiter if Redis is unavailable
  }
  return checkMemoryRateLimit(ipHash);
}

async function verifyTurnstile(token, remoteIp) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return { ok: true };

  if (typeof token !== 'string' || token.length < 10 || token.length > 4096) {
    return { ok: false, message: 'Please complete the security verification.' };
  }

  const form = new URLSearchParams();
  form.set('secret', secret);
  form.set('response', token);
  if (remoteIp && remoteIp !== 'unknown') form.set('remoteip', remoteIp);

  const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: form.toString(),
  });

  if (!res.ok) {
    return { ok: false, message: 'Security verification failed. Please try again.' };
  }

  const data = await res.json();
  if (!data?.success) {
    return { ok: false, message: 'Security verification failed. Please try again.' };
  }

  return { ok: true };
}

async function readBoundedJson(request) {
  const contentLength = Number(request.headers.get('content-length') || '0');
  if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
    return { error: 'Payload too large.', status: 413 };
  }

  const raw = await request.text();
  if (Buffer.byteLength(raw, 'utf8') > MAX_BODY_BYTES) {
    return { error: 'Payload too large.', status: 413 };
  }

  try {
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return { error: 'Invalid request body.', status: 400 };
    }
    return { data: parsed };
  } catch {
    return { error: 'Invalid JSON payload.', status: 400 };
  }
}

export async function POST(request) {
  if (!isOriginAllowed(request)) {
    return jsonResponse({ error: 'Request origin is not allowed.' }, 403);
  }

  const contentType = (request.headers.get('content-type') || '').toLowerCase();
  if (!contentType.includes('application/json')) {
    return jsonResponse({ error: 'Content-Type must be application/json.' }, 415);
  }

  const clientIp = getClientIp(request);
  const ipHash = hashIp(clientIp);
  const rate = await checkRateLimit(ipHash);
  if (!rate.allowed) {
    return jsonResponse(
      { error: 'Too many messages sent. Please wait a few minutes and try again.' },
      429,
      { 'Retry-After': String(rate.retryAfter) }
    );
  }

  const bodyResult = await readBoundedJson(request);
  if (bodyResult.error) {
    return jsonResponse({ error: bodyResult.error }, bodyResult.status);
  }
  const body = bodyResult.data;

  // Honeypot: silently accept so automated bots do not adapt
  if (typeof body.website === 'string' && body.website.trim().length > 0) {
    return jsonResponse({ ok: true }, 200);
  }

  // Timing guard: reject instant bot submits or invalid timestamps
  const startedAt = Number(body.startedAt);
  const now = Date.now();
  if (!Number.isFinite(startedAt) || startedAt > now + 60_000 || now - startedAt > MAX_FORM_AGE_MS) {
    return jsonResponse({ error: 'Form session expired. Please refresh and try again.' }, 400);
  }
  if (now - startedAt < MIN_FILL_MS) {
    return jsonResponse({ error: 'Please wait a moment before sending your message.' }, 400);
  }

  const name = typeof body.name === 'string' ? stripHeaderBreaks(body.name) : '';
  const email = typeof body.email === 'string' ? stripHeaderBreaks(body.email) : '';
  const message =
    typeof body.message === 'string'
      ? stripControlChars(body.message.replace(/\r\n/g, '\n'), true).trim()
      : '';

  if (name.length < 2 || name.length > 100) {
    return jsonResponse({ error: 'Name must be between 2 and 100 characters.' }, 400);
  }
  if (!email || email.length > 254 || !EMAIL_RE.test(email)) {
    return jsonResponse({ error: 'Please enter a valid email address.' }, 400);
  }
  if (message.length < 10 || message.length > 3000) {
    return jsonResponse({ error: 'Message must be between 10 and 3000 characters.' }, 400);
  }

  const turnstile = await verifyTurnstile(body.turnstileToken, clientIp);
  if (!turnstile.ok) {
    return jsonResponse({ error: turnstile.message }, 400);
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  if (!resendApiKey) {
    return jsonResponse(
      { error: 'Email service is not configured yet. Please email raffi.barzally@gmail.com directly.' },
      503
    );
  }

  const toEmail = process.env.CONTACT_TO_EMAIL || DEFAULT_TO_EMAIL;
  const fromEmail = process.env.CONTACT_FROM_EMAIL || DEFAULT_FROM_EMAIL;
  const sentAt = new Date().toISOString();

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeMessageHtml = escapeHtml(message).replace(/\n/g, '<br />');

  const textBody = [
    'New message from your portfolio contact form',
    '',
    `Name: ${name}`,
    `Email: ${email}`,
    `Time (UTC): ${sentAt}`,
    '',
    'Message:',
    message,
  ].join('\n');

  const htmlBody = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: #111111; line-height: 1.6; max-width: 600px;">
      <h2 style="margin: 0 0 16px; font-size: 18px;">New Portfolio Contact Message</h2>
      <p style="margin: 0 0 6px;"><strong>Name:</strong> ${safeName}</p>
      <p style="margin: 0 0 6px;"><strong>Email:</strong> ${safeEmail}</p>
      <p style="margin: 0 0 16px;"><strong>Time (UTC):</strong> ${sentAt}</p>
      <div style="padding: 16px; border: 1px solid #e5e5e5; border-radius: 8px; background: #fafafa;">
        ${safeMessageHtml}
      </div>
    </div>
  `.trim();

  try {
    const emailRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: `[Portfolio] Message from ${name}`,
        text: textBody,
        html: htmlBody,
      }),
    });

    if (!emailRes.ok) {
      console.error('Resend API rejected contact request', { status: emailRes.status });
      return jsonResponse({ error: 'Unable to send message right now. Please try again later.' }, 502);
    }

    return jsonResponse({ ok: true }, 200);
  } catch (err) {
    console.error('Resend API request failed', { name: err?.name || 'Error' });
    return jsonResponse({ error: 'Unable to send message right now. Please try again later.' }, 502);
  }
}
