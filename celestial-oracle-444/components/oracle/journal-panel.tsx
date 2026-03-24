"use client";

import { useState } from "react";

export function JournalPanel({ initialEntry }: { initialEntry: string }) {
  const [content, setContent] = useState(initialEntry);
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    try {
      await fetch("/api/journal", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content }),
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="rounded-[28px] border border-white/10 bg-white/5 p-6">
      <h3 className="text-xl font-semibold">Journal</h3>
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        className="mt-4 min-h-[260px] w-full rounded-[24px] bg-black/20 p-4"
        placeholder="Write your reflections here..."
      />
      <button onClick={handleSave} disabled={saving} className="mt-4 rounded-2xl bg-white px-5 py-3 text-black disabled:opacity-60">
        {saving ? "Saving..." : "Save journal"}
      </button>
    </section>
  );
}
