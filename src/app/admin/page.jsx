"use client";

import { useMemo, useState } from "react";
import { listQuestions, createQuestion } from "@/lib/api";
import QuestionListAdmin from "@/components/QuestionListAdmin";

export default function AdminPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Admin — Questions</h1>
      <CreateQuestionForm onCreated={() => { /* QuestionListAdmin reloads itself */ }} />
      <QuestionListAdmin fetchQuestions={() => listQuestions({ limit: 100, offset: 0 })} />
    </div>
  );
}

function CreateQuestionForm({ onCreated }) {
  const [text, setText] = useState("");
  const [options, setOptions] = useState([
    { text: "", is_correct: false },
    { text: "", is_correct: false },
  ]);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const canSubmit = useMemo(() => {
    const filled = text.trim().length > 0 && options.every((o) => o.text.trim().length > 0);
    const hasCorrect = options.some((o) => o.is_correct);
    return filled && hasCorrect;
  }, [text, options]);

  const addOptionField = () => setOptions((prev) => [...prev, { text: "", is_correct: false }]);
  const removeOptionField = (idx) => setOptions((prev) => prev.filter((_, i) => i !== idx));

  const submit = async (e) => {
    e.preventDefault();
    if (!canSubmit) return;
    setSubmitting(true);
    setError("");
    try {
      await createQuestion({ text, options });
      setText("");
      setOptions([
        { text: "", is_correct: false },
        { text: "", is_correct: false },
      ]);
      onCreated?.();
      // Trigger a custom event for QuestionListAdmin to refresh, or rely on its own refresh button if needed
      window.dispatchEvent(new CustomEvent("questions:reload"));
    } catch (e) {
      setError(String(e.message || e));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={submit} className="space-y-3 rounded border border-black/10 dark:border-white/10 p-4">
      <h2 className="font-medium">Add question</h2>
      <div>
        <label className="block text-sm mb-1">Question text</label>
        <input
          className="w-full rounded border border-black/10 dark:border-white/10 bg-transparent px-3 py-2"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="e.g., What is the capital of France?"
          required
        />
      </div>
      <div className="space-y-2">
        <div className="text-sm opacity-70">Answer options (mark the correct one):</div>
        {options.map((opt, idx) => (
          <div key={idx} className="flex items-center gap-2">
            <input
              className="flex-1 rounded border border-black/10 dark:border-white/10 bg-transparent px-3 py-2"
              value={opt.text}
              onChange={(e) => setOptions((prev) => prev.map((o, i) => i === idx ? { ...o, text: e.target.value } : o))}
              placeholder={`Option ${idx + 1}`}
              required
            />
            <label className="text-sm flex items-center gap-1">
              <input
                type="checkbox"
                checked={opt.is_correct}
                onChange={(e) => setOptions((prev) => prev.map((o, i) => i === idx ? { ...o, is_correct: e.target.checked } : o))}
              />
              Correct
            </label>
            {options.length > 2 && (
              <button type="button" onClick={() => removeOptionField(idx)} className="text-sm opacity-70 hover:opacity-100">Remove</button>
            )}
          </div>
        ))}
        <button type="button" onClick={addOptionField} className="text-sm">+ Add option</button>
      </div>
      <button
        className="rounded bg-foreground text-background px-4 py-2 disabled:opacity-50"
        type="submit"
        disabled={!canSubmit || submitting}
      >
        Save
      </button>
      {error && <p className="text-red-600 text-sm">{error}</p>}
    </form>
  );
}
