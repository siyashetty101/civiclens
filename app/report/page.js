"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useIssues } from "@/context/IssuesContext";
const empty = { title: "", description: "", location: "", category: "Roads", priority: "Medium" };
const field = "w-full rounded border border-ink/30 bg-white px-3 py-2";
export default function ReportPage() {
  const { addIssue } = useIssues();
  const router = useRouter();
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [aiBusy, setAiBusy] = useState(false);
  const [aiMsg, setAiMsg] = useState("");
  const [complaint, setComplaint] = useState("");
  const set = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  const validate = () => {
    const er = {};
    if (form.title.trim().length < 5) er.title = "Title needs at least 5 characters.";
    if (form.description.trim().length < 10) er.description = "Describe the problem in at least 10 characters.";
    if (!form.location.trim()) er.location = "Add the area or landmark.";
    setErrors(er);
    return !Object.keys(er).length;
  };
  const analyze = async () => {
    setAiBusy(true); setAiMsg("");
    try {
      const r = await fetch("/api/ai/analyze", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ text: form.description }) });
      const d = await r.json();
      if (!r.ok) throw new Error(d.error);
      setForm((f) => ({ ...f, title: d.title, category: d.category, priority: d.priority }));
      setComplaint(d.formalComplaint);
      setAiMsg("Filled title, category and priority. Review before submitting.");
    } catch (e) { setAiMsg(e.message); }
    finally { setAiBusy(false); }
  };
  const submit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    try { await addIssue(form); router.push("/"); }
    catch (err) { setErrors({ form: err.message }); }
  };
  return (
    <form onSubmit={submit} className="mx-auto max-w-2xl space-y-4" noValidate>
      <h1 className="font-display text-3xl font-extrabold">Report an issue</h1>
      <label className="block">Describe what you see
        <textarea name="description" value={form.description} onChange={set} rows={4} className={field} placeholder="Open manhole near the school gate, kids walk past it every morning." />
        {errors.description && <span className="text-sm text-red-700">{errors.description}</span>}
      </label>
      <button type="button" onClick={analyze} disabled={aiBusy} className="rounded bg-signal px-4 py-2 font-bold disabled:opacity-50">
        {aiBusy ? "Analysing…" : "Fill the rest with AI"}
      </button>
      {aiMsg && <p role="status" className="text-sm">{aiMsg}</p>}
      <label className="block">Title
        <input name="title" value={form.title} onChange={set} className={field} />
        {errors.title && <span className="text-sm text-red-700">{errors.title}</span>}
      </label>
      <label className="block">Location
        <input name="location" value={form.location} onChange={set} className={field} placeholder="Area or landmark" />
        {errors.location && <span className="text-sm text-red-700">{errors.location}</span>}
      </label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label>Category
          <select name="category" value={form.category} onChange={set} className={field}>{["Roads", "Water", "Lighting", "Waste", "Safety", "Other"].map((c) => <option key={c}>{c}</option>)}</select>
        </label>
        <label>Priority
          <select name="priority" value={form.priority} onChange={set} className={field}>{["Low", "Medium", "High"].map((c) => <option key={c}>{c}</option>)}</select>
        </label>
      </div>
      {complaint && (
        <div className="rounded border border-ink/20 bg-white p-4">
          <p className="font-bold">Draft complaint for the municipal office</p>
          <p className="mt-1 whitespace-pre-line">{complaint}</p>
          <button type="button" onClick={() => navigator.clipboard.writeText(complaint)} className="mt-2 font-semibold text-civic underline">Copy complaint</button>
        </div>
      )}
      {errors.form && <p className="text-red-700">{errors.form}</p>}
      <button className="rounded bg-civic px-5 py-2 font-bold text-white">Submit report</button>
    </form>
  );
}
