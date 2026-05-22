export type CurrencyCode = "USD" | "EUR" | "GBP" | "CAD" | "AUD";

export interface SecurityHotspot {
  id: string;
  title: string;
  description: string;
  physicalAction: string; // Description of standard motion: "Tilt the bill", "Hold to light", "Rub with finger", "Shine UV light"
  detectorLabel: "UV Glow" | "Watermark" | "Color-shift" | "Microprint" | "Intaglio Ink" | "Thread" | "Hologram";
  x: number; // percentage from left
  y: number; // percentage from top
  uvColor?: string; // Color to render glow in UV simulator
}

export interface BanknoteDenomination {
  value: string; // e.g. "100", "50", "20"
  label: string; // e.g. "USD 100"
  portrait: string; // e.g. "Benjamin Franklin"
  colorTheme: string; // tailwind base color
  frontColor: string; // hex or tailwind shade
  hotspots: SecurityHotspot[];
}

export interface CurrencyDetails {
  code: CurrencyCode;
  name: string;
  symbol: string;
  country: string;
  denominations: BanknoteDenomination[];
}

export interface ScanResult {
  detectedCurrency: CurrencyCode | "Unknown";
  detectedDenomination: string;
  detectedSerialNumber: string;
  serialNumberVerification: {
    isValidFormat: boolean;
    details: string;
  };
  riskAssessment: {
    level: "LOW" | "MEDIUM" | "HIGH";
    confidence: number;
    summary: string;
    warnings: string[];
  };
  visualChecks: {
    name: string;
    status: "PASS" | "WARNING" | "MANUAL_CHECK";
    details: string;
  }[];
  manualVerificationSteps: {
    step: string;
    description: string;
  }[];
}

export interface HistoricalScan {
  id: string;
  timestamp: string;
  image: string; // Preview URL or base64 thumbnail
  currency: string;
  denomination: string;
  serialNumber: string;
  riskLevel: "LOW" | "MEDIUM" | "HIGH";
  confidence: number;
  summary: string;
  isValidatedByUser: boolean;
}
