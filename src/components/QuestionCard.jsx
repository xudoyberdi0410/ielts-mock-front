"use client";

export default function QuestionCard({ index, total, question, onSelect, disabled, error }) {
  if (!question) return <p>Loading question…</p>;
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Question {index + 1} of {total}</h2>
      <p className="text-lg">{question.text}</p>
      <div className="grid gap-2">
        {question.answer_options?.map((opt) => (
          <button
            key={opt.option_id}
            onClick={() => onSelect?.(opt)}
            disabled={disabled}
            className="text-left rounded border border-black/10 dark:border-white/10 px-3 py-2 hover:bg-black/5 dark:hover:bg-white/5 disabled:opacity-50"
          >
            {opt.text}
          </button>
        ))}
      </div>
      <div className="text-sm opacity-70">Pick an answer to move to the next question.</div>
      {error && <p className="text-red-600 text-sm">{error}</p>}
    </div>
  );
}
