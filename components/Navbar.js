"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useIssues } from "@/context/IssuesContext";
export default function Navbar() {
  const path = usePathname();
  const { issues } = useIssues();
  const open = issues.filter((i) => i.status !== "Resolved").length;
  const link = (href, label) => (
    <Link href={href} className={`px-3 py-2 font-semibold ${path === href ? "border-b-4 border-signal" : "opacity-80 hover:opacity-100"}`}>{label}</Link>
  );
  return (
    <header className="bg-civic text-white">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-3">
        <Link href="/" className="font-display text-2xl font-extrabold">CivicLens</Link>
        <div className="flex flex-wrap items-center gap-1">
          {link("/", `Issues (${open} open)`)}
          {link("/report", "Report an issue")}
        </div>
      </nav>
    </header>
  );
}
