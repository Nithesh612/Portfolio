import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 5;
const rateLimitStore = new Map();

function checkRateLimit(ip) {
  const now = Date.now();
  const entry = rateLimitStore.get(ip);
  if (!entry || now - entry.windowStart > RATE_LIMIT_WINDOW_MS) {
    rateLimitStore.set(ip, { windowStart: now, count: 1 });
    return true;
  }
  if (entry.count >= RATE_LIMIT_MAX) {
    return false;
  }
  entry.count += 1;
  return true;
}

export async function POST(request) {
  try {
    const forwardedFor = request.headers.get("x-forwarded-for") || "";
    const clientIp = forwardedFor.split(",")[0].trim() || "unknown";
    if (!checkRateLimit(clientIp)) {
      return NextResponse.json(
        { error: "Too many messages sent. Please wait a minute and try again." },
        { status: 429 }
      );
    }

    const body = await request.json();
    const name = typeof body?.name === "string" ? body.name.trim() : "";
    const email = typeof body?.email === "string" ? body.email.trim() : "";
    const subject = typeof body?.subject === "string" ? body.subject.trim() : "";
    const message = typeof body?.message === "string" ? body.message.trim() : "";

    if (!name || !subject || !email || !message) {
      return NextResponse.json(
        { error: "Name, subject, email, and message are required." },
        { status: 400 }
      );
    }
    if (name.length > 120 || email.length > 200 || subject.length > 150 || message.length > 3000) {
      return NextResponse.json(
        { error: "Input exceeds maximum allowed length." },
        { status: 400 }
      );
    }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const user = process.env.EMAIL_USER;
    const pass = process.env.EMAIL_PASS;

    if (!user || !pass) {
      return NextResponse.json(
        { error: "Email service is not configured on the server." },
        { status: 500 }
      );
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user,
        pass,
      },
    });

    const safeHeaderName = name.replace(/[\r\n"<>]/g, " ").trim();
    const safeHeaderSubject = subject.replace(/[\r\n]+/g, " ").trim();
    const mailSubject = safeHeaderSubject || `Message from ${safeHeaderName}`;

    await transporter.sendMail({
      from: `"${safeHeaderName}" <${user}>`,
      to: "nitheshkumar1206@gmail.com",
      replyTo: email,
      subject: mailSubject,
      text: message,
    });

    return NextResponse.json({ success: true, message: "Message sent successfully!" });
  } catch (err) {
    console.error("Contact API error:", err?.message || err);
    return NextResponse.json(
      { error: "Failed to send email. Please try again or use Gmail Web below." },
      { status: 500 }
    );
  }
}
