import { NextResponse } from "next/server";
import { createInquiry, listInquiries } from "@/lib/reservations-store";
import { contactInputSchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const inquiries = await listInquiries();
    return NextResponse.json({ inquiries });
  } catch (error) {
    console.error("Failed to list inquiries:", error);
    return NextResponse.json({ error: "Unable to read inquiries." }, { status: 500 });
  }
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = contactInputSchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (!fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }
    return NextResponse.json(
      { error: "Please check the highlighted fields.", fieldErrors },
      { status: 400 }
    );
  }

  try {
    const inquiry = await createInquiry(parsed.data);
    return NextResponse.json(
      {
        inquiry,
        message: "Thank you — your message has been saved for the team at AK-30, Sector 2.",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Failed to save inquiry:", error);
    return NextResponse.json(
      { error: "Unable to save your message right now. Please call +91 97487 70363." },
      { status: 500 }
    );
  }
}
