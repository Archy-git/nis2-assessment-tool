"use client";

import { useState } from "react";
import { questions, Question } from "../lib/questions";
import GlassCard from "../components/GlassCard";

export default function AssessmentPage() {
  const modules = Array.from(new Set(questions.map((q) => q.module)));
  const [currentModuleIndex, setCurrentModuleIndex] = useState(0);
  const [answers, setAnswers] = useState<{ [key: string]: any }>({});
  const [completed, setCompleted] = useState(false);

  const currentModule = modules[currentModuleIndex];
  const moduleQuestions = questions.filter((q) => q.module === currentModule);

  // Apply conditional logic
  const visibleQuestions = moduleQuestions.filter((q) => {
    if (!q.conditional) return true;
    const val = answers[q.conditional.dependsOn];
    return val === q.conditional.value;
  });

  const handleChange = (id: string, value: any) => {
    setAnswers((prev) => ({ ...prev, [id]: value }));
  };

  const nextModule = () => {
    if (currentModuleIndex < modules.length - 1) {
      setCurrentModuleIndex(currentModuleIndex + 1);
    } else {
      setCompleted(true);
    }
  };

  const prevModule = () => {
    if (currentModuleIndex > 0) setCurrentModuleIndex(currentModuleIndex - 1);
  };

  // Compute dashboard
  const moduleScores = modules.map((mod) => {
    const modQuestions = questions.filter((q) => q.module === mod);
    const answered = modQuestions.filter((q) => answers[q.id] !== undefined);
    const score = answered.reduce((acc, q) => {
      const val = answers[q.id];
      if (q.type === "boolean") return acc + (val ? 1 : 0);
      return acc;
    }, 0);
    const max = answered.length;
    return { module: mod, score, max };
  });

  const nonCompliant = questions.filter(
    (q) => q.type === "boolean" && answers[q.id] === false
  );

  // Temporary save answers
  const handleSaveJSON = () => {
    const blob = new Blob([JSON.stringify(answers, null, 2)], {
      type: "application/json",
    });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "answers.json";
    link.click();
  };

  if (completed) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white p-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-8 text-center">
            Assessment Dashboard
          </h1>
          <GlassCard>
            <h2 className="text-2xl font-semibold mb-4">Module Scores</h2>
            {moduleScores.map((m) => {
              const percentage = m.max > 0 ? (m.score / m.max) * 100 : 0;
              const color =
                percentage >= 80 ? "bg-green-500" : percentage >= 50 ? "bg-yellow-400" : "bg-red-500";
              return (
                <div key={m.module} className="mb-3">
                  <div className="flex justify-between mb-1">
                    <span>Module {m.module}</span>
                    <span>{Math.round(percentage)}%</span>
                  </div>
                  <div className="w-full h-4 bg-white/20 rounded-full">
                    <div className={`h-4 rounded-full ${color}`} style={{ width: `${percentage}%` }} />
                  </div>
                </div>
              );
            })}

            <h2 className="text-2xl font-semibold mt-6 mb-4">Non-Compliant Questions</h2>
            <ul className="list-disc ml-5 space-y-2">
              {nonCompliant.map((q) => (
                <li key={q.id}>
                  {q.question} <span className="text-cyan-400">({q.nis2_reference})</span>
                </li>
              ))}
            </ul>

            <button
              onClick={handleSaveJSON}
              className="mt-6 px-6 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-semibold transition"
            >
              Save Answers as JSON
            </button>
          </GlassCard>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white p-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 text-center">
          NIS2 Self-Assessment
        </h1>

        <GlassCard>
          <h2 className="text-2xl font-semibold mb-6">
            Module {currentModuleIndex + 1} of {modules.length}: {currentModule}
          </h2>

          <div className="space-y-4">
            {visibleQuestions.map((q: Question) => (
              <div key={q.id} className="flex flex-col gap-2">
                <label className="font-medium text-slate-200">{q.question}</label>

                {q.type === "boolean" && (
                  <select
                    className="bg-white/10 backdrop-blur-xl border border-white/20 p-2 rounded-xl text-white"
                    value={answers[q.id] ?? ""}
                    onChange={(e) => handleChange(q.id, e.target.value === "true")}
                  >
                    <option value="">Select</option>
                    <option value="true">Yes</option>
                    <option value="false">No</option>
                  </select>
                )}

                {q.type === "number" && (
                  <input
                    type="number"
                    className="bg-white/10 backdrop-blur-xl border border-white/20 p-2 rounded-xl text-white"
                    value={answers[q.id] ?? ""}
                    onChange={(e) => handleChange(q.id, e.target.value)}
                  />
                )}

                {q.type === "text" && (
                  <input
                    type="text"
                    className="bg-white/10 backdrop-blur-xl border border-white/20 p-2 rounded-xl text-white"
                    value={answers[q.id] ?? ""}
                    onChange={(e) => handleChange(q.id, e.target.value)}
                  />
                )}

                {q.type === "select" && q.options && (
                  <select
                    className="bg-white/10 backdrop-blur-xl border border-white/20 p-2 rounded-xl text-white"
                    value={answers[q.id] ?? ""}
                    onChange={(e) => handleChange(q.id, e.target.value)}
                  >
                    <option value="">Select</option>
                    {q.options.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                )}
              </div>
            ))}
          </div>

          {/* Navigation */}
          <div className="mt-6 flex justify-between">
            <button
              onClick={prevModule}
              disabled={currentModuleIndex === 0}
              className="px-6 py-3 rounded-xl bg-white/10 border border-white/20 hover:bg-white/20 transition"
            >
              Back
            </button>

            <button
              onClick={nextModule}
              className="px-6 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-semibold transition"
            >
              {currentModuleIndex === modules.length - 1 ? "Finish" : "Next"}
            </button>
          </div>

          {/* Progress */}
          <div className="mt-4 h-2 w-full bg-white/20 rounded-full">
            <div
              className="h-2 bg-cyan-400 rounded-full"
              style={{
                width: `${((currentModuleIndex + 1) / modules.length) * 100}%`,
              }}
            ></div>
          </div>
        </GlassCard>
      </div>
    </main>
  );
}
