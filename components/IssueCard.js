import { useIssues } from "@/context/IssuesContext";
const prio = { High: "bg-signal text-ink", Medium: "bg-white border border-ink/30", Low: "bg-white border border-ink/15 text-ink/70" };
const STATUSES = ["Open", "In progress", "Resolved"];
export default function IssueCard({ issue }) {
  const { updateStatus, removeIssue } = useIssues();
  return (
    <article className="flex flex-col gap-3 rounded-md border border-ink/15 bg-white p-4">
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-display text-lg font-bold leading-snug">{issue.title}</h3>
        <span className={`shrink-0 rounded px-2 py-0.5 text-sm font-semibold ${prio[issue.priority]}`}>{issue.priority}</span>
      </div>
      <p className="text-ink/80">{issue.description}</p>
      <p className="text-sm text-ink/70">{issue.category}, {issue.location}</p>
      <div className="mt-auto flex items-center justify-between gap-2">
        <select aria-label="Status" value={issue.status} onChange={(e) => updateStatus(issue.id, e.target.value)} className="rounded border border-ink/30 px-2 py-1">
          {STATUSES.map((s) => <option key={s}>{s}</option>)}
        </select>
        <button onClick={() => confirm("Delete this report?") && removeIssue(issue.id)} className="text-sm font-semibold text-red-700 hover:underline">Delete</button>
      </div>
    </article>
  );
}
