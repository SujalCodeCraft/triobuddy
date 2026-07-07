import { NextResponse } from "next/server";
import { addSubmission } from "@/lib/contact-store";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^[0-9+\-\s()]*$/;

const LIMITS = {
  name: 100,
  email: 200,
  phone: 20,
  company: 150,
  message: 3000,
};

function readString(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  if (typeof body !== "object" || body === null) {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const data = body as Record<string, unknown>;
  const name = readString(data.name, LIMITS.name);
  const email = readString(data.email, LIMITS.email);
  const phone = readString(data.phone, LIMITS.phone);
  const company = readString(data.company, LIMITS.company);
  const message = readString(data.message, LIMITS.message);

  if (!name || !email || !message) {
    return NextResponse.json(
      { error: "Name, email, and message are required." },
      { status: 400 },
    );
  }

  if (!EMAIL_PATTERN.test(email)) {
    return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
  }

  if (phone && !PHONE_PATTERN.test(phone)) {
    return NextResponse.json({ error: "Enter a valid phone number." }, { status: 400 });
  }

  try {
    await addSubmission({ name, email, phone, company, message });
  } catch (error) {
    console.error("Failed to save contact submission:", error);
    return NextResponse.json(
      { error: "Something went wrong on our end. Please try again shortly." },
      { status: 500 },
    );
  }

  return NextResponse.json({ success: true }, { status: 201 });
}
