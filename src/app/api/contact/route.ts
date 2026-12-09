type ContactPayload = {
  name?: unknown;
  email?: unknown;
  message?: unknown;
  website?: unknown;
};

type RateLimitRecord = {
  count: number;
  resetAt: number;
};

const rateLimitStore = new Map<string, RateLimitRecord>();
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 3;
const CONTACT_RECIPIENT = "simonchikaobi.work@gmail.com";
const MAX_BODY_LENGTH = 12_000;

function escapeHtml(value: string): string {
  const replacements: Record<string, string> = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  };

  return value.replace(/[&<>"']/g, (character) => replacements[character] || character);
}

function isRateLimited(key: string): boolean {
  const now = Date.now();

  for (const [storedKey, record] of rateLimitStore) {
    if (record.resetAt <= now) {
      rateLimitStore.delete(storedKey);
    }
  }

  const existing = rateLimitStore.get(key);

  if (!existing || existing.resetAt <= now) {
    rateLimitStore.set(key, {
      count: 1,
      resetAt: now + RATE_LIMIT_WINDOW_MS,
    });
    return false;
  }

  if (existing.count >= RATE_LIMIT_MAX_REQUESTS) {
    return true;
  }

  existing.count += 1;
  return false;
}

export async function POST(request: Request) {
  let rawBody: string;

  try {
    rawBody = await request.text();
  } catch {
    return Response.json(
      { success: false, error: "The form submission could not be read. Please try again." },
      { status: 400 },
    );
  }

  if (rawBody.length > MAX_BODY_LENGTH) {
    return Response.json(
      { success: false, error: "Your message is too large. Please shorten it and try again." },
      { status: 413 },
    );
  }

  let payload: ContactPayload;

  try {
    payload = JSON.parse(rawBody) as ContactPayload;
  } catch {
    return Response.json(
      { success: false, error: "The form submission was not valid. Please try again." },
      { status: 400 },
    );
  }

  // A filled hidden field is treated as a bot submission.
  if (typeof payload.website === "string" && payload.website.trim().length > 0) {
    return Response.json({ success: true });
  }

  const name = typeof payload.name === "string"
    ? payload.name.replace(/[\r\n]+/g, " ").trim()
    : "";
  const email = typeof payload.email === "string"
    ? payload.email.trim().toLowerCase()
    : "";
  const message = typeof payload.message === "string"
    ? payload.message.trim()
    : "";

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (name.length < 2 || name.length > 100) {
    return Response.json(
      { success: false, error: "Please enter a name between 2 and 100 characters." },
      { status: 400 },
    );
  }

  if (email.length > 254 || !emailPattern.test(email)) {
    return Response.json(
      { success: false, error: "Please enter a valid email address." },
      { status: 400 },
    );
  }

  if (message.length < 10 || message.length > 5000) {
    return Response.json(
      { success: false, error: "Please write a message between 10 and 5,000 characters." },
      { status: 400 },
    );
  }

  const forwardedFor = request.headers.get("x-forwarded-for");
  const clientIp = forwardedFor?.split(",")[0]?.trim()
    || request.headers.get("x-real-ip")
    || "unknown";

  if (isRateLimited(clientIp)) {
    return Response.json(
      { success: false, error: "Too many messages have been sent. Please try again later." },
      { status: 429 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const sender = process.env.CONTACT_FROM_EMAIL;

  if (!apiKey || !sender) {
    return Response.json(
      {
        success: false,
        error: "The contact form is not configured yet. Please email me directly instead.",
      },
      { status: 503 },
    );
  }

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeMessage = escapeHtml(message);

  const plainText = [
    "New portfolio enquiry",
    "",
    "Name: " + name,
    "Email: " + email,
    "",
    "Message:",
    message,
  ].join("\n");

  const html = [
    '<div style="font-family:Arial,sans-serif;color:#172432;line-height:1.6">',
    '<h2 style="margin-bottom:20px">New portfolio enquiry</h2>',
    '<p><strong>Name:</strong> ' + safeName + "</p>",
    '<p><strong>Email:</strong> ' + safeEmail + "</p>",
    '<p style="margin-bottom:6px"><strong>Message:</strong></p>',
    '<div style="white-space:pre-wrap;border-left:3px solid #78A9D8;padding:10px 14px;background:#F4F7FA">',
    safeMessage,
    "</div>",
    "</div>",
  ].join("");

  try {
    const providerResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + apiKey,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: sender,
        to: [CONTACT_RECIPIENT],
        reply_to: email,
        subject: "New portfolio enquiry from " + name,
        text: plainText,
        html,
      }),
      cache: "no-store",
    });

    if (!providerResponse.ok) {
      return Response.json(
        {
          success: false,
          error: "Your message could not be sent right now. Please try again or email me directly.",
        },
        { status: 502 },
      );
    }

    return Response.json({ success: true });
  } catch {
    return Response.json(
      {
        success: false,
        error: "A connection issue stopped your message from sending. Please try again or email me directly.",
      },
      { status: 502 },
    );
  }
}
