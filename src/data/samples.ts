export const SAMPLES = {
  genuine_100: {
    denom: "100",
    name: "Genuine $100 Bill (Series 2013)",
    data: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="600" height="280" viewBox="0 0 600 280">
      <rect width="600" height="280" fill="%23e8efe5" rx="10" stroke="%238fa38c" stroke-width="4"/>
      <!-- Fine border patterns -->
      <rect x="15" y="15" width="570" height="250" fill="none" stroke="%23485d45" stroke-width="2" stroke-dasharray="10 5"/>
      <circle cx="50" cy="50" r="30" fill="none" stroke="%23485d45" stroke-width="1.5"/>
      <circle cx="550" cy="230" r="30" fill="none" stroke="%23485d45" stroke-width="1.5"/>
      
      <!-- Portrait Benjamin Franklin -->
      <g transform="translate(250, 60)">
        <ellipse cx="50" cy="70" rx="40" ry="55" fill="%23cedbca" stroke="%23384f35" stroke-width="2"/>
        <text x="50" y="75" font-family="'Courier New', monospace" font-size="12" font-weight="bold" fill="%232d3d2a" text-anchor="middle">FRANKLIN</text>
        <path d="M 30,110 Q 50,130 70,110" fill="none" stroke="%23384f35" stroke-width="2"/>
      </g>
      
      <!-- Seals -->
      <circle cx="160" cy="140" r="35" fill="none" stroke="%23364f33" stroke-width="3"/>
      <text x="160" y="144" font-family="sans-serif" font-size="11" font-weight="900" fill="%23364f33" text-anchor="middle">USA SEAL</text>
      
      <circle cx="440" cy="140" r="30" fill="none" stroke="%23c28a38" stroke-width="2"/>
      <text x="440" y="144" font-family="sans-serif" font-size="10" font-weight="bold" fill="%23c28a38" text-anchor="middle">BANK SEAL</text>
      
      <!-- Blue ribbon visual -->
      <rect x="360" y="15" width="24" height="250" fill="%232b66cb" fill-opacity="0.85"/>
      <circle cx="372" cy="70" r="4" fill="%23ffffff"/>
      <circle cx="372" cy="140" r="4" fill="%23ffffff"/>
      <circle cx="372" cy="210" r="4" fill="%23ffffff"/>
      
      <!-- Denomination numbers -->
      <text x="50" y="240" font-family="sans-serif" font-size="44" font-weight="900" fill="%232f422c">100</text>
      <text x="500" y="80" font-family="sans-serif" font-size="44" font-weight="900" fill="%232f422c">100</text>
      
      <!-- Serial number -->
      <text x="80" y="55" font-family="'Courier New', monospace" font-size="14" font-weight="bold" fill="%23cc1111" letter-spacing="2">LF57891234F</text>
      <text x="420" y="245" font-family="'Courier New', monospace" font-size="14" font-weight="bold" fill="%23cc1111" letter-spacing="2">LF57891234F</text>
    </svg>`
  },
  washed_100: {
    denom: "100",
    name: "Suspicious USD $100 Bill (Washed $5 Stock)",
    data: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="600" height="280" viewBox="0 0 600 280">
      <rect width="600" height="280" fill="%23ebd5c5" rx="10" stroke="%23a0775d" stroke-width="4"/>
      <!-- Distorted off-centered lines -->
      <rect x="15" y="15" width="570" height="250" fill="none" stroke="%238c351b" stroke-width="1.5" stroke-dasharray="8 6"/>
      
      <!-- Mismatched Lincoln portrait shadow -->
      <g transform="translate(250, 60)">
        <ellipse cx="50" cy="70" rx="38" ry="52" fill="%23cba78f" stroke="%23783a1b" stroke-width="2"/>
        <text x="50" y="75" font-family="serif" font-size="10" font-weight="bold" fill="%23602a11" text-anchor="middle">LINCOLN WATERMARK</text>
      </g>
      
      <!-- Distorted seal -->
      <circle cx="160" cy="140" r="32" fill="none" stroke="%238c351b" stroke-width="2"/>
      <text x="160" y="144" font-family="sans-serif" font-size="9" fill="%238c351b" text-anchor="middle">%3F MISMATCH %3F</text>
      
      <!-- Coarse printed ribbon, looking flat -->
      <rect x="360" y="15" width="24" height="250" fill="%236e7a8e" fill-opacity="0.8"/>
      
      <!-- Overprinted flat denomination numbers -->
      <text x="50" y="240" font-family="sans-serif" font-size="44" font-weight="bold" fill="%23c0392b">100</text>
      <text x="500" y="80" font-family="sans-serif" font-size="44" font-weight="bold" fill="%23c0392b">100</text>
      
      <!-- Mismatched Series Serial Number -->
      <text x="80" y="55" font-family="'Courier New', monospace" font-size="14" font-weight="bold" fill="%23333333" letter-spacing="1">HF01859381A</text>
      
      <!-- Large Warning Shield -->
      <g transform="translate(10, 10) scale(0.6)">
        <path d="M30 15 L55 25 L55 55 Q55 75 30 85 Q5 75 5 55 L5 25 Z" fill="%23e74c3c" stroke="%23ffffff" stroke-width="2"/>
        <text x="30" y="55" fill="%23ffffff" font-family="sans-serif" font-size="24" font-weight="bold" text-anchor="middle">!</text>
      </g>
    </svg>`
  },
  photocopy_50: {
    denom: "50",
    name: "Suspicious Euro 50 (Flat Inkjet Printout)",
    data: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="600" height="280" viewBox="0 0 600 280">
      <rect width="600" height="280" fill="%23f4eae2" rx="10" stroke="%23ccaf99" stroke-width="4"/>
      <!-- Soft blurred edges -->
      <rect x="25" y="25" width="550" height="230" fill="none" stroke="%239c806c" stroke-width="3" filter="blur(1px)"/>
      
      <!-- Flat Renaissance arch architectural drawing -->
      <g transform="translate(140, 60)" filter="blur(0.5px)">
        <rect x="20" y="30" width="100" height="110" fill="none" stroke="%238a6a57" stroke-width="3"/>
        <path d="M 20,30 Q 70,-10 120,30" fill="none" stroke="%238a6a57" stroke-width="3"/>
      </g>
      
      <!-- Blurred details and Emerald number appearing completely brown -->
      <text x="50" y="230" font-family="sans-serif" font-size="48" font-weight="900" fill="%23705342">50</text>
      <text x="520" y="80" font-family="sans-serif" font-size="40" font-weight="950" fill="%23705342">50</text>
      
      <!-- Invalid serial number printing -->
      <text x="380" y="50" font-family="'Courier New', monospace" font-size="12" font-weight="bold" fill="%23444444" letter-spacing="1">UE9999999999</text>
      
      <circle cx="500" cy="180" r="22" fill="%23d35400" fill-opacity="0.1" stroke="%23d35400" stroke-width="2"/>
      <text x="500" y="184" font-family="sans-serif" font-size="6" font-weight="bold" fill="%23d35400" text-anchor="middle">COPY ALERT</text>
    </svg>`
  },
  usd_100_genuine_uv: {
    denom: "100",
    name: "Genuine $100 Bill under Ultraviolet (Pink Thread)",
    data: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="600" height="280" viewBox="0 0 600 280">
      <!-- Dark indigo UV base background representing blacklight environment -->
      <rect width="600" height="280" fill="%230c0c1e" rx="10" stroke="%2322223c" stroke-width="4"/>
      <!-- Soft dark UV paper details in low visibility -->
      <ellipse cx="300" cy="140" rx="200" ry="90" fill="%231a1a36" fill-opacity="0.5"/>
      <rect x="15" y="15" width="570" height="250" fill="none" stroke="%2318182b" stroke-width="2" stroke-dasharray="10 5"/>

      <!-- Faint outline of Benjamin Franklin -->
      <g transform="translate(250, 60)" opacity="0.15">
        <ellipse cx="50" cy="70" rx="40" ry="55" fill="none" stroke="%23384f35" stroke-width="2"/>
        <text x="50" y="75" font-family="'Courier New', monospace" font-size="12" fill="%23ffffff" text-anchor="middle">FRANKLIN</text>
      </g>

      <!-- EXTREMELY BRIGHT GLOWING PINK SECURITY THREAD - Standard Genuine USD $100 -->
      <rect x="138" y="15" width="8" height="250" fill="%23ff3385" opacity="0.95" filter="drop-shadow(0px 0px 8px %23ff3385)"/>
      <text x="142" y="140" fill="%23ffffff" font-family="sans-serif" font-weight="bold" font-size="7" text-anchor="middle" transform="rotate(270, 142, 140)">USA 100 • USA 100</text>
      <text x="142" y="60" fill="%23ffffff" font-family="sans-serif" font-weight="bold" font-size="7" text-anchor="middle" transform="rotate(270, 142, 60)">USA 100</text>
      <text x="142" y="210" fill="%23ffffff" font-family="sans-serif" font-weight="bold" font-size="7" text-anchor="middle" transform="rotate(270, 142, 210)">USA 100</text>
      
      <!-- Tiny randomized safety fibers glowing green and yellow under UV -->
      <path d="M 80,40 Q 85,38 90,45" fill="none" stroke="%233dfa64" stroke-width="1.5" filter="drop-shadow(0px 0px 2px %233dfa64)"/>
      <path d="M 420,190 Q 425,195 430,191" fill="none" stroke="%23f7d147" stroke-width="1.5" filter="drop-shadow(0px 0px 2px %23f7d147)"/>
      <path d="M 230,120 Q 228,125 235,123" fill="none" stroke="%233dfa64" stroke-width="1.5" filter="drop-shadow(0px 0px 2px %233dfa64)"/>
      <path d="M 520,70 Q 525,65 522,75" fill="none" stroke="%23ff3385" stroke-width="1.5" filter="drop-shadow(0px 0px 2px %23ff3385)"/>
      <path d="M 180,220 Q 185,223 182,228" fill="none" stroke="%23f7d147" stroke-width="1.5" filter="drop-shadow(0px 0px 2px %23f7d147)"/>

      <!-- Faint glowing numeric indicators -->
      <text x="50" y="240" font-family="sans-serif" font-size="44" font-weight="900" fill="%2322223c">100</text>
      <text x="500" y="80" font-family="sans-serif" font-size="44" font-weight="900" fill="%2322223c">100</text>
      
      <!-- Faint serial number overlay (non-reactive but visible in low UV ambient glow) -->
      <text x="80" y="55" font-family="'Courier New', monospace" font-size="14" fill="%231a542b" letter-spacing="2">LF57891234F</text>
      <text x="420" y="245" font-family="'Courier New', monospace" font-size="14" fill="%231a542b" letter-spacing="2">LF57891234F</text>

      <text x="300" y="260" font-family="sans-serif" font-size="10" fill="%233dfa64" opacity="0.6" font-weight="bold" text-anchor="middle">GENUINE UV FLUORESCENCE</text>
    </svg>`
  },
  usd_100_fake_washed_uv: {
    denom: "100",
    name: "Washed $100 Fraud bill under Ultraviolet (Blue $5 Thread!)",
    data: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="600" height="280" viewBox="0 0 600 280">
      <rect width="600" height="280" fill="%23101024" rx="10" stroke="%233e1414" stroke-width="4"/>
      <!-- Soft purple fake sheet brightness (shows bleached paper, too glowing/bright blue instead of dull blacklight background) -->
      <rect x="15" y="15" width="570" height="250" fill="%2320204c" fill-opacity="0.3"/>
      
      <!-- MISMATCHED BLUE THREAD ON RIGHT SIDE -->
      <!-- A genuine $100 must glow pink and sit to the left of the face. An original $5 glows blue and is located on the right side. -->
      <!-- This is a major counterfeit alarm! -->
      <rect x="378" y="15" width="8" height="250" fill="%233385ff" opacity="0.95" filter="drop-shadow(0px 0px 8px %233385ff)"/>
      <text x="382" y="140" fill="%23ffffff" font-family="sans-serif" font-weight="bold" font-size="6" text-anchor="middle" transform="rotate(270, 382, 140)">USA FIVE • USA FIVE</text>
      <text x="382" y="70" fill="%23ffffff" font-family="sans-serif" font-weight="bold" font-size="6" text-anchor="middle" transform="rotate(270, 382, 70)">USA FIVE</text>
      
      <!-- Faint overprinted $100 details clash with original $5 layout under UV -->
      <text x="50" y="240" font-family="sans-serif" font-size="44" font-weight="900" fill="%233b2a2a" opacity="0.5">100</text>
      
      <!-- Warning indicators glowing suspicious -->
      <g transform="translate(10, 10) scale(0.6)">
        <path d="M30 15 L55 25 L55 55 Q55 75 30 85 Q5 75 5 55 L5 25 Z" fill="%23e74c3c" stroke="%23ffffff" stroke-width="2" filter="drop-shadow(0 0 5px %23e74c3c)"/>
        <text x="30" y="55" fill="%23ffffff" font-family="sans-serif" font-size="20" font-weight="bold" text-anchor="middle">UV ALARM</text>
      </g>

      <text x="300" y="260" font-family="sans-serif" font-size="10" fill="%23ff3333" font-weight="bold" text-anchor="middle">WASHED PAPER DETECTED: ORIGINALLY A $5 BILL</text>
    </svg>`
  },
  eur_50_genuine_uv: {
    denom: "50",
    name: "Genuine $50 under Ultraviolet (Glowing Stars & Motifs)",
    data: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="600" height="280" viewBox="0 0 600 280">
      <rect width="600" height="280" fill="%230a0a14" rx="10" stroke="%231e1e30" stroke-width="4"/>
      
      <!-- Glowing European Union flag circular stars under blacklight -->
      <g transform="translate(90, 80)">
        <circle cx="0" cy="0" r="28" fill="none" stroke="%232c2c48" stroke-width="1" stroke-dasharray="2 4"/>
        <!-- Fluorescent Orange Stars in Europe circle -->
        <polygon points="0,-16 3,-8 11,-8 5,0 7,8 0,4 -7,8 -5,0 -11,-8 -3,-8" fill="%23ff6600" filter="drop-shadow(0 0 4px %23ff6600)"/>
        <polygon points="12,-11 14,-3 22,-3 16,5 18,13 11,9 4,13 6,5 0,-3 8,-3" fill="%23ff6600" filter="drop-shadow(0 0 4px %23ff6600)" transform="rotate(30)"/>
        <polygon points="-12,-11 -14,-3 -22,-3 -16,5 -18,13 -11,9 -4,13 -6,5 0,-3 -8,-3" fill="%23ff6600" filter="drop-shadow(0 0 4px %23ff6600)" transform="rotate(-30)"/>
      </g>
      
      <!-- Glowing Neon Green Large motifs in the center panel -->
      <circle cx="280" cy="140" r="50" fill="none" stroke="%233dfa64" stroke-width="3" stroke-dasharray="15 8" filter="drop-shadow(0 0 8px %233dfa64)"/>
      <circle cx="280" cy="140" r="25" fill="none" stroke="%23ff3385" stroke-width="1.5" stroke-dasharray="5 5" filter="drop-shadow(0 0 4px %23ff3385)"/>
      
      <!-- Glowing neon green numeric denomination indices -->
      <text x="60" y="230" font-family="sans-serif" font-size="48" font-weight="900" fill="%233dfa64" filter="drop-shadow(0 0 6px %233dfa64)">50</text>
      <text x="510" y="80" font-family="sans-serif" font-size="40" font-weight="950" fill="%233dfa64" filter="drop-shadow(0 0 6px %233dfa64)">50</text>
      
      <!-- Embedded vertical thread barely glowing (dull brown/black line blocking light) -->
      <line x1="330" y1="15" x2="330" y2="265" stroke="%23ffffff" stroke-width="2.5" opacity="0.15"/>

      <text x="300" y="260" font-family="sans-serif" font-size="10" fill="%233dfa64" font-weight="bold" text-anchor="middle">EUROPE MULTI-COLOR UV COMPLIANT</text>
    </svg>`
  }
};
