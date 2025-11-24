import React from 'react';
import { ShieldCheck, FileText, ArrowRight, CheckCircle2, Lock, Activity } from 'lucide-react';

// --- Interface for FeatureCard Props (FIX) ---
interface FeatureCardProps {
  icon: React.ReactElement; // Defines the icon as a React Element (e.g., <ShieldCheck />)
  title: string;
  description: string;
}

// --- Mock Components for the example (You can keep using your existing ones) ---
const Header = () => (
  <nav className="fixed top-0 w-full z-50 border-b border-white/10 bg-slate-950/80 backdrop-blur-md">
    <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
      <div className="font-bold text-xl tracking-tight text-white">NIS2<span className="text-indigo-500">Ready</span></div>
      <div className="hidden md:flex gap-8 text-sm font-medium text-slate-400">
        <a href="#features" className="hover:text-white transition-colors">Platform</a>
        <a href="#vision" className="hover:text-white transition-colors">Compliance</a>
        <a href="#" className="hover:text-white transition-colors">Pricing</a>
      </div>
      <a href="/assessment" className="text-sm font-medium bg-white text-black px-4 py-2 rounded hover:bg-slate-200 transition-colors">
        Get Started
      </a>
    </div>
  </nav>
);

const Footer = () => (
  <footer className="border-t border-white/10 bg-slate-950 py-12 px-6">
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
      <div className="text-slate-500 text-sm">© 2025 NIS2Ready Sweden AB. All rights reserved.</div>
      <div className="flex gap-6 text-slate-500 text-sm">
        <a href="#" className="hover:text-white">Privacy Policy</a>
        <a href="#" className="hover:text-white">Terms of Service</a>
      </div>
    </div>
  </footer>
);

