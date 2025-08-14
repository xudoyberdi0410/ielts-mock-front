"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { getResults } from "@/lib/api";

export default function ResultDetailPage() {
  const params = useParams();
  const id = Number(params?.id);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    setError("");
    getResults(id)
      .then((r) => setData(r))
      .catch((e) => setError(String(e.message || e)))
      .finally(() => setLoading(false));
  }, [id]);

  if (!id) return <p>Invalid ID.</p>;
  if (loading) return <p>Loading…</p>;
  if (error) return <p className="text-red-600">{error}</p>;
  if (!data) return <p>No data.</p>;

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Result #{data.session_id}</h1>
      <div className="grid gap-2 sm:grid-cols-2">
        <Stat label="Name" value={data.user_name} />
        <Stat label="Total questions" value={data.total_questions} />
        <Stat label="Correct" value={data.correct_answers} />
        <Stat label="Incorrect" value={data.incorrect_answers} />
        <Stat label="Score" value={`${data.score} (${data.score_percentage}%)`} />
        <Stat label="Completed" value={data.is_completed ? "Yes" : "No"} />
      </div>

      <div>
        <h2 className="text-xl font-medium mb-2">Answer details</h2>
        <ul className="space-y-3">
          {data.answers?.map((a, i) => (
            <li key={i} className="rounded border border-black/10 dark:border-white/10 p-3">
              <div className="font-medium">#{a.question_id}: {a.question_text}</div>
              <div className="text-sm mt-1">Your answer: {a.selected_option}</div>
              <div className="text-sm">Correct answer: {a.correct_option}</div>
              <div className={`text-sm ${a.is_correct ? "text-green-600" : "text-red-600"}`}>
                {a.is_correct ? "Correct" : "Wrong"}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function Stat({ label, value }) {
  return (
    <div className="rounded border border-black/10 dark:border-white/10 p-3">
      <div className="text-xs opacity-70">{label}</div>
      <div className="font-medium">{value}</div>
    </div>
  );
}
