"use client";

import { useEffect, useMemo, useState } from "react";
import { startSession, listQuestions, submitAnswer, finishSession, getResults } from "@/lib/api";
import FullNameForm from "@/components/FullNameForm";
import QuestionCard from "@/components/QuestionCard";
import TimerCountdown from "@/components/TimerCountdown";
import { shuffleArray } from "@/lib/utils";

export default function HomePage() {
  const [session, setSession] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [completed, setCompleted] = useState(false);
  const [results, setResults] = useState(null);
  const [startedAt, setStartedAt] = useState(null);

  useEffect(() => {
    if (session?.session_id) {
      listQuestions({ limit: 100, offset: 0 })
        .then((qs) => {
          const shuffled = shuffleArray(qs || []).map((q) => ({
            ...q,
            answer_options: shuffleArray(q.answer_options || []),
          }));
          setQuestions(shuffled);
        })
        .catch((e) => setError(String(e.message || e)));
    }
  }, [session?.session_id]);

  const begin = async (fullName) => {
    setError("");
    try {
      const s = await startSession(fullName);
      setSession(s);
      setStartedAt(Date.now());
    } catch (e) {
      setError(String(e.message || e));
    }
  };

  const autoFinish = async () => {
    if (!session || completed) return;
    try {
      const finished = await finishSession(session.session_id);
      setSession(finished);
      setCompleted(true);
      const r = await getResults(session.session_id);
      setResults(r);
    } catch (e) {
      setError(String(e.message || e));
    }
  };

  const onSelectOption = async (opt) => {
    if (!session) return;
    const question = questions[currentIdx];
    setSubmitting(true);
    setError("");
    try {
      await submitAnswer(session.session_id, { question_id: question.question_id, option_id: opt.option_id });
      const next = currentIdx + 1;
      if (next < questions.length) {
        setCurrentIdx(next);
      } else {
        await autoFinish();
      }
    } catch (e) {
      setError(String(e.message || e));
    } finally {
      setSubmitting(false);
    }
  };

  const deadlineMs = useMemo(() => {
    if (!startedAt) return null;
    const TEN_MIN = 10 * 60 * 1000;
    return startedAt + TEN_MIN;
  }, [startedAt]);

  if (!session) {
    return (
      <div className="mx-auto max-w-md">
        <h1 className="text-2xl font-semibold mb-4">Start test</h1>
        <FullNameForm onSubmit={begin} error={error} />
      </div>
    );
  }

  if (completed && results) {
    return (
      <div className="space-y-4">
        <h2 className="text-xl font-semibold">Results: {results.user_name}</h2>
        <p>Score: {results.score} / 100 ({results.score_percentage}%)</p>
        <p>Correct: {results.correct_answers}, Incorrect: {results.incorrect_answers}</p>
        <div>
          <h3 className="font-medium mb-2">Answers</h3>
          <ul className="space-y-2">
            {results.answers?.map((a, i) => (
              <li key={i} className="rounded border border-black/10 dark:border-white/10 p-3">
                <div className="font-medium">Question #{a.question_id}: {a.question_text}</div>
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

  const question = questions[currentIdx];

  return (
    <div className="space-y-4">
      {deadlineMs && (
        <TimerCountdown deadlineMs={deadlineMs} onExpire={autoFinish} />
      )}
      <QuestionCard
        index={currentIdx}
        total={questions.length}
        question={question}
        onSelect={onSelectOption}
        disabled={submitting}
        error={error}
      />
    </div>
  );
}
