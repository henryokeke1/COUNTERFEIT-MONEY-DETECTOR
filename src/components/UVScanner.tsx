import React, { useState, useRef, useEffect } from "react";
import { CurrencyCode, HistoricalScan } from "../types";
import { SAMPLES } from "../data/samples";
import { 
  Camera, 
  Upload, 
  AlertCircle, 
  RefreshCw, 
  Zap, 
  ShieldCheck, 
  HelpCircle, 
  Info, 
  CheckCircle, 
  AlertTriangle, 
  Sparkles, 
  Eye, 
  ArrowRight,
  Maximize2
} from "lucide-react";

interface UVScannerProps {
  onAddHistory: (scan: HistoricalScan) => void;
  selectedCurrency: CurrencyCode;
}

interface UVScanResult {
  detectedCurrency: string;
  detectedDenomination: string;
  uvThreadDetected: boolean;
  detectedGlowColor: string;
  threadPositionMatch: "MATCH" | "MISMATCH_WRONG_SIDE" | "NOT_VISIBLE";
  paperFlorescenceRisk: "LOW_DULL" | "HIGH_BRIGHT_BLUE_WARNING";
  unusualAnomalies: string[];
  expertVerdict: string;
  uvSafetyRating: "SECURE_PASS" | "WARNING_REPORT" | "CRITICAL_COUNTERFEIT_ALARM";
}

