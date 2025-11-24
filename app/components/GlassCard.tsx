import React from "react";

export default function GlassCard({ className, children }: any) {
  return (
    <div
      className={`backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl shadow-xl p-8 ${className}`}
    >
      {children}
    </div>
  );
}
