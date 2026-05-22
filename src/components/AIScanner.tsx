import React, { useState, useRef } from "react";
import { ScanResult, CurrencyCode, HistoricalScan } from "../types";
import { Camera, Upload, AlertCircle, RefreshCw, BarChart2, ShieldCheck, HelpCircle, Save, Check, FileCheck, ArrowRight } from "lucide-react";

interface AIScannerProps {
  onAddHistory: (scan: HistoricalScan) => void;
  selectedCurrency: CurrencyCode;
}

// Low-size base64 placeholders representing sample notes for test feedback
// This lets the user test the AI scan pipeline immediately with 1 click in the workspace
import { SAMPLES } from "../data/samples";

export default function AIScanner({ onAddHistory, selectedCurrency }: AIScannerProps) {
  const [imagePrv, setImagePrv] = useState<string | null>(null);
  const [suggestedDenom, setSuggestedDenom] = useState<string>("100");
  const [loading, setLoading] = useState<boolean>(false);
  const [loadingStep, setLoadingStep] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const [scanResult, setScanResult] = useState<ScanResult | null>(null);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Trigger file browser click
  const handleSelectFileClick = () => {
    fileInputRef.current?.click();
  };

  // Convert uploaded file to base64
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const processFile = (file: File) => {
    if (file.size > 12 * 1024 * 1024) {
      setError("File size exceeds 12MB limit. Please upload a web-optimized JPEG or PNG.");
      return;
    }
    setError(null);
    const reader = new FileReader();
    reader.onloadend = () => {
      setImagePrv(reader.result as string);
      setScanResult(null); // Clear previous reports
    };
    reader.readAsDataURL(file);
  };

  // Select a preset sample note to test
  const handleSelectSample = (sampleKey: "genuine_100" | "washed_100" | "photocopy_50") => {
    setError(null);
    setScanResult(null);
    const selectedSample = SAMPLES[sampleKey];
    setImagePrv(selectedSample.data);
    
    // Auto map values
    setSuggestedDenom(selectedSample.denom);
  };

  // Call backend to perform scanning
  const handleAnalyze = async () => {
    if (!imagePrv) return;

    setLoading(true);
    setError(null);
    setScanResult(null);

    const steps = [
      "Compressing and prepping image matrix...",
      "Detecting visual banknote grid boundaries...",
      "Isolating treasury seals and plate serial positions...",
      "Running multi-modal authenticity audit via Gemini...",
      "Constructing final security forensic report card..."
    ];

    // Cycle through steps for realistic progression
    let currentStepIdx = 0;
    setLoadingStep(steps[0]);
    
    const interval = setInterval(() => {
      if (currentStepIdx < steps.length - 1) {
        currentStepIdx++;
        setLoadingStep(steps[currentStepIdx]);
      }
    }, 1100);

    try {
      const response = await fetch("/api/scan-banknote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          image: imagePrv,
          suggestedCurrency: selectedCurrency,
          suggestedDenomination: suggestedDenom
        })
      });

      clearInterval(interval);

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || `Server scanner failed (Status Code: ${response.status})`);
      }

      const result: ScanResult = await response.json();
      setScanResult(result);

      // Automatically log inside historical logs
      const historyItem: HistoricalScan = {
        id: `scan-${Date.now()}`,
        timestamp: new Date().toLocaleTimeString("en-US", { hour: '2-digit', minute: '2-digit' }),
        image: imagePrv,
        currency: result.detectedCurrency,
        denomination: result.detectedDenomination,
        serialNumber: result.detectedSerialNumber,
        riskLevel: result.riskAssessment.level,
        confidence: result.riskAssessment.confidence,
        summary: result.riskAssessment.summary,
        isValidatedByUser: false
      };
      
      onAddHistory(historyItem);

    } catch (err: any) {
      clearInterval(interval);
      console.error(err);
      setError(err.message || "An error occurred connecting to the forensic analysis servers.");
    } finally {
      setLoading(false);
    }
  };

  // Drag-and-drop gesture states
  const [dragActive, setDragActive] = useState(false);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  return (
    <div id="ai-scanner-container" className="grid grid-cols-1 lg:grid-cols-12 gap-6 font-sans">
      
      {/* Upload/Capture & Pre-setup Stage */}
      <div className="lg:col-span-5 space-y-4">
        <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-xs space-y-4">
          <div className="flex items-center gap-2">
            <div className="bg-emerald-100 p-2 rounded-lg text-emerald-800">
              <Camera size={18} />
            </div>
            <div>
              <h2 className="text-sm font-bold text-gray-950">Banknote Camera Check</h2>
              <p className="text-[11px] text-gray-400">Scan physical notes under light to spot plate alignments</p>
            </div>
          </div>

          {/* Test Samples ground controls */}
          <div className="bg-gray-50 p-3 rounded-xl border border-gray-100 space-y-2">
            <span className="block text-[10px] uppercase font-bold text-gray-400 font-mono tracking-wider">
              Instant Workspace Test Presets:
            </span>
            <div className="grid grid-cols-3 gap-1.5">
              <button
                onClick={() => handleSelectSample("genuine_100")}
                className="py-1 px-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 rounded text-[10px] font-bold border border-emerald-200 transition text-center leading-tight"
              >
                Safe $100
              </button>
              <button
                onClick={() => handleSelectSample("washed_100")}
                className="py-1 px-1.5 bg-rose-50 hover:bg-rose-100 text-rose-800 rounded text-[10px] font-bold border border-rose-200 transition text-center leading-tight"
              >
                Suspicious USD (Washed)
              </button>
              <button
                onClick={() => handleSelectSample("photocopy_50")}
                className="py-1 px-1.5 bg-amber-50 hover:bg-amber-100 text-amber-800 rounded text-[10px] font-bold border border-amber-200 transition text-center leading-tight"
              >
                Flat Print EUR
              </button>
            </div>
            <p className="text-[9px] text-gray-400 leading-normal">
              Click any button above to immediately feed a simulated plate photo to Gemini and test model feedback.
            </p>
          </div>

          {/* Sizing constraints and denomination suggestions */}
          <div>
            <label className="block text-[10px] uppercase font-bold text-gray-400 mb-1 font-mono">
              Denomination of Bill being Scanned
            </label>
            <select
              value={suggestedDenom}
              onChange={(e) => setSuggestedDenom(e.target.value)}
              className="w-full text-xs p-2 border border-blue-100 rounded-lg bg-gray-50 focus:outline-none font-semibold text-gray-800 cursor-pointer"
            >
              <option value="100">100 (Denomination value)</option>
              <option value="50">50 (Denomination value)</option>
              <option value="20">20 (Denomination value)</option>
              <option value="10">10 (Denomination value)</option>
            </select>
          </div>

          {/* Interactive Drag Drop Field */}
          <div
            id="drag-drop-dropzone"
            onDragEnter={handleDrag}
            onDragOver={handleDrag}
            onDragLeave={handleDrag}
            onDrop={handleDrop}
            className={`h-48 border-2 border-dashed rounded-xl flex flex-col items-center justify-center p-4 relative overflow-hidden transition ${
              dragActive ? "border-blue-600 bg-blue-50/20" : "border-gray-200 bg-gray-50 hover:bg-gray-100/55"
            }`}
          >
            {imagePrv ? (
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <img
                  src={imagePrv}
                  alt="Bill upload raw preview"
                  className="w-full h-full object-contain filter brightness-95"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute bottom-2 left-2 right-2 flex gap-1.5 bg-black/75 p-1.5 rounded-lg backdrop-blur-xs">
                  <button
                    onClick={handleSelectFileClick}
                    className="flex-1 py-1 rounded bg-white text-gray-950 text-[10px] font-bold text-center transition hover:bg-gray-100"
                  >
                    Change Photo
                  </button>
                  <button
                    onClick={() => setImagePrv(null)}
                    className="px-2 py-1 rounded bg-rose-600 hover:bg-rose-700 text-white text-[10px] font-bold text-center transition"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ) : (
              <div className="text-center space-y-2 pointer-events-none">
                <div className="w-10 h-10 bg-white shadow-xs rounded-full flex items-center justify-center mx-auto text-gray-400">
                  <Upload size={18} />
                </div>
                <div className="text-xs">
                  <span className="font-bold text-emerald-700 hover:underline cursor-pointer" onClick={handleSelectFileClick}>
                    Take Portrait Camera Photo
                  </span>{" "}
                  or drag file here
                </div>
                <span className="block text-[9px] text-gray-400">Supports JPG, PNG formats up to 12MB</span>
              </div>
            )}
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept="image/*"
              capture="environment"
              className="hidden"
            />
          </div>

          <button
            onClick={handleAnalyze}
            disabled={!imagePrv || loading}
            className={`w-full py-2.5 rounded-xl font-bold flex items-center justify-center gap-2 text-xs transition-all ${
              imagePrv && !loading
                ? "bg-emerald-600 hover:bg-emerald-700 text-white shadow-md active:scale-[0.99]"
                : "bg-gray-100 text-gray-400 cursor-not-allowed"
            }`}
          >
            {loading ? (
              <>
                <RefreshCw size={14} className="animate-spin" />
                <span>Running Scans...</span>
              </>
            ) : (
              <>
                <FileCheck size={14} />
                <span>Perform AI Authenticity Scan</span>
              </>
            )}
          </button>
        </div>

        {/* Loading status screen */}
        {loading && (
          <div className="bg-gray-900 border border-gray-800 text-gray-100 rounded-2xl p-4 text-center space-y-3 animate-pulse">
            <div className="w-8 h-8 rounded-full border-2 border-dashed border-emerald-500 animate-spin mx-auto" />
            <div className="space-y-1">
              <span className="text-xs font-bold block text-emerald-400">Analyzing plates via Gemini ...</span>
              <span className="text-[10px] font-mono text-gray-400 block">{loadingStep}</span>
            </div>
          </div>
        )}

        {/* Local Error Block */}
        {error && (
          <div className="bg-rose-50 border border-rose-100 p-4 rounded-2xl text-xs text-rose-955 space-y-2 leading-relaxed">
            <div className="flex items-center gap-1.5 font-bold text-rose-800">
              <AlertCircle size={14} />
              <span>Scanning API Interruption</span>
            </div>
            <p className="font-sans text-gray-650">{error}</p>
            <p className="text-[10px] text-gray-400 font-mono">
              Note: Verify that security tokens on your environment setting has a valid non-empty GEMINI_API_KEY value.
            </p>
          </div>
        )}
      </div>

      {/* Audit Report Result Box */}
      <div className="lg:col-span-7 space-y-4">
        {scanResult ? (
          <div id="ai-scan-complete-panel" className="bg-white rounded-2xl border border-gray-100 p-6 space-y-5 shadow-xs animate-fade-in">
            {/* Header Title with Risk Gauge */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-gray-100 pb-4">
              <div className="space-y-0.5">
                <span className="text-[9px] uppercase font-bold tracking-wider text-gray-400 font-mono">
                  Forensic Report Generated
                </span>
                <h3 className="text-sm font-bold text-gray-950 flex items-center gap-2">
                  <span>Detected: {scanResult.detectedCurrency} {scanResult.detectedDenomination}</span>
                  <span className="text-xs text-gray-400 font-normal">({scanResult.detectedSerialNumber})</span>
                </h3>
              </div>

              {/* Colorful risk state pill */}
              <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full border ${
                scanResult.riskAssessment.level === "LOW"
                  ? "bg-emerald-50 border-emerald-200 text-emerald-800"
                  : scanResult.riskAssessment.level === "MEDIUM"
                  ? "bg-amber-50 border-amber-200 text-amber-800"
                  : "bg-rose-50 border-rose-200 text-rose-800"
              }`}>
                <div className={`w-2 h-2 rounded-full ${
                  scanResult.riskAssessment.level === "LOW" ? "bg-emerald-500" :
                  scanResult.riskAssessment.level === "MEDIUM" ? "bg-amber-500" : "bg-rose-500 animate-ping"
                }`} />
                <span className="text-[10px] font-mono tracking-wider font-bold uppercase">
                  {scanResult.riskAssessment.level} Risk ({scanResult.riskAssessment.confidence}% Match)
                </span>
              </div>
            </div>

            {/* AI observations */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-gray-950 uppercase tracking-wide font-mono">
                AI Forensic Verdict
              </h4>
              <p className="text-xs text-gray-700 leading-relaxed bg-gray-50/65 p-3 rounded-xl border border-gray-100">
                {scanResult.riskAssessment.summary}
              </p>
            </div>

            {/* Warnings Alert list */}
            {scanResult.riskAssessment.warnings && scanResult.riskAssessment.warnings.length > 0 && (
              <div className="bg-rose-50/75 border border-rose-100 rounded-xl p-3.5 space-y-2">
                <span className="flex items-center gap-1 text-[10px] font-bold text-rose-800 uppercase tracking-wide">
                  <AlertCircle size={12} /> Concerns Found:
                </span>
                <ul className="text-xs text-rose-950 list-disc list-inside space-y-1 pl-1">
                  {scanResult.riskAssessment.warnings.map((warn, i) => (
                    <li key={`warn-${i}`}>{warn}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Serial number format audit */}
            <div className="bg-gray-50 rounded-xl p-4 border border-gray-100 space-y-2 font-mono text-xs">
              <span className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                Serial Registry Verification
              </span>
              <div className="flex justify-between border-b border-gray-200/50 pb-2">
                <span className="text-gray-400">Captured Value:</span>
                <span className="font-bold text-gray-800">{scanResult.detectedSerialNumber}</span>
              </div>
              <div className="flex justify-between border-b border-gray-200/50 py-2">
                <span className="text-gray-400">Format Integrity:</span>
                <span className={`font-bold ${scanResult.serialNumberVerification.isValidFormat ? "text-emerald-700" : "text-amber-700"}`}>
                  {scanResult.serialNumberVerification.isValidFormat ? "VALID SCHEMA" : "ANOMALOUS SCHEMA"}
                </span>
              </div>
              <p className="text-[10px] text-gray-500 leading-snug pt-1 font-sans">
                {scanResult.serialNumberVerification.details}
              </p>
            </div>

            {/* Fine plates visual checklist */}
            <div className="space-y-2.5">
              <h4 className="text-xs font-bold text-gray-950 uppercase tracking-wide font-mono">
                Visual Inspection Checklist
              </h4>
              <div className="space-y-2">
                {scanResult.visualChecks.map((v, i) => (
                  <div key={`visual-check-${i}`} className="flex items-start justify-between p-3 rounded-lg border border-gray-50 hover:bg-gray-50 transition text-xs">
                    <div className="space-y-0.5 max-w-[80%]">
                      <div className="font-bold text-gray-900">{v.name}</div>
                      <div className="text-[11px] text-gray-500 leading-snug">{v.details}</div>
                    </div>
                    <span className={`inline-flex px-1.5 py-0.5 rounded text-[8px] font-bold font-mono ${
                      v.status === "PASS" ? "bg-emerald-50 text-emerald-700 border-emerald-100 border" :
                      v.status === "WARNING" ? "bg-rose-50 text-rose-700 border-rose-100 border" :
                      "bg-amber-50 text-amber-700 border-amber-100 border"
                    }`}>
                      {v.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Merchant manual follow-ups */}
            <div className="space-y-3 pt-3 border-t border-gray-150">
              <span className="block text-xs font-bold text-amber-950 bg-amber-50 border border-amber-100 p-2.5 rounded-lg font-sans">
                ⚠️ IMPORTANT: An image scan is a secondary aid. To reach 100% confidence, always execute these standard physical checks right now!
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {scanResult.manualVerificationSteps.map((step, i) => (
                  <div key={`step-${i}`} className="bg-gray-50 p-3 rounded-xl border border-gray-150/70 space-y-1">
                    <span className="block text-[10px] font-bold text-emerald-800 font-mono tracking-wider">
                      CHECK {i + 1}: {step.step}
                    </span>
                    <p className="text-[11px] text-gray-600 leading-normal font-sans">
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        ) : (
          /* Empty / Prompt State Report */
          <div className="bg-gray-50 border border-gray-200 border-dashed rounded-3xl p-10 text-center flex flex-col items-center justify-center min-h-[460px] space-y-4">
            <div className="w-12 h-12 bg-white flex items-center justify-center rounded-2xl shadow-xs text-gray-400">
              <BarChart2 size={24} />
            </div>
            <div className="space-y-1.5">
              <h3 className="text-sm font-bold text-gray-700">Forensic Verifier Sandbox</h3>
              <p className="text-xs text-gray-400 max-w-sm leading-relaxed">
                Take a picture of the currency bill or drop it into the camera container, choose denomination parameters, and press 'Perform AI Authenticity Scan' to verify details against known counterfeiting patterns.
              </p>
            </div>
            
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 max-w-sm text-left flex items-start gap-2 text-xs">
              <ShieldCheck size={16} className="text-amber-800 shrink-0 mt-0.5" />
              <div className="space-y-0.5 text-amber-950 font-sans">
                <span className="font-bold block text-[10px] uppercase font-mono tracking-wider">Local Sandbox Persisted</span>
                <span>Scans are compiled on a sandboxed database and automatically stored in your registry logs for training.</span>
              </div>
            </div>
          </div>
        )}
      </div>

    </div>
  );
}