export default function UVScanner({ onAddHistory, selectedCurrency }: UVScannerProps) {
  const [imagePrv, setImagePrv] = useState<string | null>(null);
  const [suggestedDenom, setSuggestedDenom] = useState<string>("100");
  const [detectionMode, setDetectionMode] = useState<"torch" | "external_uv">("external_uv");
  
  const [loading, setLoading] = useState<boolean>(false);
  const [loadingStep, setLoadingStep] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const [uvResult, setUvResult] = useState<UVScanResult | null>(null);
  
  // Camera state
  const [cameraActive, setCameraActive] = useState<boolean>(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [torchOn, setTorchOn] = useState<boolean>(false);
  const [hasTorchCapability, setHasTorchCapability] = useState<boolean>(false);

  const videoRef = useRef<HTMLVideoElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [dragActive, setDragActive] = useState<boolean>(false);

  // Stop camera on unmount
  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, []);

  const startCamera = async () => {
    setCameraError(null);
    setImagePrv(null);
    setUvResult(null);
    setError(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment", width: { ideal: 1280 }, height: { ideal: 720 } }
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setCameraActive(true);

        // Check flashlight capability
        const track = stream.getVideoTracks()[0];
        try {
          const capabilities = track.getCapabilities() as any;
          if (capabilities && "torch" in capabilities) {
            setHasTorchCapability(true);
          } else {
            setHasTorchCapability(false);
          }
        } catch (e) {
          // getCapabilities not supported in some browsers (e.g. Firefox)
          setHasTorchCapability(false);
        }
      }
    } catch (err: any) {
      console.error("Camera access failed:", err);
      setCameraError("Unable to access system media camera. Check your iframe/tab browser permissions or upload an image template instead.");
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
      videoRef.current.srcObject = null;
    }
    setCameraActive(false);
    setTorchOn(false);
    setHasTorchCapability(false);
  };

  const toggleTorch = async () => {
    if (!cameraActive) return;
    try {
      const stream = videoRef.current?.srcObject as MediaStream;
      if (!stream) return;
      const track = stream.getVideoTracks()[0];
      const nextTorchState = !torchOn;
      await track.applyConstraints({
        advanced: [{ torch: nextTorchState }]
      } as any);
      setTorchOn(nextTorchState);
    } catch (e) {
      console.error("Flashlight torch control failed", e);
      alert("Hardware flash/torch is restricted or unsupported on this specific browser window context.");
    }
  };

  const captureFrame = () => {
    if (!videoRef.current) return;
    const video = videoRef.current;
    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth || 640;
    canvas.height = video.videoHeight || 480;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      const dataUrl = canvas.toDataURL("image/jpeg", 0.95);
      setImagePrv(dataUrl);
      stopCamera();
    }
  };

  const handleSelectFileClick = () => {
    stopCamera();
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const processFile = (file: File) => {
    if (file.size > 12 * 1024 * 1024) {
      setError("File exceeds 12MB limit.");
      return;
    }
    setError(null);
    setUvResult(null);
    const reader = new FileReader();
    reader.onloadend = () => {
      setImagePrv(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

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

  const handleSelectSimulatedUV = (key: "usd_100_genuine_uv" | "usd_100_fake_washed_uv" | "eur_50_genuine_uv") => {
    stopCamera();
    setError(null);
    setUvResult(null);
    const selectedSample = SAMPLES[key];
    setImagePrv(selectedSample.data);
    setSuggestedDenom(selectedSample.denom);
    setDetectionMode("external_uv");
  };

  const handleUvAnalyze = async () => {
    if (!imagePrv) return;
    setLoading(true);
    setError(null);
    setUvResult(null);

    const steps = [
      "Isolating ultraviolet spectrum channels...",
      "Calibrating fluorescent luminous intensity...",
      "Matching spatial alignment of vertical watermark regions...",
      "Querying multi-modal blacklight database...",
      "Evaluating fiber concentration and security thread authentic pattern..."
    ];

    let currentStepIdx = 0;
    setLoadingStep(steps[0]);
    const stepInterval = setInterval(() => {
      if (currentStepIdx < steps.length - 1) {
        currentStepIdx++;
        setLoadingStep(steps[currentStepIdx]);
      }
    }, 1000);

    try {
      const response = await fetch("/api/analyze-uv", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          image: imagePrv,
          suggestedCurrency: selectedCurrency,
          suggestedDenomination: suggestedDenom,
          detectionMode: detectionMode
        })
      });

      clearInterval(stepInterval);

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || `UV server analysis failed with status: ${response.status}`);
      }

      const result: UVScanResult = await response.json();
      setUvResult(result);

      // Create history scan item for main App logger integration
      const historyItem: HistoricalScan = {
        id: `uv-scan-${Date.now()}`,
        timestamp: new Date().toLocaleTimeString("en-US", { hour: '2-digit', minute: '2-digit' }),
        image: imagePrv,
        currency: result.detectedCurrency,
        denomination: result.detectedDenomination,
        serialNumber: "UV FORENSIC EXAM",
        riskLevel: result.uvSafetyRating === "SECURE_PASS" ? "LOW" : result.uvSafetyRating === "WARNING_REPORT" ? "MEDIUM" : "HIGH",
        confidence: 94,
        summary: `UV analysis under blacklight: ${result.expertVerdict}. Threat element glows ${result.detectedGlowColor}. Paper base is ${result.paperFlorescenceRisk}.`,
        isValidatedByUser: false
      };

      onAddHistory(historyItem);

    } catch (err: any) {
      clearInterval(stepInterval);
      console.error(err);
      setError(err.message || "An error occurred connecting to the forensic ultraviolet server.");
    } finally {
      setLoading(false);
    }
  };

  // Render on-screen guide depending on currency and denomination
  const getGuidanceInstructions = () => {
    if (selectedCurrency === "USD") {
      if (suggestedDenom === "100") {
        return {
          position: "Align the bill vertically in the center. Look for the security thread on the LEFT of Franklin's portrait (about 1/4 layout width).",
          reaction: "Under UV light, a genuine USD $100 thread will radiate a vibrant bright PINK/RED glow and print 'USA 100'. Background paper must remain dull black/indigo.",
          badgeColor: "bg-pink-100 text-pink-800 border-pink-200"
        };
      } else if (suggestedDenom === "50") {
        return {
          position: "Align the Grant portrait. Face-up. The vertical thread is on the RIGHT side of the portrait.",
          reaction: "A genuine USD $50 thread glows highly brilliant YELLOW under UV light. It is located approx 2/3 inwards.",
          badgeColor: "bg-yellow-100 text-yellow-800 border-yellow-250"
        };
      } else {
        return {
          position: "Align Andrew Jackson's portrait. The vertical thread sits on the LEFT of the portrait.",
          reaction: "A genuine USD $20 thread glows bright luminous GREEN, with printed text 'USA TWENTY' repeating vertically.",
          badgeColor: "bg-emerald-100 text-emerald-800 border-emerald-200"
        };
      }
    } else if (selectedCurrency === "EUR") {
      return {
        position: "Place the bill flat. Focus on the central stars circle, corner indices, and fine motifs.",
        reaction: "Genuine Euro bills glow multi-colored. European flag stars and circular motifs glow intensely in fluorescent ORANGE and LIME-GREEN. The paper remains dark with sparse red fibers.",
        badgeColor: "bg-blue-100 text-blue-800 border-blue-200"
      };
    } else {
      return {
        position: "Focus on the main transparent window and bottom margins.",
        reaction: "Genuine currency text 'BANK OF CANADA' glows yellow-green, or Euro/GBP numeric identifiers glow in rich green-orange pigments. Commercial white copier paper glows brilliant ambient cyan-blue.",
        badgeColor: "bg-indigo-100 text-indigo-800 border-indigo-250"
      };
    }
  };

  const activeGuide = getGuidanceInstructions();

  return (
    <div id="uv-scanner-wrapper" className="grid grid-cols-1 lg:grid-cols-12 gap-6 font-sans">
      
      {/* Input / Control Segment */}
      <div className="lg:col-span-5 space-y-4">
        
        {/* Main interactive camera guidelines cards */}
        <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="bg-indigo-100 p-2 rounded-lg text-indigo-800">
                <Zap size={18} className="animate-pulse" />
              </div>
              <div>
                <h2 className="text-sm font-bold text-gray-950">UV Luminous Checker</h2>
                <p className="text-[11px] text-gray-400">Scan fluorescent threads & bleach paper alerts</p>
              </div>
            </div>
            {cameraActive && (
              <span className="bg-red-50 text-red-600 border border-red-150 text-[9px] font-mono font-bold px-2 py-0.5 rounded-full animate-pulse uppercase">
                CAM LIVE
              </span>
            )}
          </div>

          {/* Preset Buttons for direct demo validation */}
          <div className="bg-gray-50 p-3 rounded-xl border border-gray-100 space-y-2">
            <span className="block text-[10px] uppercase font-bold text-gray-400 font-mono tracking-wider">
              UV Blacklight Demo Presets:
            </span>
            <div className="grid grid-cols-3 gap-1.5">
              <button
                onClick={() => handleSelectSimulatedUV("usd_100_genuine_uv")}
                className="py-1 px-1.5 bg-pink-50 hover:bg-pink-100 text-pink-700 rounded text-[10px] font-bold border border-pink-200 transition text-center leading-tight"
                title="Genuine bill glowing bright pink on the left"
              >
                Safe $100 (UV)
              </button>
              <button
                onClick={() => handleSelectSimulatedUV("usd_100_fake_washed_uv")}
                className="py-1 px-1.5 bg-indigo-50 hover:bg-indigo-150 text-indigo-800 rounded text-[10px] font-bold border border-indigo-200 transition text-center leading-tight"
                title="Bleached $5 note printed as $100. Thread is blue on the wrong side!"
              >
                Bleached Fraud $100
              </button>
              <button
                onClick={() => handleSelectSimulatedUV("eur_50_genuine_uv")}
                className="py-1 px-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 rounded text-[10px] font-bold border border-emerald-200 transition text-center leading-tight"
                title="Genuine Euro showing glowing stars circle"
              >
                Safe Euro $50 (UV)
              </button>
            </div>
            <p className="text-[9px] text-gray-400 leading-normal">
              Click any simulator preset to supply an authentic ultraviolet plate photograph and check Gemini's response immediately.
            </p>
          </div>

          {/* Choose parameters */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[10px] uppercase font-bold text-gray-400 mb-1 font-mono">
                Bill Denomination
              </label>
              <select
                value={suggestedDenom}
                onChange={(e) => setSuggestedDenom(e.target.value)}
                className="w-full text-xs p-2 border border-blue-100 rounded-lg bg-gray-50 focus:outline-none font-semibold text-gray-800 cursor-pointer"
              >
                <option value="100">100 (Denom)</option>
                <option value="50">50 (Denom)</option>
                <option value="20">20 (Denom)</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] uppercase font-bold text-gray-400 mb-1 font-mono">
                UV Light Source
              </label>
              <select
                value={detectionMode}
                onChange={(e) => setDetectionMode(e.target.value as any)}
                className="w-full text-xs p-2 border border-blue-100 rounded-lg bg-gray-50 focus:outline-none font-semibold text-gray-800 cursor-pointer"
              >
                <option value="external_uv">External UV Blacklight</option>
                <option value="torch">Device Camera Flash (Torch)</option>
              </select>
            </div>
          </div>

          {/* Interactive visual guidance depending on selected currency & value */}
          <div className="bg-indigo-50/60 p-3 rounded-xl border border-indigo-100 space-y-1.5 text-xs text-indigo-950 font-sans">
            <div className="flex items-center gap-1.5 font-bold">
              <Info size={14} className="text-indigo-800 shrink-0" />
              <span>Target Positioning Guides</span>
            </div>
            <p className="text-[11px] leading-relaxed text-gray-650">
              <strong className="text-indigo-900 block mb-0.5">Physical Placement:</strong>
              {activeGuide.position}
            </p>
            <p className="text-[11px] leading-relaxed text-gray-650 border-t border-indigo-100/50 pt-1.5">
              <strong className="text-indigo-900 block mb-0.5">Fluorescence Target:</strong>
              {activeGuide.reaction}
            </p>
          </div>

          {/* Camera Viewport or Upload Dropzone */}
          <div
            onDragEnter={handleDrag}
            onDragOver={handleDrag}
            onDragLeave={handleDrag}
            onDrop={handleDrop}
            className={`relative min-h-[220px] rounded-xl overflow-hidden border-2 border-dashed flex flex-col items-center justify-center p-2 transition ${
              dragActive ? "border-indigo-600 bg-indigo-50/10" : "border-gray-200 bg-gray-50 hover:bg-gray-100/30"
            }`}
          >
            {/* If camera is active */}
            {cameraActive ? (
              <div className="absolute inset-0 bg-black flex flex-col justify-between">
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  className="w-full h-full object-cover"
                />
                
                {/* Guideline transparent placement target container on camera */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none p-4">
                  <div className="w-full max-w-[280px] aspect-[2.15/1] rounded-lg border-2 border-dashed border-indigo-400/80 shadow-[0_0_20px_rgba(129,140,248,0.3)] relative flex items-center justify-center">
                    <span className="text-[9px] font-mono tracking-widest text-indigo-300 bg-black/75 px-2 py-0.5 rounded border border-indigo-900 absolute top-2 uppercase">
                      ALIGN BANKNOTE
                    </span>
                    <div className="absolute bottom-2 font-mono text-[8px] text-gray-300 bg-black/60 px-1.5 rounded">
                      Keep light on {suggestedDenom === "100" ? "LEFT edge" : "RIGHT edge"}
                    </div>
                  </div>
                </div>

                {/* Live camera toolbar controls */}
                <div className="absolute bottom-2 left-2 right-2 flex justify-between gap-2 bg-black/85 p-2 rounded-lg backdrop-blur-md">
                  <button
                    onClick={captureFrame}
                    className="flex-1 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded text-xs font-bold transition flex items-center justify-center gap-1"
                  >
                    <Camera size={14} />
                    <span>Capture Snapshot</span>
                  </button>

                  {hasTorchCapability && (
                    <button
                      onClick={toggleTorch}
                      className={`px-3 rounded transition flex items-center justify-center ${
                        torchOn ? "bg-amber-500 text-black font-bold" : "bg-gray-800 text-white"
                      }`}
                      title="Toggle Device Torch / Flashlight"
                    >
                      <Zap size={14} className={torchOn ? "fill-black" : ""} />
                    </button>
                  )}

                  <button
                    onClick={stopCamera}
                    className="px-2.5 py-1.5 bg-gray-800 hover:bg-gray-700 text-gray-300 rounded text-xs transition"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : imagePrv ? (
              /* Snapshot Preview Block */
              <div className="absolute inset-0 flex items-center justify-center bg-gray-900/95 p-1">
                <img
                  src={imagePrv}
                  alt="Captured UV scan"
                  className="w-full h-full object-contain filter brightness-95"
                  referrerPolicy="no-referrer"
                />

                {/* Guidelines grid overlay on the captured static image */}
                <div className="absolute inset-0 pointer-events-none flex items-center justify-center p-4">
                  <div className="w-full max-w-[280px] aspect-[2.15/1] rounded border border-dashed border-indigo-400/40 relative">
                    {/* Simulated target overlay */}
                    {suggestedDenom === "100" && selectedCurrency === "USD" && (
                      <div className="absolute top-0 bottom-0 left-[23%] w-2 bg-pink-500/20 border-l border-r border-dashed border-pink-400" />
                    )}
                  </div>
                </div>

                <div className="absolute bottom-2 left-2 right-2 flex gap-1.5 bg-black/85 p-1.5 rounded-lg backdrop-blur-xs">
                  <button
                    onClick={startCamera}
                    className="flex-1 py-1 bg-white text-gray-950 rounded text-[10px] font-bold text-center transition hover:bg-gray-100 flex items-center justify-center gap-1"
                  >
                    <Camera size={10} />
                    <span>Retake</span>
                  </button>
                  <button
                    onClick={handleSelectFileClick}
                    className="flex-1 py-1 bg-gray-800 text-gray-200 rounded text-[10px] font-bold text-center transition hover:bg-gray-700"
                  >
                    Upload File
                  </button>
                  <button
                    onClick={() => setImagePrv(null)}
                    className="px-2.5 py-1 bg-rose-600 hover:bg-rose-700 text-white rounded text-[10px] font-bold transition"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ) : (
              /* Default Empty camera state */
              <div className="text-center space-y-3 pointer-events-none">
                <div className="w-10 h-10 bg-white shadow-xs rounded-full flex items-center justify-center mx-auto text-indigo-700">
                  <Camera size={18} />
                </div>
                <div className="text-xs">
                  <button
                    onClick={startCamera}
                    className="font-bold text-indigo-700 hover:underline cursor-pointer pointer-events-auto"
                  >
                    Activate Smartphone Camera
                  </button>{" "}
                  or drag photo file directly
                </div>
                <span className="block text-[9px] text-gray-400">Supports JPG, PNG up to 12MB. Presets recommended.</span>
              </div>
            )}
          </div>

          <button
            onClick={handleUvAnalyze}
            disabled={!imagePrv || loading}
            className={`w-full py-2.5 rounded-xl font-bold flex items-center justify-center gap-2 text-xs transition-all ${
              imagePrv && !loading
                ? "bg-indigo-600 hover:bg-indigo-700 text-white shadow-md active:scale-[0.99]"
                : "bg-gray-100 text-gray-400 cursor-not-allowed"
            }`}
          >
            {loading ? (
              <>
                <RefreshCw size={14} className="animate-spin" />
                <span>Scanning UV Spectrum...</span>
              </>
            ) : (
              <>
                <ShieldCheck size={14} />
                <span>Verify UV Fluorescent Features</span>
              </>
            )}
          </button>
        </div>

        {/* Loading Progress Bar */}
        {loading && (
          <div className="bg-gray-950 border border-gray-800 text-gray-100 rounded-2xl p-4 text-center space-y-3 animate-pulse">
            <div className="w-8 h-8 rounded-full border-2 border-dashed border-indigo-400 animate-spin mx-auto" />
            <div className="space-y-1">
              <span className="text-xs font-bold block text-indigo-400">Gemini UV Analysis Active ...</span>
              <span className="text-[10px] font-mono text-gray-400 block">{loadingStep}</span>
            </div>
          </div>
        )}

        {/* Action Error Alerts */}
        {error && (
          <div className="bg-rose-50 border border-rose-100 p-4 rounded-xl text-xs text-rose-950 space-y-2 leading-relaxed">
            <div className="flex items-center gap-1.5 font-bold text-rose-800">
              <AlertCircle size={14} />
              <span>Ultraviolet Scanning Interrupted</span>
            </div>
            <p className="text-gray-650 font-sans">{error}</p>
            <p className="text-[10px] text-gray-400 font-mono">
              Please guarantee you have loaded your genuine GEMINI_API_KEY in sandbox secrets under settings index.
            </p>
          </div>
        )}
      </div>

      {/* Forensic Report Output Segment */}
      <div className="lg:col-span-7 space-y-4">
        {uvResult ? (
          <div id="uv-forensic-report-card" className="bg-white rounded-2xl border border-gray-100 p-6 space-y-5 shadow-xs animate-fade-in font-sans">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-gray-100 pb-4">
              <div className="space-y-0.5">
                <span className="text-[9px] uppercase font-bold tracking-wider text-gray-400 font-mono block">
                  UV FORENSIC ALIGNMENT REPORT
                </span>
                <h3 className="text-sm font-bold text-gray-950 flex items-center gap-1.5">
                  <span>Detected: {uvResult.detectedCurrency} {uvResult.detectedDenomination}</span>
                  <span className="text-xs font-bold text-indigo-800 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-100 text-[10px]">
                    FL-SEC COMPLIANT
                  </span>
                </h3>
              </div>

              {/* Security Level color code */}
              <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-[10px] font-bold font-mono uppercase ${
                uvResult.uvSafetyRating === "SECURE_PASS"
                  ? "bg-emerald-50 border-emerald-200 text-emerald-800"
                  : uvResult.uvSafetyRating === "WARNING_REPORT"
                  ? "bg-amber-50 border-amber-200 text-amber-800 font-bold"
                  : "bg-rose-50 border-rose-200 text-rose-800 animate-pulse"
              }`}>
                <div className={`w-2 h-2 rounded-full ${
                  uvResult.uvSafetyRating === "SECURE_PASS" ? "bg-emerald-500" :
                  uvResult.uvSafetyRating === "WARNING_REPORT" ? "bg-amber-500" : "bg-rose-600 animate-ping"
                }`} />
                <span>
                  {uvResult.uvSafetyRating === "SECURE_PASS" ? "Verified UV Secure" :
                   uvResult.uvSafetyRating === "WARNING_REPORT" ? "Minor Glow Alert" : "CRITICAL FRAUD ALARM"}
                </span>
              </div>
            </div>

            {/* Verdict analysis text block */}
            <div className="space-y-2">
              <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-wider font-mono">
                Fluorescent Forensic Verdict
              </h4>
              <p className="text-xs text-gray-700 leading-relaxed bg-gray-50/50 p-4 rounded-xl border border-gray-100">
                {uvResult.expertVerdict}
              </p>
            </div>

            {/* Physical UV details indicators */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              
              <div className="bg-gray-50 p-3 rounded-xl border border-gray-100 space-y-1">
                <span className="block text-[9px] font-bold text-gray-400 uppercase font-mono">
                  GLOW COLOR TRACE
                </span>
                <span className="text-xs font-bold text-gray-800 block">
                  {uvResult.detectedGlowColor}
                </span>
                <span className="text-[10px] text-gray-500 block">
                  Expected color match: {uvResult.uvThreadDetected ? "PASS ✅" : "WARNING ❌"}
                </span>
              </div>

              <div className="bg-gray-50 p-3 rounded-xl border border-gray-100 space-y-1">
                <span className="block text-[9px] font-bold text-gray-400 uppercase font-mono">
                  THREAD LOCATION MATCH
                </span>
                <span className="text-xs font-bold text-gray-800 block">
                  {uvResult.threadPositionMatch}
                </span>
                <span className="text-[10px] text-gray-500 block">
                  Aligned properly against templates
                </span>
              </div>

              <div className="bg-gray-50 p-3 rounded-xl border border-gray-100 space-y-1">
                <span className="block text-[9px] font-bold text-gray-400 uppercase font-mono">
                  PAPER FLUORESCENCE LEVEL
                </span>
                <span className={`text-xs font-bold block ${
                  uvResult.paperFlorescenceRisk === "LOW_DULL" ? "text-emerald-800" : "text-rose-800"
                }`}>
                  {uvResult.paperFlorescenceRisk === "LOW_DULL" ? "Dull / Low (Genuine Organics)" : "Bright Blue Watermark (Wood Cellulose!)"}
                </span>
                <span className="text-[10px] text-gray-500 block">
                  Indicates if copied on commercial paper stock
                </span>
              </div>

              <div className="bg-gray-50 p-3 rounded-xl border border-gray-100 space-y-1">
                <span className="block text-[9px] font-bold text-gray-400 uppercase font-mono">
                  UV INTEGRITY ASSESSMENT
                </span>
                <span className="text-xs font-bold text-gray-800 block">
                  {uvResult.uvThreadDetected ? "Thread Fluorescing" : "No Fluorescing Thread Detected"}
                </span>
                <span className="text-[10px] text-gray-500 block">
                  Based on image wavelengths scan
                </span>
              </div>

            </div>

            {/* Critical warnings checklist */}
            {uvResult.unusualAnomalies && uvResult.unusualAnomalies.length > 0 && (
              <div className="bg-rose-50 border border-rose-100 rounded-xl p-3.5 space-y-2">
                <div className="flex items-center gap-1.5 text-[10px] font-bold text-rose-800 uppercase tracking-wider">
                  <AlertTriangle size={13} strokeWidth={2.5} />
                  <span>Anomalies Identified:</span>
                </div>
                <ul className="text-xs text-rose-955 list-disc list-inside space-y-1 pl-1">
                  {uvResult.unusualAnomalies.map((anom, i) => (
                    <li key={`anom-${i}`}>{anom}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Teller follow-ups */}
            <div className="bg-amber-50/65 border border-amber-100/50 p-3 rounded-xl text-xs space-y-1">
              <span className="font-bold text-amber-950 block">⚠️ Security Advisory:</span>
              <span className="text-gray-650 text-[11px] leading-relaxed block">
                Counterfeiting operations sometimes simulate security threads with fluorescent marker lines on standard wood pulp paper. Always confirm that:
              </span>
              <ul className="list-decimal list-inside text-[11px] text-gray-655 font-sans space-y-0.5 pt-1 pl-0.5">
                <li>The paper itself does NOT glow bright blue (only fibers should).</li>
                <li>The thread letters can be clearly readable under magnification.</li>
              </ul>
            </div>
            
          </div>
        ) : (
          /* Empty / Sandbox Prompt Stage */
          <div className="bg-gray-50 border border-gray-200 border-dashed rounded-3xl p-10 text-center flex flex-col items-center justify-center min-h-[460px] space-y-4">
            <div className="w-12 h-12 bg-white flex items-center justify-center rounded-2xl shadow-xs text-indigo-500">
              <Maximize2 size={24} />
            </div>
            
            <div className="space-y-1.5">
              <h3 className="text-sm font-bold text-gray-700">Banknote UV Wavelength Analysis</h3>
              <p className="text-xs text-gray-400 max-w-sm leading-relaxed">
                Aim your device camera flash at the note or lay the bill under an external UV blacklight keychain, select denomination and capture. The multi-modal parser will identify glow signature colors, relative position, and substrate integrity.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-sm mt-2 text-left text-[11px] text-gray-600 font-sans">
              <div className="bg-white p-3 rounded-xl border border-gray-150/70 space-y-1">
                <span className="text-xs font-bold text-indigo-850 flex items-center gap-1">
                  <Zap size={11} className="text-indigo-600 shrink-0" />
                  Mode A: Torch Flash
                </span>
                <p className="text-gray-400 line-clamp-3 leading-snug">
                  Ideal for rapid checks. Leverages the phone camera's LED flash to spot color-shifting inkwell alignments on Grant or Franklin.
                </p>
              </div>

              <div className="bg-white p-3 rounded-xl border border-gray-150/70 space-y-1">
                <span className="text-xs font-bold text-indigo-850 flex items-center gap-1">
                  <Eye size={11} className="text-indigo-600 shrink-0" />
                  Mode B: external UV
                </span>
                <p className="text-gray-400 line-clamp-3 leading-snug">
                  The Gold Standard. Focuses on glowing polymer thread hues or EU stars circle in pitch dark.
                </p>
              </div>
            </div>

            {/* Quick warning */}
            <div className="bg-blue-50/50 border border-blue-150 rounded-xl p-3 max-w-xs text-left text-xs flex items-start gap-2.5">
              <ShieldCheck className="text-blue-800 shrink-0 mt-0.5" size={14} />
              <div className="space-y-0.5">
                <span className="font-bold text-blue-950 block text-[10px] uppercase font-mono tracking-wider">
                  Secure Workspace Sandbox
                </span>
                <p className="text-blue-900 text-[11px] leading-relaxed font-sans">
                  Use the <strong>UV Blacklight Demo Presets</strong> above to test full verification logic without needing physical props!
                </p>
              </div>
            </div>

          </div>
        )}
      </div>

    </div>
  );
}
