"use client";

import { useEffect, useState } from "react";
import { deleteQuestion } from "@/lib/api";

export default function QuestionListAdmin({ fetchQuestions }) {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await fetchQuestions();
      setQuestions(data || []);
    } catch (e) {
      setError(String(e.message || e));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  if (loading) return <p>Loading…</p>;
  if (error) return <p className="text-red-600">{error}</p>;
  if (!questions?.length) return <p>No questions.</p>;

  return (
    <ul className="space-y-3">
      {questions.map((q) => (
        <li key={q.question_id} className="rounded border border-black/10 dark:border-white/10 p-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="font-medium">#{q.question_id} — {q.text}</div>
              <ul className="text-sm mt-2 list-disc pl-5">
                {q.answer_options?.map((o) => (
                  <li key={o.option_id} className={o.is_correct ? "text-green-600" : ""}>
                    {o.text} {o.is_correct ? "(correct)" : ""}
                  </li>
                ))}
              </ul>
            </div>
            <DeleteQuestionButton id={q.question_id} onDeleted={load} />
          </div>
        </li>
      ))}
    </ul>
  );
}

function DeleteQuestionButton({ id, onDeleted }) {
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const doDelete = async () => {
    if (!confirm("Delete this question?")) return;
    setBusy(true);
    setErr("");
    try {
      await deleteQuestion(id);
      onDeleted?.();
    } catch (e) {
      setErr(String(e.message || e));
    } finally {
      setBusy(false);
    }
  };
  return (
    <div className="text-right">
      <button onClick={doDelete} disabled={busy} className="rounded border border-black/10 dark:border-white/10 px-3 py-1 text-sm hover:bg-black/5 dark:hover:bg-white/5 disabled:opacity-50">
        Delete
      </button>
      {err && <div className="text-red-600 text-xs mt-1">{err}</div>}
    </div>
  );
}
