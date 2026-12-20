import { Redis } from "@upstash/redis";

const seed = [
  { id: "1", title: "Deep pothole on 80 Feet Road", description: "Large pothole near the bus stop, two-wheelers swerving into traffic.", location: "Indiranagar", category: "Roads", priority: "High", status: "Open", createdAt: "2026-12-10T09:00:00Z" },
  { id: "2", title: "Streetlight out for a week", description: "Whole stretch is dark after 7pm.", location: "Koramangala 5th Block", category: "Lighting", priority: "Medium", status: "In progress", createdAt: "2026-12-12T18:30:00Z" },
];

const hasRedis = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
const redis = hasRedis ? Redis.fromEnv() : null;
const mem = (globalThis.__issues ??= [...seed]); // local fallback when no database is configured

export async function listIssues() {
  if (!redis) return mem;
  if (!(await redis.get("seeded"))) {
    await redis.hset("issues", Object.fromEntries(seed.map((s) => [s.id, s])));
    await redis.set("seeded", 1);
  }
  const all = (await redis.hgetall("issues")) || {};
  return Object.values(all).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function createIssue(issue) {
  if (!redis) { mem.unshift(issue); return issue; }
  await redis.hset("issues", { [issue.id]: issue });
  return issue;
}

export async function updateIssue(id, patch) {
  if (!redis) {
    const i = mem.findIndex((x) => x.id === id);
    return i < 0 ? null : Object.assign(mem[i], patch);
  }
  const current = await redis.hget("issues", id);
  if (!current) return null;
  const updated = { ...current, ...patch };
  await redis.hset("issues", { [id]: updated });
  return updated;
}

export async function deleteIssue(id) {
  if (!redis) {
    const i = mem.findIndex((x) => x.id === id);
    if (i < 0) return false;
    mem.splice(i, 1);
    return true;
  }
  return (await redis.hdel("issues", id)) > 0;
}