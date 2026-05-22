import React, { useState, useEffect } from "react";
import { CurrencyCode, HistoricalScan } from "./types";
import { SAMPLES } from "./data/samples";
import InteractiveBanknoteExaminer from "./components/InteractiveBanknoteExaminer";
import SerialNumberDecoder from "./components/SerialNumberDecoder";
import AIScanner from "./components/AIScanner";
import SOPGuides from "./components/SOPGuides";
import UVScanner from "./components/UVScanner";

// Lucide Icons
import { 
  ShieldAlert, 
  FileText, 
  TrendingUp, 
  CheckCircle, 
  BookOpen, 
  ScanLine, 
  Binary, 
  Activity, 
  Trash2, 
  AlertTriangle, 
  Award,
  BookMarked,
  Zap
} from "lucide-react";

const INITIAL_LOGS: HistoricalScan[] = [
  {
    id: "log-1",
    timestamp: "11:45 AM",
    image: SAMPLES.genuine_100.data,
    currency: "USD",
    denomination: "100",
    serialNumber: "LF57891234F",
    riskLevel: "LOW",
    confidence: 97,
    summary: "Visual alignment pass. The portrait, border scrolls, and circular Federal Reserve stamps perfectly conform to standard Series 2013 printing boundaries. No structural anomalies seen.",
    isValidatedByUser: true
  },
  {
    id: "log-2",
    timestamp: "10:12 AM",
    image: SAMPLES.photocopy_50.data,
    currency: "EUR",
    denomination: "50",
    serialNumber: "UE9999999999",
    riskLevel: "HIGH",
    confidence: 84,
    summary: "High visual counterfeit trace. Flat printing layout resembles household Inkjet printouts, lacking signature offset intaglio engraving. Hologram fails active reflective requirements.",
    isValidatedByUser: false
  }
];

