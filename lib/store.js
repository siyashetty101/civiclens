// In-memory store behind the REST API. Resets on server restart; swap for a DB (Supabase, MongoDB) in production.
const seed = [
  { id: "1", title: "Deep pothole on 80 Feet Road", description: "Large pothole near the bus stop, two-wheelers swerving into traffic.", location: "Indiranagar", category: "Roads", priority: "High", status: "Open", createdAt: "2026-12-10T09:00:00Z" },
  { id: "2", title: "Streetlight out for a week", description: "Whole stretch is dark after 7pm.", location: "Koramangala 5th Block", category: "Lighting", priority: "Medium", status: "In progress", createdAt: "2026-12-12T18:30:00Z" },
];
export const db = (globalThis.__issues ??= [...seed]);