// --- Main Page Component ---

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-50 selection:bg-indigo-500/30">
      <Header />

      {/* Background Technical Grid Effect */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-indigo-500 opacity-20 blur-[100px]"></div>
      </div>

      {/* Hero Section */}
      <section className="relative z-10 pt-32 pb-20 px-6 border-b border-white/5">
        <div className="max-w-5xl mx-auto text-center">

          {/* Trust Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-300 text-xs font-medium mb-8">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
            </span>
            Updated for Directive (EU) 2022/2555
          </div>

          <h1 className="text-5xl md:text-7xl font-semibold tracking-tight text-white mb-6 leading-[1.1]">
            Automated NIS2 Compliance. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-200 via-white to-indigo-200">
              Zero ambiguity.
            </span>
          </h1>

          <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            We empower Swedish entities to achieve full regulatory readiness.
            Intelligent assessments, audit-grade reporting, and precision guidance—without the consultancy premiums.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="/assessment"
              className="group flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white font-medium px-8 py-3.5 rounded-lg transition-all shadow-[0_0_20px_-5px_rgba(79,70,229,0.5)]"
            >
              Start Assessment
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#vision"
              className="flex items-center justify-center gap-2 text-slate-300 hover:text-white px-8 py-3.5 font-medium transition-colors"
            >
              View Methodology
            </a>
          </div>
        </div>
      </section>

      {/* Trusted By / Stats (Social Proof) */}
      <section className="py-10 border-b border-white/5 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-center text-sm text-slate-500 mb-6 uppercase tracking-widest font-semibold">Compliance framework aligned with</p>
          <div className="flex justify-center gap-12 grayscale opacity-50">
            {/* Text placeholders for logos to keep it simple */}
            <span className="text-xl font-bold text-slate-400">ISO 27001</span>
            <span className="text-xl font-bold text-slate-400">GDPR</span>
            <span className="text-xl font-bold text-slate-400">MSB</span>
            <span className="text-xl font-bold text-slate-400">NIST</span>
          </div>
        </div>
      </section>

      {/* Problem/Solution (Vision) */}
      <section id="vision" className="px-6 py-24 relative z-10">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-semibold mb-6 tracking-tight">
              Regulatory complexity is a liability. <br />
              <span className="text-indigo-400">We turn it into an asset.</span>
            </h2>
            <div className="space-y-6 text-slate-400 text-lg leading-relaxed">
              <p>
                The shift to NIS2 introduces personal liability for management and strict reporting timelines. For Swedish Essential and Important entities, the path to compliance is often obscured by legal jargon.
              </p>
              <p>
                Our platform decodes Article 21 risk measures and Article 23 reporting obligations into a structured, binary roadmap. We replace uncertainty with a verifiable audit trail.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="text-indigo-500 w-5 h-5" />
                <span className="text-slate-300">Article 21 Mapped</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="text-indigo-500 w-5 h-5" />
                <span className="text-slate-300">Gap Analysis</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="text-indigo-500 w-5 h-5" />
                <span className="text-slate-300">Executive Reporting</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="text-indigo-500 w-5 h-5" />
                <span className="text-slate-300">Supply Chain Check</span>
              </div>
            </div>
          </div>

          {/* Abstract UI representation */}
          <div className="relative">
            <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl blur opacity-20"></div>
            <div className="relative bg-slate-900 border border-white/10 rounded-xl p-8 shadow-2xl">
              <div className="flex items-center justify-between mb-8 border-b border-white/5 pb-4">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/50"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/50"></div>
                </div>
                <div className="text-xs text-slate-500 font-mono">CONFIDENTIAL // NIS2-REPORT-Q4</div>
              </div>
              <div className="space-y-4">
                <div className="h-2 bg-slate-800 rounded w-3/4"></div>
                <div className="h-2 bg-slate-800 rounded w-1/2"></div>
                <div className="h-2 bg-slate-800 rounded w-5/6"></div>
                <div className="mt-6 p-4 bg-indigo-500/10 border border-indigo-500/20 rounded text-sm text-indigo-300">
                  <span className="font-bold block mb-1">Gap Detected:</span>
                  Supply chain security policies (Art. 21.2.d) require immediate review.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="px-6 py-24 bg-slate-900/50 border-t border-white/5">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-semibold mb-4">Enterprise-Grade Compliance</h2>
            <p className="text-slate-400">Everything you need to demonstrate due diligence.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <FeatureCard
              icon={<ShieldCheck className="w-8 h-8 text-indigo-400" />}
              title="Automated Assessment"
              description="Algorithmic evaluation of your current security posture against NIS2 Articles 20, 21, and 23."
            />
            <FeatureCard
              icon={<FileText className="w-8 h-8 text-indigo-400" />}
              title="Board-Ready Reports"
              description="Generate PDF reports designed for C-level executives and auditors, highlighting liability exposure."
            />
            <FeatureCard
              icon={<Activity className="w-8 h-8 text-indigo-400" />}
              title="Remediation Roadmap"
              description="Don't just see the problems. Get a prioritized, step-by-step action plan for your IT team."
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-indigo-600/5"></div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-4xl font-bold mb-6 tracking-tight">Ready to validate your compliance?</h2>
          <p className="text-slate-400 text-lg mb-10 max-w-2xl mx-auto">
            Join other forward-thinking Swedish entities. Secure your operations and protect your management from liability.
          </p>
          <a
            href="/assessment"
            className="inline-flex items-center justify-center bg-white text-slate-950 font-semibold px-8 py-4 rounded-lg hover:bg-slate-200 transition-colors shadow-xl"
          >
            Begin Free Self-Assessment
          </a>
        </div>
      </section>

      <Footer />
    </main>
  );
}

// Sub-component for Feature Cards to keep code clean
function FeatureCard({ icon, title, description }: FeatureCardProps) {
  return (
    <div className="group p-8 bg-slate-950 border border-white/5 hover:border-indigo-500/30 transition-all duration-300 rounded-xl relative overflow-hidden">
      <div className="absolute top-0 right-0 p-3 opacity-0 group-hover:opacity-100 transition-opacity">
        <ArrowRight className="w-5 h-5 text-indigo-500 -rotate-45" />
      </div>
      <div className="mb-6 bg-slate-900 w-14 h-14 rounded-lg flex items-center justify-center border border-white/5 group-hover:border-indigo-500/20 transition-colors">
        {icon}
      </div>
      <h3 className="text-xl font-semibold mb-3 text-slate-100">{title}</h3>
      <p className="text-slate-400 leading-relaxed text-sm">
        {description}
      </p>
    </div>
  );
}