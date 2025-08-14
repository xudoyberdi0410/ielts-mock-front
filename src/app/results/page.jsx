"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { listFinishedSessions } from "@/lib/api";

export default function ResultsPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function load() {
      setLoading(true);
      setError("");
      try {
        const data = await listFinishedSessions();
        setItems(Array.isArray(data) ? data : []);
      } catch (e) {
        setError(String(e.message || e));
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Results</h1>
      {loading ? (
        <p>Loading…</p>
      ) : error ? (
        <p className="text-red-600">{error}</p>
      ) : items.length === 0 ? (
        <p className="opacity-80">No finished sessions yet.</p>
      ) : (
        <ul className="divide-y divide-black/10 dark:divide-white/10 rounded border border-black/10 dark:border-white/10">
          {items.map((r) => (
            <li key={r.session_id} className="p-3 flex items-center justify-between">
              <div>
                <div className="font-medium">#{r.session_id} — {r.full_name}</div>
                <div className="text-sm opacity-70">Score: {r.score ?? "—"}</div>
              </div>
              <Link href={`/results/${r.session_id}`} className="text-sm underline">Open</Link>
            </li>
          ))}
        </ul>
      )}
      <div>
        <Link href="/" className="underline">Home</Link>
      </div>
    </div>
  );
}
