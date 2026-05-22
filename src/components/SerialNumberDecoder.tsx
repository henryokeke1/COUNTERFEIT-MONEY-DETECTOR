import React, { useState } from "react";
import { Search, ShieldCheck, AlertTriangle, FileText, CheckCircle } from "lucide-react";

export default function SerialNumberDecoder() {
  const [currency, setCurrency] = useState<"USD" | "EUR" | "GBP">("USD");
  const [serialInput, setSerialInput] = useState<string>("");
  const [result, setResult] = useState<any | null>(null);

  const fetchFederalReserveBank = (char: string) => {
    const banks: { [key: string]: string } = {
      A: "Federal Reserve Bank of Boston (District 1)",
      B: "Federal Reserve Bank of New York (District 2)",
      C: "Federal Reserve Bank of Philadelphia (District 3)",
      D: "Federal Reserve Bank of Cleveland (District 4)",
      E: "Federal Reserve Bank of Richmond (District 5)",
      F: "Federal Reserve Bank of Atlanta (District 6)",
      G: "Federal Reserve Bank of Chicago (District 7)",
      H: "Federal Reserve Bank of St. Louis (District 8)",
      I: "Federal Reserve Bank of Minneapolis (District 9)",
      J: "Federal Reserve Bank of Kansas City (District 10)",
      K: "Federal Reserve Bank of Dallas (District 11)",
      L: "Federal Reserve Bank of San Francisco (District 12)",
    };
    return banks[char.toUpperCase()] || null;
  };

  const fetchSeriesYear = (char: string) => {
    const series: { [key: string]: string } = {
      A: "Series 1996 design",
      B: "Series 1999 design",
      C: "Series 2001 design",
      D: "Series 2003 design",
      E: "Series 2004 design",
      F: "Series 2003A design",
      G: "Series 2004A design",
      H: "Series 2006 design",
      I: "Series 2006 draft/issues",
      J: "Series 2009 design",
      K: "Series 2009A design",
      L: "Series 2009A to 2013 design",
      M: "Series 2013 design",
      N: "Series 2017 design",
      P: "Series 2017A design",
      Q: "Series 2021 design",
    };
    return series[char.toUpperCase()] || null;
  };

  const handleDecode = () => {
    const cleaned = serialInput.trim().toUpperCase();
    if (!cleaned) {
      setResult(null);
      return;
    }

    if (currency === "USD") {
      // USD Serial format: Typically 1 or 2 letters, followed by 8 figures, then 1 suffix letter (e.g. JB12345678C or J12345678A)
      // Standard multi-color new bills have 2 prefix letters, 8 digits, 1 suffix letter = 11 characters.
      // Older bills might have 1 letter, 8 digits, 1 letter = 10 characters.
      const usdRegex = /^([A-Z]{1,2})(\d{8})([A-Z|\*]{1})$/;
      const match = cleaned.match(usdRegex);

      if (!match) {
        setResult({
          isValid: false,
          summary: "Invalid USD format.",
          error: "Serial numbers on modern US Federal Reserve banknotes must have exactly 10 or 11 characters: 1 to 2 prefix letters, followed by exactly 8 digits, and 1 final suffix letter (or * symbol for replacement sheets).",
        });
        return;
      }

      const prefix = match[1];
      const digitsStr = match[2];
      const suffix = match[3];

      let seriesInfo = "Unknown layout series.";
      let bankInfo = "Unknown Federal Reserve District.";
      let isReplacement = suffix === "*";

      if (prefix.length === 2) {
        // First letter is Series year
        const seriesChar = prefix[0];
        const resSeries = fetchSeriesYear(seriesChar);
        if (resSeries) seriesInfo = `${resSeries} (${seriesChar})`;

        // Second letter is Issuing Bank Branch
        const bankChar = prefix[1];
        const resBank = fetchFederalReserveBank(bankChar);
        if (resBank) bankInfo = resBank;
      } else {
        // Single letter prefix (older vintage bills, e.g. Series 1995 or earlier, where first letter is issuing bank)
        const bankChar = prefix[0];
        const resBank = fetchFederalReserveBank(bankChar);
        if (resBank) bankInfo = resBank;
        seriesInfo = "Vintage series (prior to Series 1996) showing single district stamp.";
      }

      setResult({
        isValid: true,
        summary: `USD Serial decoded successfully.`,
        details: {
          cleaned,
          prefix,
          digits: digitsStr,
          suffix,
          seriesInfo,
          bankInfo,
          isReplacement,
          note: "Check if the circular bank seal on the left side of the portrait matches the decrypted issuing Federal Reserve Bank branch printed here.",
        },
      });
    } else if (currency === "EUR") {
      // EUR (Europa series starts with UC or two letters followed by 10 figures)
      const eurRegex = /^([A-Z]{2})(\d{10})$/;
      const match = cleaned.match(eurRegex);

      if (!match) {
        const legacyRegex = /^([A-Z]{1})(\d{11})$/;
        const legMatch = cleaned.match(legacyRegex);

        if (!legMatch) {
          setResult({
            isValid: false,
            summary: "Invalid Euro format.",
            error: "Standard Europa-series notes must have exactly 2 alphabetical prefix characters followed by 10 digits (e.g. UC1234567890). Legacy Euro notes have 1 letters and 11 numbers.",
          });
        } else {
          setResult({
            isValid: true,
            summary: "Legacy First-Series Euro note detected.",
            details: {
              cleaned,
              prefix: legMatch[1],
              digits: legMatch[2],
              seriesInfo: "First edition of Euro bills design range (pre-2013).",
              bankInfo: "Printer code corresponds to country printer indicators.",
              isReplacement: false,
              note: "Note: Real Europa notes should have two letters in the serial.",
            },
          });
        }
        return;
      }

      setResult({
        isValid: true,
        summary: "Europa Note Serial format validated.",
        details: {
          cleaned,
          prefix: match[1],
          digits: match[2],
          seriesInfo: "Standard Europa edition note (2013 - present series).",
          bankInfo: `Printer assigned prefix: "${match[1]}"`,
          isReplacement: false,
          note: "Europa banknotes have a second letter prefix that is unique to the plate printer. Check that offset coloring and holographic elements reflect the standard 20/50 plates.",
        },
      });
    } else if (currency === "GBP") {
      // GBP polymer serials have 2 letters followed by 2 numerals followed by 6 numerals (e.g. AA01123456)
      const gbpRegex = /^([A-Z]{2})(\d{2})(\d{6})$/;
      const match = cleaned.match(gbpRegex);

      if (!match) {
        setResult({
          isValid: false,
          summary: "Invalid British Pound format.",
          error: "Modern Bank of England Polymer banknotes must start with 2 alphabetical letters, followed by 2 digits for the print-sheet sequence, followed by exactly 6 digits (e.g., AA01 454321).",
        });
        return;
      }

      setResult({
        isValid: true,
        summary: "Polymer Sterling Banknote Serial validated.",
        details: {
          cleaned,
          prefix: `${match[1]}${match[2]}`,
          digits: match[3],
          seriesInfo: `Polymer Sheet Batch range: ${match[1]}${match[2]}`,
          bankInfo: "Issued directly by the Bank of England.",
          isReplacement: false,
          note: "Compare standard serial alignment. Genuines have one vertical alignment and one horizontal print. Check if both read identical letters and numbers.",
        },
      });
    }
  };

  return (
    <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-xs space-y-4">
      <div className="flex items-center gap-2">
        <div className="bg-blue-100 p-2 rounded-lg text-blue-800">
          <Search size={18} />
        </div>
        <div>
          <h2 className="text-sm font-bold text-gray-950">Serial Stamp Decoder</h2>
          <p className="text-[11px] text-gray-400">Validate serial number patterns, issuing branches, and print sheets</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {["USD", "EUR", "GBP"].map((curr) => (
          <button
            key={curr}
            onClick={() => {
              setCurrency(curr as any);
              setSerialInput("");
              setResult(null);
            }}
            className={`py-1.5 px-3 rounded-lg text-xs font-bold border transition ${
              currency === curr
                ? "border-blue-600 bg-blue-50 text-blue-700 font-semibold"
                : "border-gray-200 bg-gray-50 hover:bg-gray-100 text-gray-700"
            }`}
          >
            {curr}
          </button>
        ))}
      </div>

      <div className="space-y-2">
        <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wide">
          Enter Banknote Serial Number
        </label>
        <div className="relative">
          <input
            type="text"
            value={serialInput}
            onChange={(e) => setSerialInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleDecode();
            }}
            placeholder={
              currency === "USD" ? "e.g., JB12345678C" : currency === "EUR" ? "e.g., UC1234567890" : "e.g., AA01123456"
            }
            className="w-full pl-3 pr-16 py-2 border border-gray-200 rounded-xl text-xs font-mono tracking-wider focus:outline-none focus:ring-1 focus:ring-blue-500 bg-gray-50 uppercase"
          />
          <button
            onClick={handleDecode}
            className="absolute right-1.5 top-1.5 bottom-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg px-3 text-xs font-bold transition-all"
          >
            Decode
          </button>
        </div>
      </div>

      {result && (
        <div id="serial-decode-result" className="rounded-xl border p-4 space-y-3 animate-fade-in font-sans">
          {result.isValid ? (
            <div className="space-y-3">
              <div className="flex items-center gap-1.5 text-emerald-800 bg-emerald-50 border border-emerald-100 p-2.5 rounded-lg text-xs">
                <CheckCircle size={14} className="text-emerald-600 shrink-0" />
                <span className="font-bold">{result.summary}</span>
              </div>

              <div className="grid grid-cols-2 gap-4 text-xs">
                <div className="bg-gray-50 p-2 rounded-lg space-y-0.5">
                  <span className="block text-[9px] font-bold uppercase text-gray-400">Series Design Year</span>
                  <span className="font-bold text-gray-800">{result.details.seriesInfo}</span>
                </div>
                <div className="bg-gray-50 p-2 rounded-lg space-y-0.5">
                  <span className="block text-[9px] font-bold uppercase text-gray-400">Issuing Branch</span>
                  <span className="font-bold text-gray-800">{result.details.bankInfo}</span>
                </div>
              </div>

              {result.details.isReplacement && (
                <div className="bg-amber-50 text-amber-950 border border-amber-100 p-2.5 rounded-lg text-xs">
                  <AlertTriangle size={14} className="inline mr-1 text-amber-500" />
                  <span className="font-semibold">Star Suffix Note (*):</span> Highly valuable replacement note printed to replace a damaged bill during production.
                </div>
              )}

              <div className="bg-blue-50/50 border border-blue-100/60 p-3 rounded-lg text-[11px] text-blue-900 leading-relaxed space-y-1">
                <span className="font-bold block uppercase tracking-wide text-[9px] text-blue-700">Audit Check instructions</span>
                <span>{result.details.note}</span>
              </div>
            </div>
          ) : (
            <div className="bg-rose-50 border border-rose-100 p-3 rounded-lg text-xs space-y-1.5 text-rose-950 leading-relaxed">
              <div className="flex items-center gap-1.5 font-bold text-rose-800">
                <AlertTriangle size={14} />
                <span>Format Error</span>
              </div>
              <p className="text-[11px] font-mono select-all uppercase">Input: "{serialInput}"</p>
              <p className="text-[11px] text-gray-600 font-sans">{result.error}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
