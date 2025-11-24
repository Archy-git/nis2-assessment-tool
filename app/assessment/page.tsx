"use client";

import React, { useState, useEffect } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  ShieldAlert,
  FileDown,
  Loader2,
  Fingerprint,
  Copy,
  Check,
  Building2,
  Mail,
  Bot,
  Sparkles,
  Database,
  Lock
} from 'lucide-react';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { questions as QUESTIONS } from '../lib/questions';

// --- Type Definitions ---
interface ContactInfo {
  email: string;
  company: string;
}

interface ApiError {
  message: string;
}

// --- Main Component ---

export default function AssessmentPage() {
  const modules = Array.from(new Set(QUESTIONS.map((q) => q.module)));
  const [currentModuleIndex, setCurrentModuleIndex] = useState(0);
  // FIX: Explicitly type answers to allow string keys and values (Record<string, string> is slightly safer than just string)
  const [answers, setAnswers] = useState<Record<string, string>>({});

  // View States: 'assessment' -> 'gate' -> 'dashboard'
  const [viewState, setViewState] = useState('assessment');
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);

  // Lead Generation Data
  // FIX: Use the ContactInfo interface
  const [contactInfo, setContactInfo] = useState<ContactInfo>({ email: '', company: '' });

  // Hash & Crypto
  // FIX: Explicitly type reportHash to be string OR null
  const [reportHash, setReportHash] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  // AI & API
  const [apiKey, setApiKey] = useState('');
  // FIX: Explicitly type aiAnalysis to be string OR null
  const [aiAnalysis, setAiAnalysis] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const currentModule = modules[currentModuleIndex];
  const moduleQuestions = QUESTIONS.filter((q) => q.module === currentModule);
  const progressPercentage = ((currentModuleIndex) / modules.length) * 100;

  // --- Hash Generation Effect ---
  useEffect(() => {
    if (viewState === 'dashboard' && !reportHash) {
      const generateHash = async () => {
        const timestamp = new Date().toISOString().split('T')[0];
        const dataString = JSON.stringify({ answers, contact: contactInfo, date: timestamp });
        const msgBuffer = new TextEncoder().encode(dataString);
        const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer);
        const hashArray = Array.from(new Uint8Array(hashBuffer));
        const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
        setReportHash(hashHex);
      };
      generateHash();
    }
  }, [viewState, answers, contactInfo, reportHash]);

  // --- Navigation & Logic ---

  // FIX: Add explicit types to parameters 'id' and 'value'
  const handleChange = (id: string, value: string) => {
    setAnswers((prev) => ({ ...prev, [id]: value }));
  };

  // FIX: Add explicit types to parameters 'field' (keyof ContactInfo) and 'value'
  const handleContactChange = (field: keyof ContactInfo, value: string) => {
    setContactInfo(prev => ({ ...prev, [field]: value }));
  };

  const nextModule = () => {
    if (currentModuleIndex < modules.length - 1) {
      setCurrentModuleIndex(currentModuleIndex + 1);
      window.scrollTo(0, 0);
    } else {
      setViewState('gate');
      window.scrollTo(0, 0);
    }
  };

  const prevModule = () => {
    if (currentModuleIndex > 0) {
      setCurrentModuleIndex(currentModuleIndex - 1);
      window.scrollTo(0, 0);
    }
  };

  const submitGate = () => {
    if (!contactInfo.email || !contactInfo.company) return;

    const newSubmission = {
      id: crypto.randomUUID(),
      timestamp: new Date().toISOString(),
      company: contactInfo.company,
      email: contactInfo.email,
      answers: answers
    };

    const existingLeads = JSON.parse(localStorage.getItem('nis2_leads') || '[]');
    existingLeads.push(newSubmission);
    localStorage.setItem('nis2_leads', JSON.stringify(existingLeads));

    setViewState('dashboard');
    window.scrollTo(0, 0);
  };

  const downloadLeadsDatabase = () => {
    const existingLeads = localStorage.getItem('nis2_leads') || '[]';
    const blob = new Blob([existingLeads], { type: "application/json" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "nis2_leads_database.json";
    link.click();
  };

  const copyHash = () => {
    if (reportHash) {
      navigator.clipboard.writeText(reportHash);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  // --- Scoring Helpers ---
  const calculateScores = () => {
    return modules.map((mod) => {
      const modQuestions = QUESTIONS.filter((q) => q.module === mod);
      const answered = modQuestions.filter((q) => answers[q.id]);
      let score = 0;
      answered.forEach(q => {
        const val = answers[q.id];
        if (val === "Yes" || val.includes("Essential") || val.includes("Important")) score++;
      });
      return { module: mod, score, max: modQuestions.length };
    });
  };

  const getNonCompliantQuestions = () => {
    return QUESTIONS.filter(q => {
      const val = answers[q.id];
      // FIX: Use optional chaining to check q.options before accessing its methods
      if (q.options?.includes("Yes") && val === "No") return true;
      return false;
    });
  };

  // --- OpenAI Logic ---
  const generateAiAnalysis = async () => {
    if (!apiKey) {
      alert("Please enter an OpenAI API Key to use this feature.");
      return;
    }

    setIsAnalyzing(true);
    const nonCompliant = getNonCompliantQuestions();

    const prompt = `
      You are an expert EU Cybersecurity Compliance Officer specializing in NIS2.
      
      Analyze the following non-compliant areas for the company "${contactInfo.company}":
      ${JSON.stringify(nonCompliant.map(q => ({ question: q.question, reference: q.nis2_reference })))}
      
      Provide a concise, executive summary of the risks and 3 prioritized, actionable technical steps to remediate these specific gaps.
      Format the response in simple HTML (using <h3>, <p>, <ul>, <li> tags only) so it can be rendered safely.
    `;

    try {
      const response = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          messages: [{ role: "user", content: prompt }],
          temperature: 0.7
        })
      });

      const data = await response.json();
      if (data.error) throw new Error(data.error.message);

      setAiAnalysis(data.choices[0].message.content);
    } catch (error) {
      console.error(error);
      // FIX: Assert the 'error' is of type ApiError (or simply 'any') to access message, and use backticks for interpolation
      setAiAnalysis(`<p class="text-red-400">Error generating analysis: ${(error as ApiError).message}</p>`);
    } finally {
      setIsAnalyzing(false);
    }
  };

  // --- PDF Generation Logic ---
  const generatePDF = async () => {
    setIsGeneratingPdf(true);
    const moduleScores = calculateScores();
    const nonCompliant = getNonCompliantQuestions();
    const totalScore = moduleScores.reduce((acc, curr) => acc + curr.score, 0);
    const totalMax = moduleScores.reduce((acc, curr) => acc + curr.max, 0);
    const totalPercent = Math.round((totalScore / totalMax) * 100);
    const finalHash = reportHash || "GENERATING...";
    const shortHash = `${finalHash.substring(0, 8)}...${finalHash.substring(finalHash.length - 8)}`;

    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.width;
    const pageHeight = doc.internal.pageSize.height;

    // Header
    doc.setFillColor(30, 41, 59);
    doc.rect(0, 0, pageWidth, 40, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(24);
    doc.setFont("helvetica", "bold");
    doc.text("NIS2Ready", 20, 20);
    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(99, 102, 241);
    doc.text("Compliance Audit Report", 20, 30);
    doc.setTextColor(200, 200, 200);
    doc.text(`Prepared for: ${contactInfo.company}`, pageWidth - 20, 20, { align: 'right' });
    doc.text(`ID: ${shortHash}`, pageWidth - 20, 30, { align: 'right' });

    // Summary
    let yPos = 60;
    doc.setTextColor(0, 0, 0);
    doc.setFontSize(16);
    doc.setFont("helvetica", "bold");
    doc.text("Executive Summary", 20, yPos);
    yPos += 15;
    doc.setFontSize(12);
    doc.setFont("helvetica", "normal");
    doc.text(`Overall Readiness Score: ${totalPercent}%`, 20, yPos);
    yPos += 5;
    doc.setFillColor(226, 232, 240);
    doc.roundedRect(20, yPos, 170, 4, 1, 1, 'F');
    const overallColor = totalPercent >= 80 ? [16, 185, 129] : totalPercent >= 50 ? [234, 179, 8] : [239, 68, 68];
    // FIX: Use 'as any' to allow spread argument in setFillColor due to library type conflict
    (doc as any).setFillColor(...overallColor);
    doc.roundedRect(20, yPos, (170 * (totalPercent / 100)), 4, 1, 1, 'F');

    // Modules
    yPos += 20;
    doc.setFontSize(14);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(0, 0, 0);
    doc.text("Module Performance", 20, yPos);
    yPos += 10;
    moduleScores.forEach((m) => {
      const pct = m.max > 0 ? (m.score / m.max) * 100 : 0;
      doc.setFontSize(10);
      doc.setFont("helvetica", "normal");
      doc.text(m.module, 20, yPos);
      doc.text(`${Math.round(pct)}%`, 180, yPos);
      yPos += 2;
      doc.setFillColor(226, 232, 240);
      doc.rect(20, yPos, 160, 2, 'F');
      doc.setFillColor(99, 102, 241);
      doc.rect(20, yPos, (160 * (pct / 100)), 2, 'F');
      yPos += 10;
    });

    // Table
    yPos += 10;
    doc.setFontSize(14);
    doc.setFont("helvetica", "bold");
    doc.text("Remediation Plan", 20, yPos);
    yPos += 5;
    const tableData = nonCompliant.map(q => [q.nis2_reference, q.question, "High Priority"]);
    autoTable(doc, {
      startY: yPos,
      head: [['Reference', 'Non-Compliant Control', 'Urgency']],
      body: tableData,
      headStyles: { fillColor: [99, 102, 241], textColor: 255 },
      styles: { fontSize: 9, cellPadding: 3 },
      columnStyles: { 0: { cellWidth: 30 }, 1: { cellWidth: 'auto' }, 2: { cellWidth: 30, fontStyle: 'bold', textColor: [239, 68, 68] } },
      margin: { top: 20 },
    });

    // Footer
    // FIX: Use 'as any' for getNumberOfPages due to library type conflict
    const pageCount = (doc.internal as any).getNumberOfPages();
    for (let i = 1; i <= pageCount; i++) {
      doc.setPage(i);
      doc.setFontSize(8);
      doc.setTextColor(150);
      doc.text(`Integrity Hash: ${finalHash}`, 105, pageHeight - 10, { align: 'center' });
      doc.text(`Page ${i} of ${pageCount}`, 20, pageHeight - 10);
    }

    doc.save(`NIS2-Report-${contactInfo.company.replace(/\s+/g, '-')}.pdf`);
    setIsGeneratingPdf(false);
  };

  // --- RENDER: EMAIL GATE ---
  if (viewState === 'gate') {
    return (
      <main className="min-h-screen bg-slate-950 text-slate-50 font-sans selection:bg-indigo-500/30 flex items-center justify-center p-6 relative">
        <div className="fixed inset-0 z-0 pointer-events-none">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        </div>

        <div className="max-w-md w-full bg-slate-900 border border-white/10 rounded-xl p-8 shadow-2xl relative z-10">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-indigo-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Lock className="w-8 h-8 text-indigo-500" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">Analysis Complete</h2>
            <p className="text-slate-400">Please provide your details to unlock your dashboard and generate your signed compliance certificate.</p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">Company Name</label>
              <div className="relative">
                <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input
                  type="text"
                  value={contactInfo.company}
                  onChange={(e) => handleContactChange('company', e.target.value)}
                  className="w-full bg-slate-950 border border-white/10 rounded-lg py-3 pl-10 pr-4 text-white focus:outline-none focus:border-indigo-500 transition-colors"
                  placeholder="Acme Corp AB"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">Business Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input
                  type="email"
                  value={contactInfo.email}
                  onChange={(e) => handleContactChange('email', e.target.value)}
                  className="w-full bg-slate-950 border border-white/10 rounded-lg py-3 pl-10 pr-4 text-white focus:outline-none focus:border-indigo-500 transition-colors"
                  placeholder="security@acme.se"
                />
              </div>
            </div>

            <button
              onClick={submitGate}
              disabled={!contactInfo.company || !contactInfo.email}
              className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-3.5 rounded-lg transition-all shadow-lg shadow-indigo-500/20 mt-4 flex items-center justify-center gap-2"
            >
              Unlock Results
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </main>
    );
  }

  // --- RENDER: DASHBOARD (GRID LAYOUT FOR 16:9) ---
  if (viewState === 'dashboard') {
    const moduleScores = calculateScores();
    const nonCompliant = getNonCompliantQuestions();
    const totalScore = moduleScores.reduce((acc, curr) => acc + curr.score, 0);
    const totalMax = moduleScores.reduce((acc, curr) => acc + curr.max, 0);
    const totalPercent = Math.round((totalScore / totalMax) * 100);

    return (
      <main className="min-h-screen bg-slate-950 text-slate-50 font-sans selection:bg-indigo-500/30 overflow-x-hidden">
        {/* Background Grid */}
        <div className="fixed inset-0 z-0 pointer-events-none">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        </div>

        <nav className="border-b border-white/10 bg-slate-950 sticky top-0 z-50">
          <div className="w-full max-w-[1600px] mx-auto px-6 h-16 flex items-center justify-between">
            <div className="font-bold text-xl tracking-tight text-white">NIS2<span className="text-indigo-500">Ready</span></div>
            <button onClick={() => window.location.reload()} className="text-sm text-slate-400 hover:text-white">Exit</button>
          </div>
        </nav>

        {/* 16:9 CONTAINER */}
        <div className="w-full max-w-[1600px] mx-auto px-6 pt-8 pb-12 relative z-10">

          {/* Header Row */}
          <div className="flex justify-between items-end mb-8 border-b border-white/5 pb-4">
            <div>
              <h1 className="text-3xl font-semibold text-white mb-1">Compliance Dashboard</h1>
              <p className="text-slate-400 flex items-center gap-2">
                <Building2 className="w-4 h-4" /> {contactInfo.company}
              </p>
            </div>
            <div className="text-right">
              <p className="text-xs text-slate-500 uppercase tracking-widest font-semibold mb-1">Report Date</p>
              <p className="text-white font-mono">{new Date().toLocaleDateString()}</p>
            </div>
          </div>

          {/* MAIN GRID LAYOUT: 3 Columns for Wide Screens */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

            {/* COLUMN 1: METRICS & FINGERPRINT */}
            <div className="flex flex-col gap-6">
              {/* Score Card */}
              <div className="bg-slate-900 border border-white/10 rounded-xl p-6">
                <h2 className="text-sm font-medium text-slate-400 uppercase tracking-wider mb-4">Readiness Score</h2>
                <div className="relative pt-2 mb-6">
                  <div className="overflow-hidden h-6 mb-2 text-xs flex rounded bg-slate-800">
                    <div style={{ width: `${totalPercent}%` }} className={`shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center ${totalPercent >= 80 ? 'bg-emerald-500' : totalPercent >= 50 ? 'bg-yellow-500' : 'bg-red-500'}`}></div>
                  </div>
                  <div className="flex justify-between items-end">
                    <span className="text-4xl font-bold text-white">{totalPercent}%</span>
                    <span className="text-sm text-slate-400">Total Completion</span>
                  </div>
                </div>
              </div>

              {/* Gaps Card */}
              <div className="bg-slate-900 border border-white/10 rounded-xl p-6 flex items-center justify-between">
                <div>
                  <h2 className="text-sm font-medium text-slate-400 uppercase tracking-wider mb-1">Compliance Gaps</h2>
                  <div className="text-3xl font-bold text-white">{nonCompliant.length}</div>
                </div>
                <div className="bg-slate-800 p-3 rounded-full">
                  <ShieldAlert className={`w-8 h-8 ${nonCompliant.length > 0 ? 'text-red-500' : 'text-emerald-500'}`} />
                </div>
              </div>

              {/* Fingerprint Card */}
              <div className="bg-slate-900/50 border border-dashed border-indigo-500/30 rounded-xl p-6 flex-grow flex flex-col justify-center">
                <div className="flex items-center gap-3 mb-4">
                  <Fingerprint className="w-5 h-5 text-indigo-400" />
                  <h3 className="text-white font-medium">Digital Signature</h3>
                </div>
                <code className="block w-full bg-slate-950 border border-white/10 rounded p-3 text-xs text-indigo-300 font-mono break-all mb-3">
                  {reportHash || "Generating..."}
                </code>
                <button onClick={copyHash} className="text-xs flex items-center gap-2 text-slate-400 hover:text-white transition-colors">
                  {copied ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
                  Copy Verification Hash
                </button>
              </div>
            </div>

            {/* COLUMN 2: MODULE BREAKDOWN */}
            <div className="bg-slate-900 border border-white/10 rounded-xl p-6 flex flex-col h-full">
              <h2 className="text-lg font-semibold text-white mb-6 sticky top-0 bg-slate-900 z-10">Module Performance</h2>
              <div className="space-y-5 overflow-y-auto pr-2 custom-scrollbar flex-grow max-h-[500px] lg:max-h-none">
                {moduleScores.map((m) => {
                  const percentage = m.max > 0 ? (m.score / m.max) * 100 : 0;
                  const barColor = percentage >= 80 ? "bg-emerald-500" : percentage >= 50 ? "bg-yellow-500" : "bg-red-500";
                  return (
                    <div key={m.module}>
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-sm font-medium text-slate-300 truncate pr-4">{m.module}</span>
                        <span className="text-xs font-mono font-bold text-slate-500">{Math.round(percentage)}%</span>
                      </div>
                      <div className="w-full h-1.5 bg-slate-800 rounded-full">
                        <div className={`h-1.5 rounded-full ${barColor}`} style={{ width: `${percentage}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* COLUMN 3: AI & ACTIONS */}
            <div className="flex flex-col gap-6">
              {/* AI Section */}
              <div className="bg-indigo-950/20 border border-indigo-500/20 rounded-xl p-6 flex-grow relative overflow-hidden flex flex-col">
                <div className="absolute top-0 right-0 p-3 opacity-10 pointer-events-none">
                  <Bot className="w-24 h-24" />
                </div>
                <div className="flex items-center gap-2 mb-4 relative z-10">
                  <Sparkles className="w-5 h-5 text-indigo-400" />
                  <h2 className="text-lg font-semibold text-white">AI Consultant</h2>
                </div>

                {!aiAnalysis ? (
                  <div className="relative z-10 flex flex-col gap-3">
                    <p className="text-sm text-slate-300">
                      Generate an executive summary and remediation steps using GPT-4o.
                    </p>
                    <input
                      type="password"
                      placeholder="OpenAI API Key (sk-...)"
                      value={apiKey}
                      onChange={(e) => setApiKey(e.target.value)}
                      className="bg-slate-950 border border-white/10 rounded px-3 py-2 text-white text-xs focus:border-indigo-500 outline-none w-full"
                    />
                    <button
                      onClick={generateAiAnalysis}
                      disabled={isAnalyzing}
                      className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white text-sm font-medium px-4 py-2 rounded transition-colors flex items-center justify-center gap-2"
                    >
                      {isAnalyzing ? <Loader2 className="w-3 h-3 animate-spin" /> : <Bot className="w-3 h-3" />}
                      {isAnalyzing ? "Thinking..." : "Generate Analysis"}
                    </button>
                  </div>
                ) : (
                  <div className="flex-grow flex flex-col relative z-10">
                    <div className="prose prose-invert prose-sm max-w-none text-slate-300 overflow-y-auto max-h-[300px] custom-scrollbar pr-2 text-xs">
                      <div dangerouslySetInnerHTML={{ __html: aiAnalysis }} />
                    </div>
                    <button onClick={() => setAiAnalysis(null)} className="mt-2 text-xs text-indigo-400 hover:text-indigo-300 text-left">
                      Reset
                    </button>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="grid gap-3">
                <button
                  onClick={generatePDF}
                  disabled={isGeneratingPdf}
                  className="w-full flex items-center justify-center gap-2 bg-white text-slate-950 hover:bg-slate-200 font-semibold px-4 py-3 rounded-lg transition-all shadow-xl disabled:opacity-50 text-sm"
                >
                  {isGeneratingPdf ? <Loader2 className="w-4 h-4 animate-spin" /> : <FileDown className="w-4 h-4" />}
                  {isGeneratingPdf ? "Signing..." : "Download Signed Report"}
                </button>

                <button
                  onClick={downloadLeadsDatabase}
                  className="w-full border border-white/10 text-slate-400 hover:bg-white/5 text-xs py-2 rounded-lg flex items-center justify-center gap-2 transition-colors"
                >
                  <Database className="w-3 h-3" />
                  DB Export
                </button>
              </div>
            </div>

          </div>
        </div>
      </main>
    );
  }

  // --- RENDER: ASSESSMENT FORM ---
  return (
    <main className="min-h-screen bg-slate-950 text-slate-50 font-sans selection:bg-indigo-500/30">
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      </div>

      <nav className="fixed top-0 w-full z-50 border-b border-white/10 bg-slate-950/80 backdrop-blur-md">
        <div className="max-w-4xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="font-bold text-xl tracking-tight text-white">NIS2<span className="text-indigo-500">Ready</span></div>
          <div className="text-xs font-mono text-slate-500">ASSESSMENT_MODE_ACTIVE</div>
        </div>
      </nav>

      <div className="max-w-3xl mx-auto px-6 pt-32 pb-24 relative z-10">
        <div className="mb-10">
          <div className="flex justify-between text-sm font-medium text-slate-400 mb-2">
            <span>Module {currentModuleIndex + 1} of {modules.length}</span>
            <span>{Math.round(progressPercentage)}% Complete</span>
          </div>
          <div className="w-full bg-slate-800 rounded-full h-2">
            <div
              className="bg-indigo-500 h-2 rounded-full transition-all duration-500 ease-out"
              style={{ width: `${((currentModuleIndex + 1) / modules.length) * 100}%` }}
            ></div>
          </div>
        </div>

        <div className="bg-slate-900 border border-white/10 rounded-xl p-8 shadow-2xl">
          <div className="flex items-center gap-3 mb-8 border-b border-white/5 pb-6">
            <div className="bg-indigo-500/10 p-2 rounded-lg">
              <CheckCircle2 className="w-6 h-6 text-indigo-500" />
            </div>
            <h2 className="text-2xl font-semibold text-white">{currentModule}</h2>
          </div>

          <div className="space-y-8">
            {moduleQuestions.map((q) => (
              <div key={q.id} className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                <label className="block font-medium text-slate-200 mb-3 leading-relaxed">{q.question}</label>
                {q.type === "select" && (
                  <div className="relative">
                    <select
                      className="w-full appearance-none bg-slate-950 border border-white/10 text-white rounded-lg p-4 pr-8 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all cursor-pointer hover:border-white/20"
                      // FIX: The value should match the expected type (string)
                      value={answers[q.id] || ""}
                      onChange={(e) => handleChange(q.id, e.target.value)}
                    >
                      <option value="" disabled>Select an option...</option>
                      {/* FIX: Use optional chaining here just to be safe, although question structure implies existence */}
                      {q.options?.map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500">
                      <ChevronRight className="w-4 h-4 rotate-90" />
                    </div>
                  </div>
                )}
                <div className="mt-2 text-xs text-slate-500 font-mono">Reference: {q.nis2_reference}</div>
              </div>
            ))}
          </div>

          <div className="mt-12 pt-8 border-t border-white/5 flex justify-between items-center">
            <button
              onClick={prevModule}
              disabled={currentModuleIndex === 0}
              className={`flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-medium transition-colors ${currentModuleIndex === 0 ? 'text-slate-600 cursor-not-allowed' : 'text-slate-300 hover:text-white hover:bg-white/5'
                }`}
            >
              <ChevronLeft className="w-4 h-4" />
              Previous
            </button>
            <button
              onClick={nextModule}
              className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white font-medium px-8 py-3 rounded-lg transition-all shadow-[0_0_15px_-3px_rgba(79,70,229,0.4)]"
            >
              {currentModuleIndex === modules.length - 1 ? "Complete Assessment" : "Next Module"}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}