export type OptionIconKey =
  | "box"
  | "sparkles"
  | "film"
  | "package"
  | "printer"
  | "layers"
  | "grid"
  | "flask"
  | "shield"
  | "boxes"
  | "sticker"
  | "tags"
  | "bag";

export interface OptionItem {
  name: string;
  desc: string;
  weight?: string;
  finish?: string;
  tags?: string[];
  accent?: string;
  image?: string;
}

export interface OptionCategory {
  id: string;
  name: string;
  icon: OptionIconKey;
  items: OptionItem[];
}

export const OPTIONS_CATEGORIES: OptionCategory[] = [
  {
    id: "paperboard-type",
    name: "Paperboard type",
    icon: "box",
    items: [
      {
        name: "SBS C1S (Coated One Side)",
        desc: "Premium virgin bleached pulp coated on one side for razor-sharp CMYK graphics and structural rigidity.",
        weight: "200-400 gsm",
        finish: "Glossy",
        tags: ["EXCELLENT PRINT", "FSC AVAILABLE", "FOOD SAFE"],
        accent: "#53A4CF",
        image: "/images/textile-home.jpg",
      },
      {
        name: "SBS C2S (Coated Two Sides)",
        desc: "Double-sided clay-coated virgin board for luxury cartons, sleeves, and inserts printed inside and out.",
        weight: "250-400 gsm",
        finish: "Smooth Satin",
        tags: ["DOUBLE SIDED", "FSC AVAILABLE", "HIGH BRIGHTNESS"],
        accent: "#DA5B9B",
      },
      {
        name: "CCNB (Clay-Coated Newsback)",
        desc: "Economical recycled paperboard with a smooth white clay-coated printing surface and grey recycled back.",
        weight: "300-500 gsm",
        finish: "Coated Front",
        tags: ["RECYCLED CORE", "COST EFFECTIVE", "HIGH STIFFNESS"],
        accent: "#F3D573",
      },
      {
        name: "Fully Recycled CCNB",
        desc: "100% post-consumer recycled fiber engineered for sustainable folding cartons and retail sleeves.",
        weight: "300-450 gsm",
        finish: "Matte Coated",
        tags: ["100% RECYCLED", "ECO FRIENDLY", "RETAIL READY"],
        accent: "#0F5A45",
      },
      {
        name: "Natural Brown Kraft",
        desc: "Unbleached virgin kraft paperboard delivering high tear resistance and an authentic organic aesthetic.",
        weight: "250-400 gsm",
        finish: "Natural Uncoated",
        tags: ["HIGH TEAR", "BIODEGRADABLE", "ORGANIC LOOK"],
        accent: "#C68B59",
      },
      {
        name: "White Kraft",
        desc: "Bleached high-strength kraft board combining natural fiber toughness with crisp white printability.",
        weight: "250-380 gsm",
        finish: "Crisp Matte",
        tags: ["HIGH STRENGTH", "CLEAN PRINT", "FSC AVAILABLE"],
        accent: "#E5E5E0",
      },
      {
        name: "Black Kraft",
        desc: "Deep dyed-through black paperboard ideal for metallic hot foil stamping, white ink, and luxury hang tags.",
        weight: "300-450 gsm",
        finish: "Deep Matte",
        tags: ["DYED THROUGH", "FOIL READY", "LUXURY GRADE"],
        accent: "#FFFFFF",
        image: "/images/garment.jpg",
      },
      {
        name: "Uncoated Unbleached Kraft",
        desc: "Raw tactile unbleached board with zero optical brighteners for minimalist eco-conscious packaging.",
        weight: "280-400 gsm",
        finish: "Raw Tactile",
        tags: ["PLASTIC FREE", "ZERO OBA", "COMPOSTABLE"],
        accent: "#A67B5B",
      },
      {
        name: "Clay-coated Kraft Back",
        desc: "High-strength unbleached kraft core paired with a smooth white clay-coated top sheet for vivid graphics.",
        weight: "300-450 gsm",
        finish: "Smooth Top",
        tags: ["WET STRENGTH", "BEVERAGE GRADE", "HEAVY DUTY"],
        accent: "#53A4CF",
      },
      {
        name: "Clay Natural Kraft",
        desc: "Natural brown kraft back with a light clay-coated printing face for sharp contrast and organic warmth.",
        weight: "280-400 gsm",
        finish: "Semi-Matte",
        tags: ["HIGH CONTRAST", "RECYCLABLE", "CRAFT APPEAL"],
        accent: "#C68B59",
      },
      {
        name: "Metallic",
        desc: "Mirror-finish silver or gold laminated paperboard that creates unmistakable shelf brilliance.",
        weight: "280-380 gsm",
        finish: "Metallic Foil",
        tags: ["HIGH IMPACT", "LUXURY RETAIL", "UV PRINTABLE"],
        accent: "#F3D573",
        image: "/images/luxury.jpg",
      },
      {
        name: "Holographic",
        desc: "Diffractive rainbow-sheen laminated board engineered for cosmetics, fragrance, and anti-counterfeit packs.",
        weight: "300-380 gsm",
        finish: "Holographic",
        tags: ["IRIDESCENT", "ANTI-COUNTERFEIT", "SHELF STANDOUT"],
        accent: "#DA5B9B",
      },
      {
        name: "Textured",
        desc: "Embossed linen, laid, and felt-marked specialty boards offering refined tactile depth.",
        weight: "300-400 gsm",
        finish: "Linen / Felt",
        tags: ["TACTILE FEEL", "PREMIUM RIGID", "BESPOKE LOOK"],
        accent: "#A3A3A3",
      },
    ],
  },
  {
    id: "coating-type",
    name: "Coating type",
    icon: "sparkles",
    items: [
      {
        name: "UV Coating",
        desc: "High-gloss ultraviolet-cured liquid coating that seals ink and delivers brilliant optical clarity.",
        accent: "#53A4CF",
      },
      {
        name: "Spot Gloss UV",
        desc: "Precision-registered raised gloss varnish applied selectively over logos and imagery for tactile contrast.",
        accent: "#DA5B9B",
      },
      {
        name: "Soft Touch Coating",
        desc: "Water-based velvety matte finish offering a warm, suede-like hand feel without plastic film.",
        accent: "#F3D573",
      },
      {
        name: "Varnish",
        desc: "Inline aqueous or oil-based matte, satin, or gloss press varnish protecting against scuffing.",
        accent: "#FFFFFF",
      },
    ],
  },
  {
    id: "lamination-type",
    name: "Lamination type",
    icon: "film",
    items: [
      {
        name: "Lamination",
        desc: "Standard thermal matte or gloss BOPP film bonded to paperboard for moisture and tear protection.",
        accent: "#53A4CF",
      },
      {
        name: "Anti-scratch Lamination",
        desc: "Hardened matte surface film engineered to resist scuff marks during international freight and retail handling.",
        accent: "#DA5B9B",
      },
      {
        name: "Soft Touch / Silk Lamination",
        desc: "Luxurious velvet-matte film delivering rich black depth and an unmistakable premium unboxing feel.",
        accent: "#F3D573",
      },
    ],
  },
  {
    id: "premium-finishes-type",
    name: "Premium finishes type",
    icon: "package",
    items: [
      {
        name: "Hot Foil Stamping",
        desc: "Heat-and-pressure metallic foil transfer in gold, silver, rose gold, copper, or matte black.",
        accent: "#F3D573",
        image: "/images/luxury.jpg",
      },
      {
        name: "Cold Foil Printing",
        desc: "Inline UV-cured metallic foil enabling halftone gradients and intricate metallic overprints.",
        accent: "#53A4CF",
      },
      {
        name: "Blind Embossing",
        desc: "Raised 3D sculpted brand crests pressed into board without ink for understated architectural elegance.",
        accent: "#FFFFFF",
      },
      {
        name: "Blind Debossing",
        desc: "Recessed impression pressed cleanly into heavy card or rigid wraps for crisp tactile depth.",
        accent: "#A3A3A3",
      },
      {
        name: "Registered Embossing",
        desc: "Multi-level embossed relief aligned precisely with printed graphics for lifelike dimension.",
        accent: "#DA5B9B",
      },
      {
        name: "Combination Embossing",
        desc: "Single-pass hot foil stamping paired with sculpted embossing for flagship luxury packaging.",
        accent: "#F3D573",
      },
      {
        name: "Window Patching",
        desc: "Precision die-cut display windows sealed with crystal-clear PET or biodegradable PLA film.",
        accent: "#53A4CF",
      },
    ],
  },
  {
    id: "printing",
    name: "Printing",
    icon: "printer",
    items: [
      {
        name: "Offset Print",
        desc: "High-definition sheetfed litho printing with CMYK + Pantone spot inks for long-run consistency.",
        accent: "#53A4CF",
      },
      {
        name: "Digital Print",
        desc: "Plate-free short-run and variable-data printing ideal for prototypes, regional SKUs, and rapid launches.",
        accent: "#DA5B9B",
      },
      {
        name: "UV Print",
        desc: "Instant UV-cured ink technology for non-absorbent metallic, plastic, and specialty dark substrates.",
        accent: "#F3D573",
      },
    ],
  },
  {
    id: "corrugated-types",
    name: "Corrugated types",
    icon: "layers",
    items: [
      {
        name: "Natural Kraft Board",
        desc: "Strong unbleached corrugated liner engineered for heavy-duty shipping cartons and eco mailers.",
        accent: "#C68B59",
      },
      {
        name: "Oyster White Board",
        desc: "Mottled semi-white outer liner balancing clean print contrast with recycled cost efficiency.",
        accent: "#D4D4D0",
      },
      {
        name: "Kemi White Board",
        desc: "Smooth clay-coated white top liner delivering near-offset print sharpness on corrugated boxes.",
        accent: "#53A4CF",
      },
      {
        name: "Bleached White Board",
        desc: "Bright white virgin outer liner built for crisp retail mailers and point-of-sale displays.",
        accent: "#FFFFFF",
      },
    ],
  },
  {
    id: "fluted-grades",
    name: "Fluted Grades",
    icon: "grid",
    items: [
      {
        name: "A-Flute",
        desc: "4.8mm thick flute offering maximum cushioning and vertical compression for fragile shipments.",
        accent: "#53A4CF",
      },
      {
        name: "B-Flute",
        desc: "3.0mm versatile flute combining strong crush resistance with clean die-cutting for shippers and PDQs.",
        accent: "#DA5B9B",
      },
      {
        name: "C-Flute",
        desc: "4.0mm industry-standard master carton flute for stacking strength and transit protection.",
        accent: "#F3D573",
      },
      {
        name: "E-Flute",
        desc: "1.5mm micro-flute ideal for litho-laminated D2C mailers and high-graphic retail boxes.",
        accent: "#0F5A45",
      },
      {
        name: "F-Flute",
        desc: "0.8mm ultra-thin micro-flute replacing heavy paperboard where crisp folding and rigidity meet.",
        accent: "#FFFFFF",
      },
    ],
  },
  {
    id: "plastic",
    name: "Plastic",
    icon: "flask",
    items: [
      {
        name: "PET",
        desc: "Crystal-clear, recyclable polyester film and thermoformed trays for high-visibility retail packs.",
        accent: "#53A4CF",
      },
      {
        name: "HDPE",
        desc: "High-density polyethylene offering chemical resistance and rigid durability for industrial goods.",
        accent: "#A3A3A3",
      },
      {
        name: "PVC",
        desc: "Transparent rigid sheeting for folding clear boxes and heat-sealed retail blister packs.",
        accent: "#DA5B9B",
      },
      {
        name: "LDPE",
        desc: "Flexible low-density polyethylene liners, garment polybags, and moisture-barrier wraps.",
        accent: "#F3D573",
      },
      {
        name: "PP",
        desc: "Tough polypropylene for living-hinge cases, frosted sleeves, and waterproof packaging.",
        accent: "#FFFFFF",
      },
      {
        name: "PLA",
        desc: "Plant-derived compostable bioplastic film for eco-friendly clear carton windows.",
        accent: "#0F5A45",
      },
    ],
  },
  {
    id: "foam",
    name: "Foam",
    icon: "shield",
    items: [
      {
        name: "PU Foam",
        desc: "Soft open-cell polyurethane cushioning tailored for delicate electronics, glass, and instruments.",
        accent: "#53A4CF",
      },
      {
        name: "EPE Foam",
        desc: "Lightweight closed-cell expanded polyethylene absorbing repeated transit impacts cleanly.",
        accent: "#DA5B9B",
      },
      {
        name: "EVA Foam",
        desc: "High-density CNC-milled charcoal or velvet-topped foam for luxury presentation inserts.",
        accent: "#F3D573",
      },
    ],
  },
  {
    id: "box-types",
    name: "Box Types",
    icon: "boxes",
    items: [
      {
        name: "Friction Fit Tuck Flap",
        desc: "Classic friction-lock tuck top carton ideal for lightweight retail and cosmetic products.",
        accent: "#53A4CF",
      },
      {
        name: "Slit Lock Tuck Flap",
        desc: "Enhanced dust-flap slits lock the lid securely in place without adhesive.",
        accent: "#DA5B9B",
      },
      {
        name: "Gusset Tuck",
        desc: "Reinforced side-gusset folding structure for expandable pouches and soft goods.",
        accent: "#F3D573",
      },
      {
        name: "Seal End",
        desc: "Tamper-evident glued top and bottom flaps engineered for automated high-speed cartoning.",
        accent: "#FFFFFF",
      },
      {
        name: "Partial Overlap Seal End",
        desc: "Overlapping glue flaps providing extra bottom strength for heavier retail items.",
        accent: "#0F5A45",
      },
      {
        name: "Slotted Flap",
        desc: "Interlocking top-and-bottom slotted flaps for quick manual or semi-auto packing.",
        accent: "#53A4CF",
      },
      {
        name: "Full Overlap",
        desc: "Double-thickness full-overlap flaps maximizing edge-crush and stacking performance.",
        accent: "#DA5B9B",
      },
      {
        name: "Flower Petal Top",
        desc: "Decorative interlocking four-petal closure creating a memorable gift unboxing moment.",
        accent: "#F3D573",
      },
      {
        name: "Lock Cap",
        desc: "Secure tab-and-slot cap closure designed for tall bottles, tubes, and cylindrical items.",
        accent: "#FFFFFF",
      },
      {
        name: "Gable Bag Flap",
        desc: "Tapered pinch-top gable silhouette suited for artisan food, bakery, and boutique gifting.",
        accent: "#C68B59",
      },
      {
        name: "Gable Box Handle",
        desc: "Integrated die-cut carry handle built directly into the top structure for grab-and-go retail.",
        accent: "#53A4CF",
      },
    ],
  },
  {
    id: "stickers",
    name: "Stickers",
    icon: "sticker",
    items: [
      {
        name: "PVC Vinyl",
        desc: "Weatherproof, tear-resistant vinyl stickers engineered for outdoor, bottle, and rugged use.",
        accent: "#53A4CF",
        image: "/images/labels.jpg",
      },
      {
        name: "Matte finish",
        desc: "Non-reflective smooth matte stickers that photograph cleanly and pair with minimalist boxes.",
        accent: "#DA5B9B",
      },
      {
        name: "Shine / Gloss",
        desc: "High-luster gloss stickers that amplify vibrant CMYK and metallic foil accents.",
        accent: "#F3D573",
      },
    ],
  },
  {
    id: "labels",
    name: "Labels",
    icon: "tags",
    items: [
      {
        name: "Woven",
        desc: "High-density damask woven neck and care labels crafted for apparel and home textiles.",
        accent: "#53A4CF",
        image: "/images/labels.jpg",
      },
      {
        name: "Taffeta",
        desc: "Crisp, economical printed nylon or polyester taffeta care labels for wash instructions.",
        accent: "#A3A3A3",
      },
      {
        name: "Satin",
        desc: "Silky, soft-edge satin labels providing next-to-skin comfort for garments and bedding.",
        accent: "#DA5B9B",
      },
      {
        name: "Ribbon",
        desc: "Custom-printed grosgrain and satin brand ribbons for luxury gift wrapping and apparel ties.",
        accent: "#F3D573",
      },
    ],
  },
  {
    id: "bag-handles",
    name: "Bag Handles",
    icon: "bag",
    items: [
      {
        name: "Polypropylene Rope",
        desc: "Durable, color-matched braided PP cord handles for retail carrier bags.",
        accent: "#53A4CF",
      },
      {
        name: "Nylon Rope",
        desc: "Smooth, high-tensile nylon cord offering a lustrous finish for boutique shopping bags.",
        accent: "#DA5B9B",
      },
      {
        name: "Cotton Rope",
        desc: "Soft natural twisted or braided cotton cord for sustainable luxury carrier bags.",
        accent: "#E5E5E0",
      },
      {
        name: "Grosgrain Ribbon",
        desc: "Ribbed woven ribbon handles knotted or glued cleanly inside reinforced turn-top bags.",
        accent: "#F3D573",
      },
      {
        name: "Twisted Paper",
        desc: "100% recyclable kraft twisted-paper handles for high-volume eco retail bags.",
        accent: "#C68B59",
      },
      {
        name: "Die-cut",
        desc: "Streamlined integrated punch-out handles with optional folded cardboard reinforcement.",
        accent: "#FFFFFF",
      },
      {
        name: "Flat Paper",
        desc: "Wide folded flat paper handles engineered for heavy takeaway and retail loads.",
        accent: "#0F5A45",
      },
    ],
  },
];
