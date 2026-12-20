"use client";
import { createContext, useContext, useEffect, useState, useCallback } from "react";
const IssuesContext = createContext(null);
export function IssuesProvider({ children }) {
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const load = useCallback(async () => {
    try { setLoading(true); setError("");
      const r = await fetch("/api/issues"); if (!r.ok) throw new Error();
      setIssues(await r.json());
    } catch { setError("Could not load issues. Check your connection and retry."); }
    finally { setLoading(false); }
  }, []);
  useEffect(() => { load(); }, [load]);
  const addIssue = async (data) => {
    const r = await fetch("/api/issues", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
    const body = await r.json();
    if (!r.ok) throw new Error(body.error);
    setIssues((p) => [body, ...p]);
  };
  const updateStatus = async (id, status) => {
    const r = await fetch(`/api/issues/${id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ status }) });
    if (r.ok) { const u = await r.json(); setIssues((p) => p.map((i) => (i.id === id ? u : i))); }
  };
  const removeIssue = async (id) => {
    const r = await fetch(`/api/issues/${id}`, { method: "DELETE" });
    if (r.ok) setIssues((p) => p.filter((i) => i.id !== id));
  };
  return <IssuesContext.Provider value={{ issues, loading, error, reload: load, addIssue, updateStatus, removeIssue }}>{children}</IssuesContext.Provider>;
}
export const useIssues = () => useContext(IssuesContext);
