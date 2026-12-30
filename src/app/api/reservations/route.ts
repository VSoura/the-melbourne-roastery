import { NextResponse } from "next/server";
import { createReservation, listReservations } from "@/lib/reservations-store";
import { reservationInputSchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const reservations = await listReservations();
    return NextResponse.json({ reservations });
  } catch (error) {
    console.error("Failed to list reservations:", error);
    return NextResponse.json(
      { error: "Unable to read reservation records right now." },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload. Please submit valid JSON." },
      { status: 400 }
    );
  }

  const parsed = reservationInputSchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (!fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }
    return NextResponse.json(
      {
        error: "Please review the highlighted fields and try again.",
        fieldErrors,
      },
      { status: 400 }
    );
  }

  try {
    const record = await createReservation(parsed.data);
    return NextResponse.json(
      {
        reservation: record,
        message:
          "Your reservation request has been saved. Final table availability will be confirmed by The Melbourne Roastery team.",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Failed to save reservation:", error);
    return NextResponse.json(
      { error: "We could not save your reservation right now. Please call or WhatsApp +91 97487 70363." },
      { status: 500 }
    );
  }
}
