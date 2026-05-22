import React, { useState } from "react";
import { BanknoteDenomination, CurrencyCode, SecurityHotspot } from "../types";
import { currenciesData } from "../currenciesData";
import { Eye, ShieldAlert, Sparkles, HelpCircle, ArrowRight, Lightbulb, Zap } from "lucide-react";

interface ExaminerProps {
  selectedCurrencyCode: CurrencyCode;
  onSelectCurrency: (code: CurrencyCode) => void;
}

export default function InteractiveBanknoteExaminer({
  selectedCurrencyCode,
  onSelectCurrency,
}: ExaminerProps) {
  const currentCurrency = currenciesData.find((c) => c.code === selectedCurrencyCode) || currenciesData[0];
  const [selectedDenomVal, setSelectedDenomVal] = useState<string>(currentCurrency.denominations[0].value);
  const [lightMode, setLightMode] = useState<"normal" | "backlight" | "uv">("normal");
  const [activeHotspot, setActiveHotspot] = useState<SecurityHotspot | null>(null);

  // When currency changes, reset the denomination
  const currentDenom =
    currentCurrency.denominations.find((d) => d.value === selectedDenomVal) ||
    currentCurrency.denominations[0];

  const handleCurrencyChange = (code: CurrencyCode) => {
    onSelectCurrency(code);
    const newCurr = currenciesData.find((c) => c.code === code) || currenciesData[0];
    setSelectedDenomVal(newCurr.denominations[0].value);
    setActiveHotspot(null);
  };

  const handleDenomChange = (val: string) => {
    setSelectedDenomVal(val);
    setActiveHotspot(null);
  };

  return (
    <div id="banknote-examiner-container" className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Sidebar Selector Controls */}
      <div id="examiner-controls-sidebar" className="lg:col-span-4 space-y-5">
        <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-xs">
          <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
            1. Select Currency
          </label>
          <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-3 gap-2">
            {currenciesData.map((curr) => (
              <button
                key={curr.code}
                id={`btn-currency-${curr.code}`}
                onClick={() => handleCurrencyChange(curr.code)}
                className={`py-2 px-3 rounded-lg border text-sm font-semibold transition-all ${
                  selectedCurrencyCode === curr.code
                    ? "border-emerald-600 bg-emerald-50 text-emerald-700 shadow-2xs"
                    : "border-gray-200 bg-gray-50 hover:bg-gray-100 text-gray-700"
                }`}
              >
                <div className="flex flex-col items-center">
                  <span className="text-xs text-gray-400 font-mono font-medium">{curr.symbol}</span>
                  <span className="font-bold">{curr.code}</span>
                </div>
              </button>
            ))}
          </div>

          <div className="mt-5">
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
              2. Select Denomination
            </label>
            <div className="flex flex-wrap gap-2">
              {currentCurrency.denominations.map((denom) => (
                <button
                  key={denom.value}
                  id={`btn-denom-${denom.value}`}
                  onClick={() => handleDenomChange(denom.value)}
                  className={`py-1.5 px-4 rounded-lg border text-xs font-bold transition-all ${
                    selectedDenomVal === denom.value
                      ? "border-amber-500 bg-amber-50 text-amber-800 shadow-2xs"
                      : "border-gray-200 bg-gray-50 hover:bg-gray-100 text-gray-700"
                  }`}
                >
                  {currentCurrency.symbol}
                  {denom.value} ({denom.portrait.split(" ")[0]})
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Dynamic Light Simulator Controllers */}
        <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-xs space-y-3">
          <span className="block text-xs font-semibold uppercase tracking-wider text-gray-400">
            3. Light Source Simulator
          </span>
          <div className="flex flex-col gap-2">
            <button
              id="light-btn-normal"
              onClick={() => setLightMode("normal")}
              className={`flex items-center gap-3 p-3 rounded-xl border text-left transition-all ${
                lightMode === "normal"
                  ? "border-blue-600 bg-blue-50/50 text-blue-900 font-medium"
                  : "border-gray-200 hover:bg-gray-50 text-gray-700"
              }`}
            >
              <div className={`p-2 rounded-lg ${lightMode === "normal" ? "bg-blue-500 text-white" : "bg-gray-100 text-gray-500"}`}>
                <Lightbulb size={16} />
              </div>
              <div className="flex-1">
                <div className="text-xs font-bold">Standard Light</div>
                <div className="text-[11px] text-gray-400">Normal surface inspection, colors & raised ink</div>
              </div>
            </button>

            <button
              id="light-btn-backlight"
              onClick={() => setLightMode("backlight")}
              className={`flex items-center gap-3 p-3 rounded-xl border text-left transition-all ${
                lightMode === "backlight"
                  ? "border-amber-600 bg-amber-50/50 text-amber-900 font-medium"
                  : "border-gray-200 hover:bg-gray-50 text-gray-700"
              }`}
            >
              <div className={`p-2 rounded-lg ${lightMode === "backlight" ? "bg-amber-500 text-white" : "bg-gray-100 text-gray-500"}`}>
                <Eye size={16} />
              </div>
              <div className="flex-1">
                <div className="text-xs font-bold">Backlight (Light Box)</div>
                <div className="text-[11px] text-gray-400">Hold up to window / display translucent watermarks</div>
              </div>
            </button>

            <button
              id="light-btn-uv"
              onClick={() => setLightMode("uv")}
              className={`flex items-center gap-3 p-3 rounded-xl border text-left transition-all ${
                lightMode === "uv"
                  ? "border-indigo-600 bg-indigo-50 text-indigo-900 font-medium"
                  : "border-gray-200 hover:bg-gray-50 text-gray-700"
              }`}
            >
              <div className={`p-2 rounded-lg ${lightMode === "uv" ? "bg-indigo-600 text-white" : "bg-gray-100 text-indigo-500"}`}>
                <Zap size={16} />
              </div>
              <div className="flex-1">
                <div className="text-xs font-bold">UV Blacklight Mode</div>
                <div className="text-[11px] text-gray-400">Shine ultraviolet bulb to detect glowing threads & dye</div>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Main Banknote Stage with Hotspots */}
      <div id="examiner-canvas-stage" className="lg:col-span-8 space-y-5">
        <div className="bg-gray-950 p-4 rounded-3xl border border-gray-800 flex flex-col items-center justify-center relative overflow-hidden min-h-[340px] shadow-lg">
          
          {/* Subtle Ambient light glowing under bill depending on lightMode */}
          <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-48 rounded-full blur-[80px] opacity-35 pointer-events-none transition-all duration-700 ${
            lightMode === "normal" ? "bg-green-400/20" :
            lightMode === "backlight" ? "bg-yellow-100/45" : "bg-purple-700/60"
          }`} />

          {/* Current State Indicator Badge */}
          <div className="absolute top-4 left-4 z-10 flex items-center gap-2 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-gray-800 pointer-events-none">
            <span className={`w-2 h-2 rounded-full ${
              lightMode === "normal" ? "bg-blue-400" :
              lightMode === "backlight" ? "bg-yellow-400 animate-pulse" : "bg-purple-400 animate-bounce"
            }`} />
            <span className="text-[10px] font-mono tracking-wider text-gray-300 font-semibold uppercase">
              Simulator: {lightMode === "normal" ? "Reflective Light" : lightMode === "backlight" ? "Translucent Backlight" : "Ultraviolet Mode"}
            </span>
          </div>

          <button 
            onClick={() => setActiveHotspot(null)}
            className="absolute top-4 right-4 z-10 text-[10px] bg-gray-800/80 hover:bg-gray-700 transition px-2 py-1 rounded text-gray-300 border border-gray-700"
          >
            Clear Target
          </button>

          {/* Realistic Render of Banknote Card */}
          <div 
            id="banknote-render-envelope"
            className="w-full max-w-[500px] aspect-[2.15/1] relative rounded-lg shadow-xl overflow-hidden transition-all duration-500 transform font-sans cursor-default select-none border"
            style={{
              backgroundColor: lightMode === "uv" ? "#141427" : currentDenom.frontColor,
              borderColor: lightMode === "uv" ? "#282855" : "rgba(0,0,0,0.08)",
              boxShadow: lightMode === "backlight" 
                ? "0 0 40px rgba(254, 240, 138, 0.45), inset 0 0 50px rgba(255, 255, 255, 0.5)" 
                : "0 10px 25px rgba(0,0,0,0.5)"
            }}
          >
            {/* Fine texture simulation overlay */}
            <div className="absolute inset-0 bg-radial-gradient from-transparent to-black/10 mix-blend-multiply opacity-65 pointer-events-none pattern-grid" />

            {/* If in Backlight Mode, render the translucency features */}
            {lightMode === "backlight" && (
              <div className="absolute inset-0 pointer-events-none z-1 overflow-hidden">
                {/* Translucent vertical thread line */}
                {currentCurrency.code === "USD" && (
                  <div 
                    className="absolute top-0 bottom-0 w-1.5 bg-yellow-600/30 shadow-[0_0_15px_rgba(234,179,8,0.4)]"
                    style={{ left: currentDenom.value === "100" ? "23%" : currentDenom.value === "50" ? "63%" : "28%" }}
                  />
                )}
                {/* Europa or monarch general translucent profile shadow watermark */}
                <div 
                  className="absolute rounded-full bg-yellow-600/15 w-16 h-20 blur-md flex items-center justify-center font-bold text-yellow-800/25"
                  style={{ right: "12%", top: "25%" }}
                >
                  {currentCurrency.code === "USD" ? "GENUINE" : "WATERMARK"}
                </div>
              </div>
            )}

            {/* If in UV mode, dim everything and only show the custom reactive elements */}
            {lightMode === "uv" ? (
              <div id="uv-reactive-elements-panel" className="absolute inset-0 z-2 bg-indigo-950/90 pointer-events-none">
                {/* Random tiny yellow fluorescent security fibers */}
                <div className="absolute inset-0 overflow-hidden opacity-85">
                  <div className="absolute top-8 left-1/4 w-3 h-0.5 bg-green-400 rounded-full rotate-45" />
                  <div className="absolute top-16 right-1/3 w-2 h-0.5 bg-yellow-300 rounded-full -rotate-12" />
                  <div className="absolute bottom-12 left-1/3 w-3 h-0.5 bg-pink-400 rounded-full rotate-12" />
                  <div className="absolute bottom-8 right-1/4 w-2.5 h-0.5 bg-blue-300 rounded-full -rotate-45" />
                  <div className="absolute top-10 right-20 w-4 h-[1px] bg-green-400 rounded-full rotate-12" />
                  <div className="absolute bottom-16 left-12 w-3 h-[1px] bg-red-400 rounded-full -rotate-12" />
                </div>

                {/* Specific glowing strip/motif depending on note */}
                {currentDenom.hotspots.map((spot) => {
                  if (spot.uvColor) {
                    return (
                      <div
                        key={`uv-glow-${spot.id}`}
                        className="absolute flex items-center justify-center transition-all duration-500 animate-pulse border"
                        style={{
                          left: `${spot.x}%`,
                          top: `${spot.y - 10}%`,
                          width: spot.id.includes("thread") ? "12px" : "80px",
                          height: spot.id.includes("thread") ? "120%" : "80px",
                          backgroundColor: `${spot.uvColor}25`,
                          borderColor: spot.uvColor,
                          borderStyle: "dashed",
                          borderRadius: spot.id.includes("thread") ? "0px" : "100%",
                          boxShadow: `0 0 25px ${spot.uvColor}`,
                          color: spot.uvColor,
                          fontSize: "8px",
                          fontWeight: "bold",
                          textOrientation: "upright"
                        }}
                      >
                        <span className="font-mono scale-90">{spot.detectorLabel}</span>
                      </div>
                    );
                  }
                  return null;
                })}

                {/* Glowing details background layout */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center text-indigo-400/10 font-mono text-[70px] uppercase font-black leading-none pointer-events-none select-none">
                  {currentCurrency.code} {currentDenom.value}
                </div>
              </div>
            ) : (
              /* Standard graphics overlay (Portrait shape, background motifs etc.) */
              <div className="absolute inset-0 flex flex-col justify-between p-3 pointer-events-none z-1">
                {/* Header line */}
                <div className="flex justify-between items-start">
                  <span className="text-[10px] font-mono tracking-wider font-semibold text-gray-600 uppercase">
                    {currentCurrency.name}
                  </span>
                  <div className="flex items-center gap-1 font-bold text-gray-800">
                    <span className="text-xs font-mono">{currentCurrency.symbol}</span>
                    <span className="text-xl font-black">{currentDenom.value}</span>
                  </div>
                </div>

                {/* Center pane: Portrait outline + Seal logos */}
                <div className="flex justify-around items-center flex-1 my-1">
                  {/* Left design seal graphics */}
                  <div className="w-8 h-8 rounded-full border border-gray-300 border-dashed flex items-center justify-center opacity-40">
                    <span className="text-[6px] font-mono text-gray-500">SEAL</span>
                  </div>

                  {/* Main Portrait frame container */}
                  <div className="flex flex-col items-center relative gap-1">
                    <div 
                      className={`w-20 h-24 rounded-full border border-gray-400 bg-gray-200/50 flex flex-col items-center justify-center overflow-hidden shadow-inner`}
                      style={{ 
                        borderRadius: currentCurrency.code === "USD" ? "100%" : "20% 50% 20% 50%"
                      }}
                    >
                      {/* Stylized face avatar */}
                      <div className="text-[32px] filter grayscale opacity-45">👤</div>
                    </div>
                    <span className="text-[8px] font-semibold text-gray-600 font-serif leading-none">
                      {currentDenom.portrait}
                    </span>
                  </div>

                  {/* Right watermark pane borders */}
                  <div className="w-12 h-20 rounded-lg border border-gray-300 bg-white/10 flex items-center justify-center opacity-65">
                    <span className="text-[6px] text-gray-400 font-mono font-bold rotate-95 text-center leading-none">
                      WATERMARK AREA
                    </span>
                  </div>
                </div>

                {/* Footer line with denomination numeric badge and signature lines */}
                <div className="flex justify-between items-end">
                  <div className="flex flex-col gap-1">
                    <span className="text-[6px] text-gray-400 font-mono">SERIAL: [Manual decode or scan info]</span>
                    <div className="w-12 h-[2px] bg-gray-400/50" />
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="text-lg font-mono font-black text-gray-500/80">{currentDenom.value}</span>
                  </div>
                </div>
              </div>
            )}

            {/* Hotspots coordinates absolute maps */}
            {currentDenom.hotspots.map((spot) => (
              <button
                key={spot.id}
                id={`hotspot-${spot.id}`}
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveHotspot(spot);
                }}
                className={`absolute w-7 h-7 rounded-full flex items-center justify-center transition-all z-20 group transform -translate-x-1/2 -translate-y-1/2 cursor-pointer ${
                  activeHotspot?.id === spot.id
                    ? "bg-amber-500 text-white animate-pulse ring-4 ring-amber-300"
                    : "bg-black/75 hover:bg-black hover:scale-110 text-white ring-2 ring-white/60"
                }`}
                style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                title={spot.title}
              >
                <HelpCircle size={14} className="group-hover:rotate-12 transition-transform" />
              </button>
            ))}
          </div>
        </div>

        {/* Selected Spot Guideline Card */}
        {activeHotspot ? (
          <div id="hotspot-detail-report" className="bg-amber-50/75 border border-amber-200/60 rounded-2xl p-5 space-y-4 shadow-sm animate-fade-in">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-2">
                <div className="bg-amber-100 p-2 rounded-lg text-amber-800">
                  <Sparkles size={16} />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-amber-950">{activeHotspot.title}</h3>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] font-mono font-bold bg-amber-100 text-amber-800 uppercase">
                      {activeHotspot.detectorLabel}
                    </span>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => setActiveHotspot(null)}
                className="text-xs text-amber-900/60 hover:text-amber-900 hover:underline"
              >
                Dismiss
              </button>
            </div>

            <p className="text-xs text-gray-700 leading-relaxed font-sans">
              {activeHotspot.description}
            </p>

            <div className="bg-white rounded-xl p-3 border border-amber-100 flex items-center justify-between text-xs">
              <div className="space-y-0.5">
                <span className="block text-[10px] uppercase font-bold text-gray-400 font-mono">Merchant Physical Check Mode</span>
                <span className="font-bold text-gray-950">{activeHotspot.physicalAction}</span>
              </div>
              <div className="flex items-center gap-1 text-emerald-800 font-bold bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-100">
                <span className="text-[10px]">VERIFY TARGET</span>
                <ArrowRight size={12} />
              </div>
            </div>
          </div>
        ) : (
          /* Default Empty State Prompt */
          <div className="bg-gray-50 border border-gray-200 border-dashed rounded-2xl p-6 text-center space-y-2">
            <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center mx-auto text-gray-400">
              <Sparkles size={18} />
            </div>
            <p className="text-xs font-bold text-gray-700">Explore Interactive Verifications</p>
            <p className="text-[11px] text-gray-400 max-w-sm mx-auto">
              Choose a denomination, select light levels (Watermarks / UV), and click the hot target zones (?) to drill down on genuine security plates.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
