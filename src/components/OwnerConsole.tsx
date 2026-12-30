"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Download, RefreshCw, Search, Trash2 } from "lucide-react";
import type { ReservationRecord, ContactInquiryRecord } from "@/lib/reservations-store";
import type { ReservationStatus } from "@/lib/validation";
import { formatTime12Hour } from "@/lib/validation";

export function OwnerConsole() {
  const [reservations, setReservations] = useState<ReservationRecord[]>([]);
  const [inquiries, setInquiries] = useState<ContactInquiryRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<"all" | ReservationStatus>("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [tab, setTab] = useState<"reservations" | "inquiries">("reservations");

  const loadData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [rRes, cRes] = await Promise.all([
        fetch("/api/reservations", { cache: "no-store" }),
        fetch("/api/contact", { cache: "no-store" }),
      ]);
      if (!rRes.ok || !cRes.ok) {
        throw new Error("Unable to load records from the server.");
      }
      const rData = await rRes.json();
      const cData = await cRes.json();
      setReservations(rData.reservations ?? []);
      setInquiries(cData.inquiries ?? []);
    } catch {
      setError("Failed to load owner desk records. Refresh to try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const filteredReservations = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return reservations.filter((r) => {
      const matchStatus = statusFilter === "all" || r.status === statusFilter;
      const matchQuery =
        !q ||
        r.name.toLowerCase().includes(q) ||
        r.reference.toLowerCase().includes(q) ||
        r.phone.toLowerCase().includes(q) ||
        r.email.toLowerCase().includes(q);
      return matchStatus && matchQuery;
    });
  }, [reservations, searchTerm, statusFilter]);

  const updateStatus = async (id: string, status: ReservationStatus) => {
    const res = await fetch(`/api/reservations/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      const data = await res.json();
      setReservations((prev) =>
        prev.map((item) => (item.id === id ? data.reservation : item))
      );
    }
  };

  const removeRecord = async (id: string) => {
    const res = await fetch(`/api/reservations/${id}`, { method: "DELETE" });
    if (res.ok) {
      setReservations((prev) => prev.filter((item) => item.id !== id));
    }
  };

  const exportCsv = () => {
    const headers = [
      "Reference",
      "Status",
      "Date",
      "Time",
      "Guests",
      "Name",
      "Phone",
      "Email",
      "Special Requests",
      "Created At",
    ];
    const rows = filteredReservations.map((r) => [
      r.reference,
      r.status,
      r.date,
      r.time,
      String(r.guests),
      r.name,
      r.phone,
      r.email,
      r.specialRequests ?? "",
      r.createdAt,
    ]);
    const csv = [headers, ...rows]
      .map((row) => row.map((v) => `"${String(v).replaceAll('"', '""')}"`).join(","))
      .join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "melbourne-roastery-reservations.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  const pendingCount = reservations.filter((r) => r.status === "pending").length;
  const confirmedCount = reservations.filter((r) => r.status === "confirmed").length;

  return (
    <div>
      {/* KPI strip */}
      <div className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="border border-concrete-light bg-linen p-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-ink">
            Total Requests
          </p>
          <p className="mt-2 font-display text-3xl text-espresso-ink">{reservations.length}</p>
        </div>
        <div className="border border-concrete-light bg-linen p-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-teak-deep">
            Pending Review
          </p>
          <p className="mt-2 font-display text-3xl text-teak-deep">{pendingCount}</p>
        </div>
        <div className="border border-concrete-light bg-linen p-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-botanical">
            Confirmed
          </p>
          <p className="mt-2 font-display text-3xl text-botanical">{confirmedCount}</p>
        </div>
        <div className="border border-concrete-light bg-linen p-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-ink">
            Contact Messages
          </p>
          <p className="mt-2 font-display text-3xl text-espresso-ink">{inquiries.length}</p>
        </div>
      </div>

      {/* Controls */}
      <div className="mb-6 flex flex-col justify-between gap-4 border-b border-concrete-light pb-4 md:flex-row md:items-center">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setTab("reservations")}
            className={`px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] ${
              tab === "reservations"
                ? "bg-charcoal text-plaster"
                : "border border-concrete-light bg-linen text-charcoal"
            }`}
          >
            Reservations ({reservations.length})
          </button>
          <button
            type="button"
            onClick={() => setTab("inquiries")}
            className={`px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] ${
              tab === "inquiries"
                ? "bg-charcoal text-plaster"
                : "border border-concrete-light bg-linen text-charcoal"
            }`}
          >
            Inquiries ({inquiries.length})
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={loadData}
            className="inline-flex items-center gap-1.5 border border-concrete-light bg-linen px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-charcoal hover:border-charcoal"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Refresh
          </button>
          {tab === "reservations" && filteredReservations.length > 0 && (
            <button
              type="button"
              onClick={exportCsv}
              className="inline-flex items-center gap-1.5 bg-terracotta px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-linen hover:bg-charcoal"
            >
              <Download className="h-3.5 w-3.5" />
              Export CSV
            </button>
          )}
        </div>
      </div>

      {error && (
        <div role="alert" className="mb-6 border border-[#a13426]/40 bg-[#fdf5f3] p-4 text-sm text-[#8a291c]">
          {error}
        </div>
      )}

      {tab === "reservations" ? (
        <div>
          <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-1.5">
              {(["all", "pending", "confirmed", "cancelled"] as const).map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setStatusFilter(st)}
                  className={`px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] ${
                    statusFilter === st
                      ? "bg-terracotta text-linen"
                      : "bg-plaster-deep text-charcoal/80"
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
            <div className="relative w-full sm:w-64">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-ink" />
              <input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search name or ref..."
                className="min-h-10 w-full border border-concrete-light bg-linen pl-9 pr-3 text-sm"
              />
            </div>
          </div>

          {loading ? (
            <p className="py-12 text-center text-sm text-muted-ink">Loading reservation log…</p>
          ) : filteredReservations.length === 0 ? (
            <div className="border border-concrete-light bg-linen px-6 py-14 text-center">
              <p className="font-display text-2xl text-espresso-ink">No reservations yet</p>
              <p className="mt-2 text-sm text-muted-ink">
                New table requests submitted on <code>/reservation</code> will appear here
                immediately.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto border border-concrete-light bg-linen">
              <table className="w-full min-w-[780px] text-left text-sm">
                <thead className="border-b border-concrete-light bg-plaster-deep text-[11px] uppercase tracking-[0.14em] text-muted-ink">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Ref</th>
                    <th className="px-4 py-3 font-semibold">Guest</th>
                    <th className="px-4 py-3 font-semibold">Date &amp; Time</th>
                    <th className="px-4 py-3 font-semibold">Party</th>
                    <th className="px-4 py-3 font-semibold">Notes</th>
                    <th className="px-4 py-3 font-semibold">Status</th>
                    <th className="px-4 py-3 font-semibold text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-concrete-light/70">
                  {filteredReservations.map((r) => (
                    <tr key={r.id} className="align-top hover:bg-plaster/40">
                      <td className="px-4 py-4 font-mono text-xs text-espresso-ink">
                        {r.reference}
                      </td>
                      <td className="px-4 py-4">
                        <p className="font-medium text-espresso-ink">{r.name}</p>
                        <p className="text-xs text-muted-ink">{r.phone}</p>
                        <p className="text-xs text-muted-ink">{r.email}</p>
                      </td>
                      <td className="px-4 py-4 tabular-price text-xs text-charcoal">
                        <p className="font-medium">{r.date}</p>
                        <p className="mt-0.5 text-muted-ink">{formatTime12Hour(r.time)}</p>
                      </td>
                      <td className="px-4 py-4 font-mono text-xs">{r.guests}</td>
                      <td className="max-w-xs px-4 py-4 text-xs text-muted-ink">
                        {r.specialRequests || "—"}
                      </td>
                      <td className="px-4 py-4">
                        <select
                          aria-label={`Status for ${r.name}`}
                          value={r.status}
                          onChange={(e) =>
                            updateStatus(r.id, e.target.value as ReservationStatus)
                          }
                          className="border border-concrete-light bg-plaster px-2 py-1 text-xs font-semibold uppercase tracking-[0.08em]"
                        >
                          <option value="pending">Pending</option>
                          <option value="confirmed">Confirmed</option>
                          <option value="cancelled">Cancelled</option>
                        </select>
                      </td>
                      <td className="px-4 py-4 text-right">
                        <button
                          type="button"
                          onClick={() => removeRecord(r.id)}
                          aria-label={`Delete reservation ${r.reference}`}
                          className="inline-flex h-8 w-8 items-center justify-center text-muted-ink hover:text-[#8a291c]"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      ) : (
        <div>
          {loading ? (
            <p className="py-12 text-center text-sm text-muted-ink">Loading inquiries…</p>
          ) : inquiries.length === 0 ? (
            <div className="border border-concrete-light bg-linen px-6 py-14 text-center">
              <p className="font-display text-2xl text-espresso-ink">No messages yet</p>
              <p className="mt-2 text-sm text-muted-ink">
                Messages submitted via <code>/contact</code> will appear here.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {inquiries.map((inq) => (
                <article key={inq.id} className="border border-concrete-light bg-linen p-6">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-terracotta">
                        {inq.subject}
                      </p>
                      <h3 className="mt-1 font-display text-xl text-espresso-ink">{inq.name}</h3>
                      <p className="text-xs text-muted-ink">
                        {inq.email} {inq.phone ? `· ${inq.phone}` : ""}
                      </p>
                    </div>
                    <span className="font-mono text-[11px] text-muted-ink">
                      {new Date(inq.createdAt).toLocaleString("en-IN")}
                    </span>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-charcoal">{inq.message}</p>
                </article>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
