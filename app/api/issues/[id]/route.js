import { NextResponse } from "next/server";
import { db } from "@/lib/store";
export async function PATCH(req, { params }) {
  const { id } = await params;
  const i = db.findIndex((x) => x.id === id);
  if (i < 0) return NextResponse.json({ error: "Issue not found." }, { status: 404 });
  Object.assign(db[i], await req.json());
  return NextResponse.json(db[i]);
}
export async function DELETE(_req, { params }) {
  const { id } = await params;
  const i = db.findIndex((x) => x.id === id);
  if (i < 0) return NextResponse.json({ error: "Issue not found." }, { status: 404 });
  db.splice(i, 1);
  return NextResponse.json({ ok: true });
}
