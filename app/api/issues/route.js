import { NextResponse } from "next/server";
import { listIssues, createIssue } from "@/lib/store";

export const dynamic = "force-dynamic";

export async function GET() { return NextResponse.json(await listIssues()); }

export async function POST(req) {
  const b = await req.json();
  if (!b.title?.trim() || !b.description?.trim() || !b.location?.trim())
    return NextResponse.json({ error: "Title, description and location are required." }, { status: 400 });
  const issue = { id: crypto.randomUUID(), status: "Open", createdAt: new Date().toISOString(),
    title: b.title.trim(), description: b.description.trim(), location: b.location.trim(),
    category: b.category || "Other", priority: b.priority || "Medium" };
  return NextResponse.json(await createIssue(issue), { status: 201 });
}