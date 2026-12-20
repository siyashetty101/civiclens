import { NextResponse } from "next/server";

const MODELS = ["gemini-3.5-flash-lite", "gemini-3.6-flash", "gemini-3.7-flash"];

export async function POST(req) {
  const { text } = await req.json();
  if (!text || text.trim().length < 10)
    return NextResponse.json({ error: "Describe the problem in at least a sentence." }, { status: 400 });
  const key = process.env.GEMINI_API_KEY?.trim();
  if (!key) return NextResponse.json({ error: "GEMINI_API_KEY is not set on the server." }, { status: 500 });

  const prompt = `You triage civic complaints for an Indian city. From the citizen's note, return JSON with keys:
title (max 8 words), category (one of Roads, Water, Lighting, Waste, Safety, Other),
priority (Low, Medium or High; High only if there is risk to life or safety),
formalComplaint (a polite 2-3 sentence complaint addressed to the municipal authority).
Note: """${text}"""`;

  let lastError = "";
  for (const model of MODELS) {
    try {
      const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": key },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
          responseMimeType: "application/json",
          maxOutputTokens: 800,
},
        }),
        signal: AbortSignal.timeout(12000),
      });
      if (!r.ok) {
        lastError = `${model} -> ${r.status}: ${await r.text()}`;
        console.error("AI error:", lastError);
        continue;
      }
      const data = await r.json();
      const raw = data.candidates?.[0]?.content?.parts?.[0]?.text ?? "";
      const json = raw.replace(/```json|```/g, "").trim();
      return NextResponse.json(JSON.parse(json));
    } catch (e) {
      lastError = `${model} -> ${e.message}`;
      console.error("AI error:", lastError);
    }
  }
  return NextResponse.json({ error: `AI analysis failed. ${lastError.slice(0, 200)}` }, { status: 502 });
}