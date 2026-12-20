import { NextResponse } from "next/server";
import { db } from "@/lib/store";
export async function GET() { return NextResponse.json(db); }
export async function POST(req) {
  const b = await req.json();
  if (!b.title?.trim() || !b.description?.trim() || !b.location?.trim())
    return NextResponse.json({ error: "Title, description and location are required." }, { status: 400 });
  const issue = { id: crypto.randomUUID(), status: "Open", createdAt: new Date().toISOString(),
    title: b.title.trim(), description: b.description.trim(), location: b.location.trim(),
    category: b.category || "Other", priority: b.priority || "Medium" };
  db.unshift(issue);
  return NextResponse.json(issue, { status: 201 });
}
