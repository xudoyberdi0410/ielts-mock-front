"use client";

import { useState } from "react";

export default function FullNameForm({ onSubmit, error }) {
  const [fullName, setFullName] = useState("");

  const submit = (e) => {
    e.preventDefault();
    if (!fullName.trim()) return;
    onSubmit?.(fullName.trim());
  };

  return (
    <form onSubmit={submit} className="space-y-3">
      <div>
        <label className="block text-sm mb-1">Full name</label>
        <input
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          required
          placeholder="John Doe"
          className="w-full rounded border border-black/10 dark:border-white/10 bg-transparent px-3 py-2"
        />
      </div>
      <button
        type="submit"
        className="rounded bg-foreground text-background px-4 py-2 disabled:opacity-50"
        disabled={!fullName.trim()}
      >
        Start
      </button>
      {error && <p className="text-red-600 text-sm">{error}</p>}
    </form>
  );
}
