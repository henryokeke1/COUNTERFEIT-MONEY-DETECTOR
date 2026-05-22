import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

// Setup JSON body parsing with large limit for image uploads
app.use(express.json({ limit: "30mb" }));
app.use(express.urlencoded({ limit: "30mb", extended: true }));

// Helper to initialize Gemini Client lazily or check key presence
function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    return null;
  }
  return new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });
}

// API endpoint for Banknote counterfeit scanning
app.post("/api/scan-banknote", async (req, res) => {
  try {
    const ai = getGeminiClient();
    if (!ai) {
      return res.status(400).json({
        error: "MISSING_API_KEY",
        message: "Gemini API Key is not configured in the Secrets manager of your AI Studio. Please add your GEMINI_API_KEY in Settings > Secrets to enable instant AI scanning."
      });
    }

    const { image, suggestedCurrency, suggestedDenomination } = req.body;

    if (!image) {
      return res.status(400).json({ error: "INVALID_INPUT", message: "No image file provided." });
    }

    // Clean up base64 image data (remove introductory mime types if present)
    let base64Data = image;
    let mimeType = "image/jpeg"; // default

    if (image.startsWith("data:")) {
      const parts = image.split(";base64,");
      if (parts.length === 2) {
        mimeType = parts[0].replace("data:", "");
        base64Data = parts[1];
      }
    }

    const imagePart = {
      inlineData: {
        mimeType: mimeType,
        data: base64Data,
      },
    };

    const targetContext = (suggestedCurrency && suggestedDenomination)
      ? `This is expected to be a ${suggestedCurrency} ${suggestedDenomination} banknote.`
      : "Please identify the currency and denomination of this banknote first.";

    const promptString = `
You are a highly specialized currency forensic expert and professional counterfeit banknote detection specialist. Your objective is to examine this banknote image and perform a detailed safety analysis for standard business owners.

${targetContext}

Inspect the visual details of the bill presented in the image:
1. Verify if the key design details correspond to a genuine bill: inspect the portrait sharp outline, the borders, seals (e.g. Treasury seal and Federal Reserve seal in USD, or polymer security features in GBP/EUR/CAD/AUD), and alignment.
2. Search for the printed Serial Number. Extract it exactly.
3. Validate if the Serial Number format fits the standard rules of its currency:
   - For USD: Typically 1 or 2 letters followed by 8 digits and 1 letter (e.g. JB12345678C). Check if the first letter matches the series year and second letter matches the printing bank.
   - For EUR: Serial number starting with two letters (Europa series) followed by 10 digits, or one letter (old series) and 11 digits.
   - For GBP: Starts with two letters followed by two digits, then six digits (polymer series).
4. Evaluate visual risk based ON THIS PHOTO:
   - LOW Risk: No alignment inconsistencies, text is incredibly sharp and resolved, all plates are consistent, correct design for denomination.
   - MEDIUM Risk: Photo is slightly dark or blurry, can't verify fine details but general proportions are correct, or some mild visual anomalies.
   - HIGH Risk: Wrong alignments, copy printed features lack depth, incorrect fonts, wrong placement of seals, or impossible combinations of series year & serial numbers.
5. Provide standard physical / manual touch-and-tilt verification steps that the owner should perform right now in person to reach 100% confidence.

Generate your response in EXACTLY the following JSON format structure:
{
  "detectedCurrency": "USD" | "EUR" | "GBP" | "CAD" | "AUD" | "Unknown",
  "detectedDenomination": string, // e.g., "100" or "50"
  "detectedSerialNumber": string, // e.g. "LF57891234F" or "None detected"
  "serialNumberVerification": {
    "isValidFormat": boolean,
    "details": string // e.g. "Series year match, Fed Reserve Bank is Atlanta" or "Unknown format format rules."
  },
  "riskAssessment": {
    "level": "LOW" | "MEDIUM" | "HIGH",
    "confidence": number, // out of 100
    "summary": string, // One-to-two paragraph review of the bill layout, printing features, and potential alarms.
    "warnings": string[] // list of specific anomalies seen (e.g., 'Seal alignment is shifted', 'Paper reflects glare too cleanly')
  },
  "visualChecks": [
    {
      "name": string, // e.g., "Treasury Seal Resolution", "Portrait Clear Edge", "Microprinting"
      "status": "PASS" | "WARNING" | "MANUAL_CHECK",
      "details": string
    }
  ],
  "manualVerificationSteps": [
    {
      "step": string,
      "description": string
    }
  ]
}
`;

    // Call Gemini Model
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: { parts: [imagePart, { text: promptString }] },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            detectedCurrency: { type: Type.STRING },
            detectedDenomination: { type: Type.STRING },
            detectedSerialNumber: { type: Type.STRING },
            serialNumberVerification: {
              type: Type.OBJECT,
              properties: {
                isValidFormat: { type: Type.BOOLEAN },
                details: { type: Type.STRING }
              },
              required: ["isValidFormat", "details"]
            },
            riskAssessment: {
              type: Type.OBJECT,
              properties: {
                level: { type: Type.STRING },
                confidence: { type: Type.NUMBER },
                summary: { type: Type.STRING },
                warnings: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING }
                }
              },
              required: ["level", "confidence", "summary", "warnings"]
            },
            visualChecks: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  status: { type: Type.STRING },
                  details: { type: Type.STRING }
                },
                required: ["name", "status", "details"]
              }
            },
            manualVerificationSteps: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  step: { type: Type.STRING },
                  description: { type: Type.STRING }
                },
                required: ["step", "description"]
              }
            }
          },
          required: [
            "detectedCurrency",
            "detectedDenomination",
            "detectedSerialNumber",
            "serialNumberVerification",
            "riskAssessment",
            "visualChecks",
            "manualVerificationSteps"
          ]
        }
      }
    });

    const textContent = response.text;
    if (!textContent) {
      throw new Error("No response string received from Gemini API.");
    }

    let parsedResult;
    try {
      parsedResult = JSON.parse(textContent.trim());
    } catch (parseErr) {
      console.error("JSON parsing failed for:", textContent);
      return res.status(502).json({
        error: "INVALID_AI_RESPONSE",
        message: "Gemini did not return a valid JSON structure. Please try again.",
        rawOutput: textContent
      });
    }

    return res.json(parsedResult);

  } catch (error: any) {
    console.error("Scanning Error:", error);
    return res.status(500).json({
      error: "SERVER_ERROR",
      message: error.message || "An unexpected error occurred during image processing."
    });
  }
});

