"use client";

import GlassCard from "./GlassCard";
import { useState } from "react";

interface DashboardProps {
  answers: Record<string, any>;
}

export default function Dashboard({ answers }: DashboardProps) {
  const [aiSummary, setAiSummary] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleAISummary = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/ai-summary", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answers }),
      });
      const data = await response.json();
      setAiSummary(data.summary);
    } catch (err) {
      console.error(err);
      setAiSummary("Error generating AI summary");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <GlassCard className="p-6">
        <h2 className="text-2xl font-bold mb-4">Assessment Summary</h2>
        {Object.entries(answers).map(([q, a]) => (
          <div key={q} className="mb-2">
            <strong>{q}</strong>: {a ? "Yes" : "No"}
          </div>
        ))}
      </GlassCard>

      <div className="text-center mt-4">
        <button
          onClick={handleAISummary}
          className="px-6 py-3 rounded-xl bg-purple-500 hover:bg-purple-400 text-black font-semibold transition"
        >
          {loading ? "Generating..." : "AI Recommendations"}
        </button>
      </div>

      {aiSummary && (
        <GlassCard className="p-6 mt-4">
          <h3 className="text-xl font-semibold mb-3">AI Recommendations</h3>
          <p>{aiSummary}</p>
        </GlassCard>
      )}
    </div>
  );
}
