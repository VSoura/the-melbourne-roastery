import { NextResponse } from "next/server";
import { deleteReservation, updateReservationStatus } from "@/lib/reservations-store";
import { reservationStatusSchema } from "@/lib/validation";
import { z } from "zod";

export const dynamic = "force-dynamic";

const patchBodySchema = z.object({
  status: reservationStatusSchema,
});

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = patchBodySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Status must be pending, confirmed, or cancelled." },
      { status: 400 }
    );
  }

  try {
    const updated = await updateReservationStatus(id, parsed.data.status);
    if (!updated) {
      return NextResponse.json({ error: "Reservation not found." }, { status: 404 });
    }
    return NextResponse.json({ reservation: updated });
  } catch (error) {
    console.error("Failed to update reservation:", error);
    return NextResponse.json(
      { error: "Unable to update reservation status." },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  try {
    const removed = await deleteReservation(id);
    if (!removed) {
      return NextResponse.json({ error: "Reservation not found." }, { status: 404 });
    }
    return NextResponse.json({ deleted: true });
  } catch (error) {
    console.error("Failed to delete reservation:", error);
    return NextResponse.json(
      { error: "Unable to delete reservation." },
      { status: 500 }
    );
  }
}
