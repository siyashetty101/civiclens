import { NextResponse } from "next/server";
import { updateIssue, deleteIssue } from "@/lib/store";

export async function PATCH(req, { params }) {
  const { id } = await params;
  const updated = await updateIssue(id, await req.json());
  if (!updated) return NextResponse.json({ error: "Issue not found." }, { status: 404 });
  return NextResponse.json(updated);
}

export async function DELETE(_req, { params }) {
  const { id } = await params;
  if (!(await deleteIssue(id))) return NextResponse.json({ error: "Issue not found." }, { status: 404 });
  return NextResponse.json({ ok: true });
}