// API endpoint for Banknote UV-light fluorescent forensics
app.post("/api/analyze-uv", async (req, res) => {
  try {
    const ai = getGeminiClient();
    if (!ai) {
      return res.status(400).json({
        error: "MISSING_API_KEY",
        message: "Gemini API Key is not configured in the Secrets manager of your AI Studio. Please add your GEMINI_API_KEY in Settings > Secrets to enable instant AI scanning."
      });
    }

    const { image, suggestedCurrency, suggestedDenomination, detectionMode } = req.body;

    if (!image) {
      return res.status(400).json({ error: "INVALID_INPUT", message: "No image file provided." });
    }

    // Clean up base64 image data
    let base64Data = image;
    let mimeType = "image/jpeg"; // default

    if (image.startsWith("data:")) {
      const parts = image.split(";base64,");
      if (parts.length === 2) {
        mimeType = parts[0].replace("data:", "");
        base64Data = parts[1];
      }
    }

    const imagePart = {
      inlineData: {
        mimeType: mimeType,
        data: base64Data,
      },
    };

    const promptString = `
You are an expert currency forensic verification specialist, specifically trained in banknote ultraviolet (UV) fluorescence analysis.
Examine this image, which was captured under ${detectionMode === "torch" ? "heavy smartphone bright LED flash / torch" : "an external UV blacklight light source"}.
The user expects this to be a ${suggestedCurrency} ${suggestedDenomination} banknote.

Please analyze the captured frame in detail for the presence, alignment, color, and characteristics of UV-reactive safety features:
1. Identify if a vertical embedded fluorescent security thread can be seen, or other specialized UV-motifs.
2. Note the expected patterns under proper ultraviolet exposure:
   - USD 100: Pink/Red vertical glowing thread on the left side of Franklin's portrait (approx 23% from left). Shows "USA 100".
   - USD 50: Yellow vertical glowing thread on the right margin (approx 63%).
   - USD 20: Green vertical glowing thread on the left margin (approx 28%).
   - EUR 50: Glowing circular stars, motifs on the center-left in green and orange, plus tiny glowing yellow/red randomized fibers.
   - GBP 20: Bright neon red/green glowing large numeric '20' overlay.
   - CAD 100: Text "BANK OF CANADA" / "BANQUE DU CANADA" fluorescing brightly in neon yellow-green.
   - AUD 50: Distinct glowing green/yellow central swan graphic.
3. Detect critical counterfeit alarms:
   - Bleached / Washed Bill indicators: For example, if this $100 bill exhibits a thread that glows blue/cyan (often on the right side), this is a critical alarm! It reveals the note was chemically bleached (washed) from a real $5 stock by criminals to reprint $100 graphics over it.
   - Missing thread or incorrect glowing color entirely.
   - Unusually high full-surface fluorescence: Real banknote paper is organic cotton/linen/poly polymer blend and remains inert/dark under UV. Common wood-pulp copier paper glows bright blue/white under UV because of industrial whitening agents. If the entire note has a glowing background haze, flag it as highly suspicious!
4. Elaborate on what characteristics are detected in this image.

Generate your response in EXACTLY the following JSON format:
{
  "detectedCurrency": "${suggestedCurrency}",
  "detectedDenomination": "${suggestedDenomination}",
  "uvThreadDetected": boolean,
  "detectedGlowColor": string, // e.g. "Bright pink/neon red", "Neon blue", "None", or "Multi-color orange/green"
  "threadPositionMatch": "MATCH" | "MISMATCH_WRONG_SIDE" | "NOT_VISIBLE",
  "paperFlorescenceRisk": "LOW_DULL" | "HIGH_BRIGHT_BLUE_WARNING",
  "unusualAnomalies": string[], // list of specific anomalies seen (e.g., 'Thread glows blue suggesting a bleached $5 note', 'Background paper fluoresces heavily')
  "expertVerdict": string, // One-to-two paragraph review of the banknote's UV safety profile, evaluating glow quality and thread authenticity.
  "uvSafetyRating": "SECURE_PASS" | "WARNING_REPORT" | "CRITICAL_COUNTERFEIT_ALARM"
}
`;

    // Call Gemini Model
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: { parts: [imagePart, { text: promptString }] },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            detectedCurrency: { type: Type.STRING },
            detectedDenomination: { type: Type.STRING },
            uvThreadDetected: { type: Type.BOOLEAN },
            detectedGlowColor: { type: Type.STRING },
            threadPositionMatch: { type: Type.STRING },
            paperFlorescenceRisk: { type: Type.STRING },
            unusualAnomalies: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            expertVerdict: { type: Type.STRING },
            uvSafetyRating: { type: Type.STRING }
          },
          required: [
            "detectedCurrency",
            "detectedDenomination",
            "uvThreadDetected",
            "detectedGlowColor",
            "threadPositionMatch",
            "paperFlorescenceRisk",
            "unusualAnomalies",
            "expertVerdict",
            "uvSafetyRating"
          ]
        }
      }
    });

    const textContent = response.text;
    if (!textContent) {
      throw new Error("No response string received from Gemini API.");
    }

    let parsedResult;
    try {
      parsedResult = JSON.parse(textContent.trim());
    } catch (parseErr) {
      console.error("JSON parsing failed for:", textContent);
      return res.status(502).json({
        error: "INVALID_AI_RESPONSE",
        message: "Gemini did not return a valid JSON structure. Please try again.",
        rawOutput: textContent
      });
    }

    return res.json(parsedResult);

  } catch (error: any) {
    console.error("UV Analysis Error:", error);
    return res.status(500).json({
      error: "SERVER_ERROR",
      message: error.message || "An unexpected error occurred during UV image processing."
    });
  }
});

// Configure Vite middleware or Static files serving
async function setupServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("Vite development server middleware loaded.");
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
    console.log("Serving static production assets from:", distPath);
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[SERVER RUNNING] Counterfeit Detector Core accessible on http://0.0.0.0:${PORT}`);
  });
}

setupServer();