export default function App() {
  const [activeTab, setActiveTab] = useState<"scan" | "uv" | "exam" | "serial" | "sop">("scan");
  const [selectedCurrency, setSelectedCurrency] = useState<CurrencyCode>("USD");
  const [history, setHistory] = useState<HistoricalScan[]>([]);

  // Load history from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("counterfeit_scan_logs");
    if (saved) {
      try {
        setHistory(JSON.parse(saved));
      } catch (e) {
        setHistory(INITIAL_LOGS);
      }
    } else {
      setHistory(INITIAL_LOGS);
      localStorage.setItem("counterfeit_scan_logs", JSON.stringify(INITIAL_LOGS));
    }
  }, []);

  // Save history to storage
  const handleAddHistory = (newScan: HistoricalScan) => {
    const updated = [newScan, ...history];
    setHistory(updated);
    localStorage.setItem("counterfeit_scan_logs", JSON.stringify(updated));
  };

  const clearHistory = () => {
    if (window.confirm("Purge all recorded scan transactions from this device? This action is irreversible.")) {
      setHistory([]);
      localStorage.removeItem("counterfeit_scan_logs");
    }
  };

  const acknowledgeRiskItem = (id: string) => {
    const updated = history.map(item => {
      if (item.id === id) {
        return { ...item, isValidatedByUser: true };
      }
      return item;
    });
    setHistory(updated);
    localStorage.setItem("counterfeit_scan_logs", JSON.stringify(updated));
  };

  // Compute metrics
  const totalAudits = history.length;
  const highRiskCount = history.filter(h => h.riskLevel === "HIGH").length;
  const lowRiskCount = history.filter(h => h.riskLevel === "LOW").length;

  return (
    <div id="counterfeit-detector-root" className="min-h-screen bg-gray-50/50 pb-12 antialiased font-sans text-gray-800 selection:bg-emerald-100">
      
      {/* Top Professional Sticky Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100 px-6 py-4 shadow-3xs">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          
          {/* Logo Title Section */}
          <div className="flex items-center gap-3">
            <div className="bg-emerald-600 p-2.5 rounded-xl text-white shadow-xs">
              <ScanLine size={24} className="stroke-[2.5]" />
            </div>
            <div>
              <h1 className="text-base font-bold text-gray-950 font-sans tracking-tight">
                AuthenticShield Banknote Forensics
              </h1>
              <span className="text-xs text-gray-400 font-medium">
                Business counterfeit visual-calibration, serial decoding, & Gemini AI scan assistant
              </span>
            </div>
          </div>

          {/* Real-time Status Widgets */}
          <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono">
            <div className="bg-emerald-50 text-emerald-800 border border-emerald-100 px-3 py-1.5 rounded-lg flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="font-bold uppercase">Optical Core Calibrated</span>
            </div>
            <div className="bg-blue-50 text-blue-800 border border-blue-100 px-3 py-1.5 rounded-lg flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
              <span className="font-bold uppercase">UV Threads Matrix Mode Active</span>
            </div>
          </div>

        </div>
      </header>

      {/* Main Dashboard Stage Grid */}
      <main className="max-w-7xl mx-auto px-6 mt-8 space-y-6">
        
        {/* Metric Overview Panels */}
        <div id="metrics-overview-bar" className="grid grid-cols-1 md:grid-cols-4 gap-4">
          
          <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-3xs flex items-center gap-4">
            <div className="bg-gray-100 p-3 rounded-xl text-gray-600">
              <Activity size={20} />
            </div>
            <div>
              <span className="block text-[10px] uppercase font-bold text-gray-400 font-mono tracking-wider">Total Audits Conducted</span>
              <span className="text-xl font-extrabold text-gray-900">{totalAudits}</span>
            </div>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-3xs flex items-center gap-4">
            <div className="bg-emerald-50 p-3 rounded-xl text-emerald-800">
              <CheckCircle size={20} />
            </div>
            <div>
              <span className="block text-[10px] uppercase font-bold text-gray-400 font-mono tracking-wider">Low Risk Passes</span>
              <span className="text-xl font-extrabold text-emerald-800">{lowRiskCount}</span>
            </div>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-3xs flex items-center gap-4">
            <div className="bg-rose-50 p-3 rounded-xl text-rose-800">
              <ShieldAlert size={20} className={highRiskCount > 0 ? "animate-pulse" : ""} />
            </div>
            <div>
              <span className="block text-[10px] uppercase font-bold text-gray-400 font-mono tracking-wider">High Risk Alarms</span>
              <span className="text-xl font-extrabold text-rose-800">{highRiskCount}</span>
            </div>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-3xs flex items-center gap-4">
            <div className="bg-amber-50 p-3 rounded-xl text-amber-800">
              <Award size={20} />
            </div>
            <div>
              <span className="block text-[10px] uppercase font-bold text-gray-400 font-mono tracking-wider">Active Certification</span>
              <span className="text-xs font-bold text-amber-800">Level A Forensic Expert Ready</span>
            </div>
          </div>

        </div>

        {/* Dynamic Interactive Tab Controls */}
        <div className="flex border-b border-gray-200 gap-1 overflow-x-auto pb-px">
          <button
            id="tab-scan"
            onClick={() => setActiveTab("scan")}
            className={`py-3 px-4 font-bold text-xs flex items-center gap-2 border-b-2 transition whitespace-nowrap ${
              activeTab === "scan"
                ? "border-emerald-600 text-emerald-800"
                : "border-transparent text-gray-500 hover:text-gray-900 hover:border-gray-200"
            }`}
          >
            <ScanLine size={14} />
            <span>AI Banknote Scanner</span>
          </button>

          <button
            id="tab-uv"
            onClick={() => setActiveTab("uv")}
            className={`py-3 px-4 font-bold text-xs flex items-center gap-2 border-b-2 transition whitespace-nowrap ${
              activeTab === "uv"
                ? "border-emerald-600 text-emerald-800"
                : "border-transparent text-gray-500 hover:text-gray-900 hover:border-gray-200"
            }`}
          >
            <Zap size={14} className="text-indigo-600" />
            <span>UV Flash & Light Scanner</span>
          </button>

          <button
            id="tab-exam"
            onClick={() => setActiveTab("exam")}
            className={`py-3 px-4 font-bold text-xs flex items-center gap-2 border-b-2 transition whitespace-nowrap ${
              activeTab === "exam"
                ? "border-emerald-600 text-emerald-800"
                : "border-transparent text-gray-500 hover:text-gray-900 hover:border-gray-200"
            }`}
          >
            <BookMarked size={14} />
            <span>Tactile Optical Simulator</span>
          </button>

          <button
            id="tab-serial"
            onClick={() => setActiveTab("serial")}
            className={`py-3 px-4 font-bold text-xs flex items-center gap-2 border-b-2 transition whitespace-nowrap ${
              activeTab === "serial"
                ? "border-emerald-600 text-emerald-800"
                : "border-transparent text-gray-500 hover:text-gray-900 hover:border-gray-200"
            }`}
          >
            <Binary size={14} />
            <span>Serial Stamp Decoder</span>
          </button>

          <button
            id="tab-sop"
            onClick={() => setActiveTab("sop")}
            className={`py-3 px-4 font-bold text-xs flex items-center gap-2 border-b-2 transition whitespace-nowrap ${
              activeTab === "sop"
                ? "border-emerald-600 text-emerald-800"
                : "border-transparent text-gray-500 hover:text-gray-900 hover:border-gray-200"
            }`}
          >
            <BookOpen size={14} />
            <span>SOP Checklist & Training</span>
          </button>
        </div>

        {/* Tab Content Rendering Container */}
        <div id="active-tab-panel" className="transition-all duration-300">
          {activeTab === "scan" && (
            <AIScanner 
              onAddHistory={handleAddHistory} 
              selectedCurrency={selectedCurrency} 
            />
          )}

          {activeTab === "uv" && (
            <UVScanner 
              onAddHistory={handleAddHistory} 
              selectedCurrency={selectedCurrency} 
            />
          )}

          {activeTab === "exam" && (
            <InteractiveBanknoteExaminer 
              selectedCurrencyCode={selectedCurrency} 
              onSelectCurrency={setSelectedCurrency} 
            />
          )}

          {activeTab === "serial" && (
            <div className="max-w-2xl mx-auto py-4">
              <SerialNumberDecoder />
            </div>
          )}

          {activeTab === "sop" && (
            <SOPGuides />
          )}
        </div>

        {/* Bottom Historical Verification Log Pavements */}
        <div id="historical-scans-registry" className="bg-white rounded-2xl border border-gray-100 p-6 space-y-4 shadow-3xs">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="space-y-0.5">
              <h2 className="text-sm font-bold text-gray-950 flex items-center gap-1.5">
                <FileText size={16} className="text-gray-500" />
                <span>Forensic Scans Registry</span>
              </h2>
              <p className="text-[11px] text-gray-400">
                Audited transaction registers. Stored securely on your localized sandbox storage.
              </p>
            </div>
            
            {history.length > 0 && (
              <button
                id="btn-clear-history"
                onClick={clearHistory}
                className="flex items-center gap-1.5 text-[10px] uppercase font-bold text-rose-600 bg-rose-50 hover:bg-rose-100 border border-rose-200 px-3 py-1.5 rounded-lg transition"
              >
                <Trash2 size={12} />
                <span>Clear Audit Logs</span>
              </button>
            )}
          </div>

          {history.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {history.map((log) => (
                <div 
                  key={log.id} 
                  id={`history-item-${log.id}`}
                  className="bg-gray-50/60 p-4 rounded-xl border border-gray-150/80 hover:border-gray-300 transition-all text-xs flex flex-col justify-between gap-3 font-sans"
                >
                  <div className="space-y-2">
                    <div className="flex justify-between items-start">
                      <div className="space-y-0.5">
                        <span className="text-[9px] font-mono text-gray-400 font-bold uppercase">{log.timestamp}</span>
                        <div className="font-bold text-gray-950">
                          {log.currency} {log.denomination}
                        </div>
                      </div>

                      {/* Pill Badge */}
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-[9px] font-mono font-bold font-sans ${
                        log.riskLevel === "LOW" ? "bg-emerald-50 text-emerald-800 border border-emerald-100" :
                        log.riskLevel === "MEDIUM" ? "bg-amber-50 text-amber-800 border border-amber-100" :
                        "bg-rose-50 text-rose-800 border border-rose-100"
                      }`}>
                        {log.riskLevel} Risk ({log.confidence}%)
                      </span>
                    </div>

                    <p className="text-gray-600 text-[11px] leading-relaxed">
                      {log.summary}
                    </p>

                    <div className="font-mono text-[10px] text-gray-500 block">
                      STAMP SERIAL: <span className="font-bold text-gray-800 uppercase">{log.serialNumber}</span>
                    </div>
                  </div>

                  <div className="flex justify-between items-center bg-white p-2 rounded-lg border border-gray-100 mt-2">
                    <span className="text-[10px] font-bold text-gray-400 uppercase font-mono">Teller Audit</span>
                    {log.isValidatedByUser ? (
                      <span className="text-[10px] font-bold text-emerald-700 flex items-center gap-0.5">
                        <CheckCircle size={12} /> Passed Verified
                      </span>
                    ) : (
                      <button
                        onClick={() => acknowledgeRiskItem(log.id)}
                        className="py-1 px-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded text-[10px] font-bold transition"
                      >
                        Acknowledge and archive
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-10 bg-gray-50 rounded-xl border border-gray-250 border-dashed space-y-1">
              <span className="text-2xl">📭</span>
              <p className="text-xs font-bold text-gray-600">No audits found</p>
              <p className="text-[11px] text-gray-400">Perform a banknote AI scan or log physical parameters above to spawn forensic reports.</p>
            </div>
          )}
        </div>

      </main>

      {/* Footer copyright and security indicators */}
      <footer className="max-w-7xl mx-auto px-6 mt-12 text-center text-[10px] font-mono text-gray-400 space-y-1">
        <div>AUTHENTIC SHIELD SECURE PLATFORM • SYSTEM CODE DA-625B</div>
        <div>Standardized against US Secret Service Note Assessment guidelines, EU Regulation 1338/2001 & BoE polymer schemas.</div>
      </footer>

    </div>
  );
}
