"use client";

import { useState } from "react";

export function WaitlistForm() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to join waitlist");
      setMessage("You’re on the list.");
      setEmail("");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          className="h-12 flex-1 rounded-2xl border border-white/10 bg-black/20 px-4 text-white placeholder:text-white/35"
        />
        <button type="submit" disabled={loading} className="h-12 rounded-2xl bg-white px-5 text-black disabled:opacity-60">
          {loading ? "Joining..." : "Join waitlist"}
        </button>
      </div>
      {message && <div className="text-sm text-white/70">{message}</div>}
    </form>
  );
}
