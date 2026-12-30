import { promises as fs } from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import type { ContactInput, ReservationInput, ReservationStatus } from "./validation";

export interface ReservationRecord extends ReservationInput {
  id: string;
  reference: string;
  status: ReservationStatus;
  createdAt: string;
  updatedAt: string;
}

export interface ContactInquiryRecord extends ContactInput {
  id: string;
  createdAt: string;
}

/**
 * Local file-backed repository adapter for single-instance deployment.
 * To deploy to serverless / multi-instance infrastructure (e.g., Vercel, Cloud Run),
 * swap these functions to query PostgreSQL, Supabase, or Firestore while keeping
 * the exact same exported interface.
 */
const DATA_DIR = process.env.VERCEL
  ? path.join("/tmp", "melbourne-roastery-data")
  : path.join(process.cwd(), "data");
const RESERVATIONS_FILE = path.join(DATA_DIR, "reservations.json");
const INQUIRIES_FILE = path.join(DATA_DIR, "inquiries.json");

async function ensureDir(): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
}

async function readJsonArray<T>(filePath: string): Promise<T[]> {
  try {
    const raw = await fs.readFile(filePath, "utf-8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as T[]) : [];
  } catch (err) {
    if ((err as NodeJS.ErrnoException)?.code === "ENOENT") {
      return [];
    }
    throw err;
  }
}

async function writeJsonAtomic<T>(filePath: string, data: T[]): Promise<void> {
  await ensureDir();
  const tmpPath = `${filePath}.${crypto.randomBytes(4).toString("hex")}.tmp`;
  await fs.writeFile(tmpPath, JSON.stringify(data, null, 2), "utf-8");
  await fs.rename(tmpPath, filePath);
}

function generateReference(dateISO: string): string {
  const compactDate = dateISO.replaceAll("-", "");
  const suffix = crypto.randomBytes(2).toString("hex").toUpperCase();
  return `TMR-${compactDate}-${suffix}`;
}

export async function listReservations(): Promise<ReservationRecord[]> {
  const records = await readJsonArray<ReservationRecord>(RESERVATIONS_FILE);
  return records.sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
}

export async function createReservation(input: ReservationInput): Promise<ReservationRecord> {
  const records = await readJsonArray<ReservationRecord>(RESERVATIONS_FILE);
  const now = new Date().toISOString();
  const record: ReservationRecord = {
    ...input,
    id: crypto.randomUUID(),
    reference: generateReference(input.date),
    status: "pending",
    createdAt: now,
    updatedAt: now,
  };
  records.unshift(record);
  await writeJsonAtomic(RESERVATIONS_FILE, records);
  return record;
}

export async function updateReservationStatus(
  id: string,
  status: ReservationStatus
): Promise<ReservationRecord | null> {
  const records = await readJsonArray<ReservationRecord>(RESERVATIONS_FILE);
  const idx = records.findIndex((r) => r.id === id);
  if (idx === -1) return null;
  const updated: ReservationRecord = {
    ...records[idx],
    status,
    updatedAt: new Date().toISOString(),
  };
  records[idx] = updated;
  await writeJsonAtomic(RESERVATIONS_FILE, records);
  return updated;
}

export async function deleteReservation(id: string): Promise<boolean> {
  const records = await readJsonArray<ReservationRecord>(RESERVATIONS_FILE);
  const next = records.filter((r) => r.id !== id);
  if (next.length === records.length) return false;
  await writeJsonAtomic(RESERVATIONS_FILE, next);
  return true;
}

export async function createInquiry(input: ContactInput): Promise<ContactInquiryRecord> {
  const records = await readJsonArray<ContactInquiryRecord>(INQUIRIES_FILE);
  const record: ContactInquiryRecord = {
    ...input,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
  };
  records.unshift(record);
  await writeJsonAtomic(INQUIRIES_FILE, records);
  return record;
}

export async function listInquiries(): Promise<ContactInquiryRecord[]> {
  const records = await readJsonArray<ContactInquiryRecord>(INQUIRIES_FILE);
  return records.sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
}
