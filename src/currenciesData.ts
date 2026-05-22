import { CurrencyDetails } from "./types";

export const currenciesData: CurrencyDetails[] = [
  {
    code: "USD",
    name: "United States Dollar",
    symbol: "$",
    country: "United States",
    denominations: [
      {
        value: "100",
        label: "$100 (Franklin)",
        portrait: "Benjamin Franklin",
        colorTheme: "emerald",
        frontColor: "#e6ede2",
        hotspots: [
          {
            id: "usd-100-3d-ribbon",
            title: "3D Security Ribbon",
            description: "A wide blue ribbon woven into the middle paper (not printed on it). When tilted, the bells change to 100s and move back and forth in opposite directions.",
            physicalAction: "Tilt the bill forward and backward",
            detectorLabel: "Color-shift",
            x: 38,
            y: 45
          },
          {
            id: "usd-100-watermark",
            title: "Benjamin Franklin Watermark",
            description: "A faint, translucent image of Benjamin Franklin in the blank space on the right, matching the main portrait. Visible from both sides of the note.",
            physicalAction: "Hold the bill up to a background light",
            detectorLabel: "Watermark",
            x: 82,
            y: 45
          },
          {
            id: "usd-100-inkwell",
            title: "Color-Shifting Inkwell & Bell",
            description: "Contains a color-shifting bell inside a copper-colored inkwell. Looking at it from an angle makes the bell shift from copper to bright green, making the bell 'disappear' into the inkwell.",
            physicalAction: "Tilt the bill to change viewing angle",
            detectorLabel: "Color-shift",
            x: 58,
            y: 65
          },
          {
            id: "usd-100-uv-thread",
            title: "Fluorescent UV Security Thread",
            description: "An embedded polymer strip on the left side of the portrait. Under ultraviolet blacklight, it glows bright fluorescent pink, with printed text reading 'USA 100'.",
            physicalAction: "Pass the bill under a UV blacklight scanner",
            detectorLabel: "Thread",
            x: 23,
            y: 50,
            uvColor: "#ff4d94"
          },
          {
            id: "usd-100-raised-ink",
            title: "Intaglio Raised Printing",
            description: "Run your fingers along Franklin's shoulder. The surface will feel distinctly rough and raised. Intaglio plates are impossible to replicate on standard office LaserJet scanners.",
            physicalAction: "Rub your fingernail across Franklin's vest",
            detectorLabel: "Intaglio Ink",
            x: 50,
            y: 40
          },
          {
            id: "usd-100-microprint",
            title: "Microprinting",
            description: "Extremely tiny printed lettering readable only with a magnifying glass. Text 'THE UNITED STATES OF AMERICA' is printed on Franklin's jacket collar, and 'USA 100' is in the blank space border.",
            physicalAction: "Examine with a magnifying loop",
            detectorLabel: "Microprint",
            x: 46,
            y: 78
          }
        ]
      },
      {
        value: "50",
        label: "$50 (Grant)",
        portrait: "Ulysses S. Grant",
        colorTheme: "rose",
        frontColor: "#ede4e1",
        hotspots: [
          {
            id: "usd-50-watermark",
            title: "Ulysses S. Grant Watermark",
            description: "A translucent watermark silhouette of President Grant embedded on the right margin. Should match the official portrait and feel integrated within the linen fabric.",
            physicalAction: "Hold the bill up to any white light source",
            detectorLabel: "Watermark",
            x: 82,
            y: 45
          },
          {
            id: "usd-50-color-numeral",
            title: "Color-Shifting Numeral 50",
            description: "The large '50' numeral in the lower-right corner shifts from copper-brown to forest-green when tilted.",
            physicalAction: "Tilt the bill horizontally",
            detectorLabel: "Color-shift",
            x: 85,
            y: 80
          },
          {
            id: "usd-50-uv-thread",
            title: "Yellow UV Security Thread",
            description: "Vertical embedded thread running along the right side of the main portrait. When exposed to UV light, it glows bright yellow.",
            physicalAction: "Shine a UV blacklight keylight",
            detectorLabel: "Thread",
            x: 63,
            y: 50,
            uvColor: "#ffeb3b"
          },
          {
            id: "usd-50-star-microprint",
            title: "Blue Background Stars & Microprinting",
            description: "Fine blue microprinted details 'FIFTY' and 'USA' are written inside the blue stars and on both left and right margin decorations.",
            physicalAction: "Look closely under high magnification",
            detectorLabel: "Microprint",
            x: 32,
            y: 32
          }
        ]
      },
      {
        value: "20",
        label: "$20 (Jackson)",
        portrait: "Andrew Jackson",
        colorTheme: "teal",
        frontColor: "#e1edea",
        hotspots: [
          {
            id: "usd-20-watermark",
            title: "Andrew Jackson Watermark",
            description: "Translucent watermark of Andrew Jackson in the right-side blank margin, visible from both sides in backlight.",
            physicalAction: "Hold against light",
            detectorLabel: "Watermark",
            x: 80,
            y: 45
          },
          {
            id: "usd-20-color-numeral",
            title: "Color-Shifting Numeral 20",
            description: "The metallic '20' on the lower-right shifts from copper to bright green when you tilt the banknote.",
            physicalAction: "Tilt the note",
            detectorLabel: "Color-shift",
            x: 84,
            y: 80
          },
          {
            id: "usd-20-uv-thread",
            title: "Green UV Security Thread",
            description: "A vertical polymer strip located to the left of the Jackson portrait. Under UV light, it fluoresces deep green, with text 'USA TWENTY' printed inside.",
            physicalAction: "Examine under UV light",
            detectorLabel: "Thread",
            x: 28,
            y: 50,
            uvColor: "#4caf50"
          },
          {
            id: "usd-20-eagle-shield",
            title: "Federal Reserve Eagle Graphic",
            description: "Large green background eagle printed to the left of Jackson's portrait is rendered in sharp intaglio printing, showing distinct paper texture and metallic detail.",
            physicalAction: "Feel the paper surface with your fingertip",
            detectorLabel: "Intaglio Ink",
            x: 60,
            y: 35
          }
        ]
      }
    ]
  },
  {
    code: "EUR",
    name: "Euro",
    symbol: "$",
    country: "European Union",
    denominations: [
      {
        value: "50",
        label: "$50 (Renaissance)",
        portrait: "Europa Mitologique",
        colorTheme: "amber",
        frontColor: "#f6ede2",
        hotspots: [
          {
            id: "eur-50-hologram-stripe",
            title: "Europa Portrait Hologram",
            description: "A holographic stripe on the right shows a portrait of Europa, an architectural window, and the large numeral '50'. Tilting creates rainbow shifts.",
            physicalAction: "Tilt the banknote",
            detectorLabel: "Hologram",
            x: 82,
            y: 45
          },
          {
            id: "eur-50-emerald-numeral",
            title: "Emerald Color-Shift 50",
            description: "A shiny number '50' in the bottom-left corner. It displays an up-and-down light effect and shifts in color from emerald green to deep metallic blue.",
            physicalAction: "Tilt the bill forward and backward",
            detectorLabel: "Color-shift",
            x: 15,
            y: 82
          },
          {
            id: "eur-50-watermark",
            title: "Watermark with Window",
            description: "Holding the note up to light reveals a translucent portrait of Europa and architectural window frame inside the center-left pane.",
            physicalAction: "Hold the note to sunlight",
            detectorLabel: "Watermark",
            x: 24,
            y: 45
          },
          {
            id: "eur-50-uv-glow",
            title: "Ultraviolet Fluorescent Motifs",
            description: "Under UV blacklight, the stars on the EU Flag, circular motifs, and fibers within the paper glow intensely in bright orange, blue, and fluorescent green.",
            physicalAction: "Place banknote under UV lamp",
            detectorLabel: "UV Glow",
            x: 50,
            y: 20,
            uvColor: "#3dfa64"
          }
        ]
      },
      {
        value: "20",
        label: "$20 (Gothic)",
        portrait: "Europa Mitologique",
        colorTheme: "blue",
        frontColor: "#e2ecf6",
        hotspots: [
          {
            id: "eur-20-hologram-window",
            title: "Portrait Window Hologram",
            description: "A clear, transparent window in the hologram. Held up to light, it reveals a portrait of Europa, visible from both sides.",
            physicalAction: "Hold up to light and look at hologram",
            detectorLabel: "Hologram",
            x: 82,
            y: 25
          },
          {
            id: "eur-20-emerald-numeral",
            title: "Emerald Color-Shift 20",
            description: "The emerald-green '20' changes to dark blue when tilted, casting a distinct roll of shiny light across the numbers.",
            physicalAction: "Tilt the note to catch reflections",
            detectorLabel: "Color-shift",
            x: 15,
            y: 82
          },
          {
            id: "eur-20-watermark",
            title: "Europa Watermark Profile",
            description: "Translucent profile portrait of Europa and a soft representation of a gothic window inside the paper.",
            physicalAction: "Check watermark in backlight",
            detectorLabel: "Watermark",
            x: 24,
            y: 45
          }
        ]
      }
    ]
  },
  {
    code: "GBP",
    name: "British Pound Sterling",
    symbol: "$",
    country: "United Kingdom",
    denominations: [
      {
        value: "20",
        label: "$20 (J.M.W. Turner)",
        portrait: "Queen Elizabeth II / King Charles III",
        colorTheme: "purple",
        frontColor: "#ece2f6",
        hotspots: [
          {
            id: "gbp-20-hologram-window",
            title: "Interactive Foil Hologram Window",
            description: "A large see-through polymer window. Tilting it swaps the text between 'Twenty' and 'Pounds' and reveals a highly detailed 3D gold and blue metallic coronation crown.",
            physicalAction: "Tilt the polymer note from side to side",
            detectorLabel: "Hologram",
            x: 75,
            y: 35
          },
          {
            id: "gbp-20-turner-foil",
            title: "Purple Foil Palette Patch",
            description: "A round, shiny purple foil patch on the corner containing initials 'T'. Modelled after artist J.M.W. Turner's actual watercolor palette.",
            physicalAction: "Tilt the bill to inspect foil alignment",
            detectorLabel: "Hologram",
            x: 20,
            y: 75
          },
          {
            id: "gbp-20-uv-numeral",
            title: "Glowing UV Numeral 20",
            description: "Under ultraviolet light, a large numeral '20' glows brilliantly in neon red and green, layered over the face portrait background.",
            physicalAction: "Inspect under a UV light source",
            detectorLabel: "UV Glow",
            x: 48,
            y: 45,
            uvColor: "#ff3333"
          },
          {
            id: "gbp-20-polymer-border",
            title: "Polymer Tactile Raised Ink",
            description: "The word 'Bank of England' along the top is written in thick intaglio ink. If run against grease or standard printer ink, it will not rub off; genuine polymer feels incredibly crisp.",
            physicalAction: "Run finger across Bank of England header",
            detectorLabel: "Intaglio Ink",
            x: 50,
            y: 12
          }
        ]
      },
      {
        value: "10",
        label: "$10 (Jane Austen)",
        portrait: "Queen Elizabeth II",
        colorTheme: "orange",
        frontColor: "#eedebd",
        hotspots: [
          {
            id: "gbp-10-foil-crown",
            title: "Coronation Crown Foil",
            description: "A 3D gold foil crown located on the top left. Highly raised 3D texture, with a silver reflective base under tilt.",
            physicalAction: "Tilt to inspect the crown reflective silver",
            detectorLabel: "Hologram",
            x: 22,
            y: 22
          },
          {
            id: "gbp-10-window",
            title: "Translucent Austen Window",
            description: "Double see-through polymer pane with gold and silver depictions on the border, showing the Winchester Cathedral outline.",
            physicalAction: "Hold banknote against a dark surface to see window transparency",
            detectorLabel: "Watermark",
            x: 72,
            y: 40
          },
          {
            id: "gbp-10-uv-number",
            title: "Glowing UV 10",
            description: "Under blacklight, the number '10' glows intensely in dual green and red pigments.",
            physicalAction: "Shine ultraviolet blacklight",
            detectorLabel: "UV Glow",
            x: 48,
            y: 45,
            uvColor: "#4caf50"
          }
        ]
      }
    ]
  },
  {
    code: "CAD",
    name: "Canadian Dollar",
    symbol: "$",
    country: "Canada",
    denominations: [
      {
        value: "100",
        label: "$100 (Borden)",
        portrait: "Sir Robert Borden",
        colorTheme: "bronze",
        frontColor: "#ede1ce",
        hotspots: [
          {
            id: "cad-100-metallic-strip",
            title: "Holographic Metallic Strip Window",
            description: "A large vertically woven polymer window containing complex metallic portraits of Borden and visual architectures that reverse colors and flow metallic gold when tilted.",
            physicalAction: "Tilt the polymer bill sideways",
            detectorLabel: "Hologram",
            x: 74,
            y: 50
          },
          {
            id: "cad-100-maple-leaf",
            title: "Frosted Translucent Maple Leaf",
            description: "A small frosted maple leaf outline with a clear window. Looking through it at a small point-light reveals an array of microscopic numbers matching the denomination '100'.",
            physicalAction: "Examine point-light through the maple leaf",
            detectorLabel: "Watermark",
            x: 20,
            y: 25
          },
          {
            id: "cad-100-uv-glow",
            title: "Fluorescent BANK OF CANADA Text",
            description: "When exposed to UV light, the words 'BANK OF CANADA' and 'BANQUE DU CANADA' fluoresces in high-intensity yellow-green inside the bottom left blank space.",
            physicalAction: "Place under UV lamp",
            detectorLabel: "UV Glow",
            x: 35,
            y: 75,
            uvColor: "#d4ff33"
          }
        ]
      }
    ]
  },
  {
    code: "AUD",
    name: "Australian Dollar",
    symbol: "$",
    country: "Australia",
    denominations: [
      {
        value: "50",
        label: "$50 (Unaipon)",
        portrait: "David Unaipon",
        colorTheme: "amber",
        frontColor: "#ebdcb9",
        hotspots: [
          {
            id: "aud-50-vertical-window",
            title: "Top-to-Bottom Clear Window",
            description: "A full-height vertical translucent polycarbonate window. Contains a glowing black swan hologram that shifts direction and displays colorful holographic star effects.",
            physicalAction: "Hold up and tilt the polymer sheet",
            detectorLabel: "Hologram",
            x: 50,
            y: 50
          },
          {
            id: "aud-50-rolling-number",
            title: "Tactile Rolling Color Numeral",
            description: "The '50' numeral in the top corner has a shiny rolling band effect. Tilting the bill moves a band of emerald light up and down across the digits.",
            physicalAction: "Tilt the banknote front to back",
            detectorLabel: "Color-shift",
            x: 82,
            y: 20
          },
          {
            id: "aud-50-uv-swan",
            title: "Glowing UV Swan Motif",
            description: "Under UV light, a prominent native swan graphic fluoresces in high-intensity green and yellow in the center-left pane.",
            physicalAction: "Check central panel using UV light",
            detectorLabel: "UV Glow",
            x: 22,
            y: 55,
            uvColor: "#b2ff59"
          }
        ]
      }
    ]
  }
];
