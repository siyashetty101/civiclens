"use client";
import Link from "next/link";
import { useState } from "react";
import { useIssues } from "@/context/IssuesContext";
import IssueCard from "@/components/IssueCard";
export default function Home() {
  const { issues, loading, error, reload } = useIssues();
  const [status, setStatus] = useState("All");
  const [q, setQ] = useState("");
  const shown = issues.filter((i) => (status === "All" || i.status === status) && `${i.title} ${i.location} ${i.category}`.toLowerCase().includes(q.toLowerCase()));
  return (
    <>
      <h1 className="font-display text-4xl font-extrabold">What’s broken in your neighbourhood?</h1>
      <p className="mt-2 max-w-xl text-ink/80">Report potholes, dead streetlights and overflowing bins. AI sorts the report and drafts the complaint for you.</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by title, area or category" className="min-w-64 flex-1 rounded border border-ink/30 bg-white px-3 py-2" />
        <select value={status} onChange={(e) => setStatus(e.target.value)} aria-label="Filter by status" className="rounded border border-ink/30 bg-white px-3 py-2">
          {["All", "Open", "In progress", "Resolved"].map((s) => <option key={s}>{s}</option>)}
        </select>
      </div>
      {loading && <p className="mt-8">Loading issues…</p>}
      {error && <p className="mt-8 text-red-700">{error} <button onClick={reload} className="font-semibold underline">Retry</button></p>}
      {!loading && !error && shown.length === 0 && (
        <p className="mt-8">No issues match. <Link href="/report" className="font-semibold text-civic underline">Report the first one</Link>.</p>
      )}
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{shown.map((i) => <IssueCard key={i.id} issue={i} />)}</div>
    </>
  );
}
