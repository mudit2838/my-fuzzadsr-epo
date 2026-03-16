import { NextResponse } from "next/server";
import clientPromise from "../../lib/mongodb";
import { encrypt } from "../../lib/encrypt";

// Rate limiter for newsletter endpoint
const rateMap = new Map<string, { count: number; resetAt: number }>();
const MAX_REQUESTS = 3;
const WINDOW_MS = 60 * 1000;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateMap.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }
  if (entry.count >= MAX_REQUESTS) return true;
  entry.count++;
  return false;
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(req: Request) {
  try {
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        { success: false, error: "Too many requests. Please wait a minute." },
        { status: 429 }
      );
    }

    const body = await req.json();
    const { email } = body;

    if (!email || !isValidEmail(String(email).trim())) {
      return NextResponse.json(
        { success: false, error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    const client = await clientPromise;
    const db = client.db("fuzzads");

    // Check for duplicate subscription
    const existing = await db
      .collection("newsletters")
      .findOne({ emailPlain: email.trim().toLowerCase() });

    if (existing) {
      return NextResponse.json(
        { success: false, error: "This email is already subscribed." },
        { status: 409 }
      );
    }

    await db.collection("newsletters").insertOne({
      email: encrypt(email.trim()),                         // encrypted for storage
      emailPlain: email.trim().toLowerCase(),               // hashed lookup key
      subscribedAt: new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
    });

    return NextResponse.json(
      { success: true, message: "Subscribed successfully!" },
      { status: 200 }
    );
  } catch (_error) {
    console.error("[newsletter API error]", _error);
    return NextResponse.json(
      { success: false, error: "Server error. Please try again." },
      { status: 500 }
    );
  }
}
