"use client";

import { useMemo, useState } from "react";

const characters = {
  oracle: { name: "Celestial Oracle 444", role: "Mystic Synthesizer", voice: "ethereal", style: "Symbolic, luminous, reassuring" },
  monk: { name: "Still Monk", role: "Grounded Awareness Guide", voice: "calm", style: "Quiet, spacious, clear" },
  shepherd: { name: "The Shepherd", role: "Pastoral Heart Guide", voice: "gentle", style: "Caring, direct, hopeful" },
  navigator: { name: "Field Navigator", role: "Quantum Reflective Guide", voice: "curious", style: "Systems-aware, poetic, grounded" },
};

export function ReadingForm({
  user,
}: {
  user: { name: string; email: string; subscriptionStatus: string; subscriptionPlan: string; trialUsed: number };
}) {
  const [question, setQuestion] = useState("");
  const [traditionKey, setTraditionKey] = useState("interspiritual");
  const [characterKey, setCharacterKey] = useState("oracle");
  const [includePhysics, setIncludePhysics] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState("");

  const trialRemaining = Math.max(0, 5 - user.trialUsed);
  const isPaid = user.subscriptionStatus === "active";
  const canGenerate = isPaid || trialRemaining > 0;

  const usageLabel = useMemo(() => {
    if (isPaid) return `Plan: ${user.subscriptionPlan}`;
    return `Free trial remaining: ${trialRemaining}`;
  }, [isPaid, trialRemaining, user.subscriptionPlan]);

  const handleSubmit = async () => {
    if (!canGenerate) {
      window.location.href = "/pricing";
      return;
    }

    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/oracle", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question,
          domain: "purpose",
          traditionKey,
          includePhysics,
          character: characters[characterKey as keyof typeof characters],
          memoryProfile: { name: user.name, focus: "clarity and alignment" },
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to generate reading");
      setResult(data.text);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="rounded-[28px] border border-white/10 bg-white/5 p-6">
      <div className="mb-5 flex items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold">Welcome back, {user.name}</h2>
          <p className="text-sm text-white/60">{usageLabel}</p>
        </div>
        {!isPaid && (
          <a href="/pricing" className="rounded-2xl border border-white/15 px-4 py-2 text-sm">
            Upgrade
          </a>
        )}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <select value={traditionKey} onChange={(e) => setTraditionKey(e.target.value)} className="rounded-2xl bg-black/20 p-3">
          <option value="interspiritual">Interspiritual</option>
          <option value="buddhist">Buddhist-inspired</option>
          <option value="christian">Christian-inspired</option>
          <option value="quantum">Quantum-reflective</option>
        </select>

        <select value={characterKey} onChange={(e) => setCharacterKey(e.target.value)} className="rounded-2xl bg-black/20 p-3">
          <option value="oracle">Celestial Oracle 444</option>
          <option value="monk">Still Monk</option>
          <option value="shepherd">The Shepherd</option>
          <option value="navigator">Field Navigator</option>
        </select>
      </div>

      <textarea
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        placeholder="Ask your question..."
        className="mt-4 min-h-[180px] w-full rounded-[24px] bg-black/20 p-4"
      />

      <div className="mt-4 flex flex-wrap gap-3">
        <label className="flex items-center gap-2 rounded-2xl bg-black/20 px-4 py-3 text-sm">
          <input type="checkbox" checked={includePhysics} onChange={(e) => setIncludePhysics(e.target.checked)} />
          Include quantum reflection layer
        </label>
      </div>

      <div className="mt-4 flex gap-3">
        <button onClick={handleSubmit} disabled={loading || !question.trim()} className="rounded-2xl bg-white px-5 py-3 text-black disabled:opacity-60">
          {loading ? "Generating..." : "Reveal AI Reading"}
        </button>
      </div>

      {error && <div className="mt-4 rounded-2xl border border-red-400/20 bg-red-400/10 p-4 text-sm text-red-100">{error}</div>}

      <div className="mt-6 rounded-[24px] border border-white/10 bg-black/20 p-4">
        <div className="mb-2 text-sm text-white/60">Latest reading</div>
        <div className="whitespace-pre-wrap text-sm leading-7 text-white/90">{result || "Your AI reading will appear here."}</div>
      </div>
    </section>
  );
}
