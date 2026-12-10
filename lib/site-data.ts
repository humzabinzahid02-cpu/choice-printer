export interface ProductCategory {
  slug: string;
  title: string;
  shortDesc: string;
  heroSubtitle: string;
  image?: string;
  accentColor: string;
  highlights: string[];
  specs: {
    category: string;
    items: { name: string; detail: string }[];
  }[];
  faqs: { q: string; a: string }[];
}

export const BRAND = {
  name: "Choice Printers",
  shortName: "Choice Printers",
  slogan: "Transforming Thoughts Into Tangible Prints",
  tagline: "Transforming Thoughts Into Tangible Prints · Over 15 Years of Excellence",
  legalName: "Choice Printers — Manufacturing, Printing & Packaging Services",
  ceo: "Muhammad Imran",
  city: "Faisalabad, Pakistan",
  address: "Chak # 123, JB, Ali Road School Wali Gali, Sidhupura, Faisalabad, Pakistan",
  registeredOfficeAddress: "P-75, Street No. 1, Eid Gah Road, Faisalabad Lyallpur Town, Pakistan",
  emailGeneral: "imran@choice.pk",
  emailQuotes: "imran@choice.pk",
  phonePrimary: "041-2640044",
  phoneSecondary: "+92-321-3690000",
  website: "www.choice.pk",
  established: "2001",
};

export const CLIENT_LOGOS = [
  { name: "LCI (Lucky Core Industries)", logo: "/images/clients/lci.svg" },
  { name: "ICI Pakistan", logo: "/images/clients/ici-pakistan.svg" },
  { name: "Novamed Group of Companies", logo: "/images/clients/novamed.svg" },
  { name: "Searle Pakistan Limited", logo: "/images/clients/searle.svg" },
  { name: "CSH (Caring & Serving Health)", logo: "/images/clients/csh.svg" },
  { name: "Ray Pharma (Pvt) Ltd.", logo: "/images/clients/ray-pharma.svg" },
  { name: "Kohinoor Textile Mills Ltd.", logo: "/images/clients/kohinoor.svg" },
  { name: "National", logo: "/images/clients/national.svg" },
  { name: "Sunnair Textiles", logo: "/images/clients/sunnair.svg" },
  { name: "Maheen Textile Mills (Pvt) Ltd.", logo: "/images/clients/maheen.svg" },
  { name: "Crestex", logo: "/images/clients/crestex.svg" },
  { name: "Sadaqat", logo: "/images/clients/sadaqat.svg" },
  { name: "Royal Home Brands", logo: "/images/clients/royal-home.svg" },
  { name: "Pak Home Textile", logo: "/images/clients/pak-home.svg" },
];

export const TRUSTED_BRANDS = CLIENT_LOGOS.map((c) => c.name);

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    slug: "textile-home-packaging",
    title: "Textile & Home Packaging",
    shortDesc:
      "Precision-engineered belly bands, insert cards, pillowcase sleeves, and rigid bedding boxes tailored for global home textile brands.",
    heroSubtitle:
      "Export-ready structural packaging for bedding, towels, curtains, and homeware collections.",
    image: "/images/textile-home.jpg",
    accentColor: "#53a4cf",
    highlights: [
      "FSC-certified 300–450gsm SBS & Duplex boards",
      "Anti-scuff matte lamination for retail handling",
      "Euro-slot hangers & die-cut swatch windows",
      "Pantone-accurate color matching across batches",
    ],
    specs: [
      {
        category: "Paperboard type",
        items: [
          { name: "Ivory / SBS Board", detail: "300gsm – 400gsm bright white virgin pulp" },
          { name: "Duplex Greyback", detail: "350gsm – 450gsm cost-effective rigid folding" },
          { name: "Recycled Kraft", detail: "300gsm – 380gsm natural unbleached finish" },
        ],
      },
      {
        category: "Coating type",
        items: [
          { name: "Soft-Touch Matte", detail: "Velvet tactile feel with scratch resistance" },
          { name: "Aqueous Matte / Gloss", detail: "Eco-friendly water-based protective seal" },
          { name: "Spot UV", detail: "High-gloss contrast over logos and textile photography" },
        ],
      },
      {
        category: "Structural styles",
        items: [
          { name: "Belly Bands & Sleeves", detail: "Wrap-around bands with interlocking tabs" },
          { name: "Bedding Insert Cards", detail: "High-rigidity cards for polybag & zipper packs" },
          { name: "Window Cartons", detail: "PET/PLA clear window to showcase fabric weave" },
        ],
      },
    ],
    faqs: [
      {
        q: "What minimum order quantity (MOQ) do you require for textile packaging?",
        a: "Standard custom runs start at 1,000 units per SKU, with gang-run options available for multi-size bedding assortments.",
      },
      {
        q: "Can Choice Printer match exact Pantone textile shade cards?",
        a: "Yes. Our prepress team calibrates spectrophotometer targets against your physical fabric swatches and Pantone references.",
      },
      {
        q: "Do you provide physical structural samples before mass production?",
        a: "Every order includes a digital 3D proof and optional CAD-cut physical dummy or wet-proof sample prior to plate making.",
      },
    ],
  },
  {
    slug: "garment-packaging",
    title: "Garment Packaging",
    shortDesc:
      "Custom shirt boxes, woven & printed hang tags, size stickers, and branded apparel mailers built for fashion & streetwear labels.",
    heroSubtitle:
      "Elevate every unboxing touchpoint from retail rack hang tags to e-commerce mailer boxes.",
    image: "/images/garment.jpg",
    accentColor: "#da5b9b",
    highlights: [
      "Multi-layer laminated hang tags up to 700gsm",
      "Custom corrugated E-flute & B-flute apparel mailers",
      "Precision eyeleting, stringing & safety-pinning",
      "FSC-certified tissue paper & belly bands",
    ],
    specs: [
      {
        category: "Paperboard type",
        items: [
          { name: "Duplex Cotton / Black", detail: "600gsm – 700gsm thick dyed-through cards" },
          { name: "E-Flute Corrugated", detail: "1.5mm micro-flute for crisp printed mailers" },
          { name: "Art Card", detail: "300gsm – 350gsm smooth coated stock" },
        ],
      },
      {
        category: "Finishes & hardware",
        items: [
          { name: "Hot Foil Stamping", detail: "Gold, silver, rose gold, matte black & holographic" },
          { name: "Blind Deboss / Emboss", detail: "Tactile 3D brand crests on heavy hang tags" },
          { name: "Metal Eyelets", detail: "Brass, gunmetal, and matte black grommets" },
        ],
      },
    ],
    faqs: [
      {
        q: "Can you supply hang tags pre-strung with cotton or wax cord?",
        a: "Yes, we offer automatic and hand-strung tags with cotton, jute, satin ribbon, or custom-dyed elastic cords.",
      },
      {
        q: "Are your apparel mailer boxes strong enough for international courier shipping?",
        a: "Our E-flute and B-flute self-locking mailers pass standard edge-crush and drop tests for global D2C fulfillment.",
      },
    ],
  },
  {
    slug: "luxury-packaging",
    title: "Luxury Packaging",
    shortDesc:
      "Magnetic-closure rigid boxes, two-piece shoulder boxes, velvet/EVA foam inserts, and foil-stamped presentation packaging.",
    heroSubtitle:
      "Architectural rigid packaging crafted for cosmetics, fragrances, watches, and high-value gifting.",
    image: "/images/luxury.jpg",
    accentColor: "#f3d573",
    highlights: [
      "1000gsm – 1500gsm greyboard wrapped in specialty papers",
      "Concealed neodymium magnetic closures",
      "Precision CNC-cut EVA, velvet & molded pulp inserts",
      "Multi-level embossing & metallic foil stamping",
    ],
    specs: [
      {
        category: "Rigid core & wraps",
        items: [
          { name: "1200gsm Kappa Board", detail: "High-density rigid core with crisp 90° V-grooved edges" },
          { name: "Specialty Linen & Buckram", detail: "Textured bookbinding papers in deep blacks & neutrals" },
          { name: "Soft-Touch Matte Wrap", detail: "157gsm art paper with velvety anti-fingerprint film" },
        ],
      },
      {
        category: "Insert engineering",
        items: [
          { name: "High-Density EVA Foam", detail: "Die-cut or CNC-routed cavities with velvet flocking" },
          { name: "Paperboard Partitions", detail: "Plastic-free folded fluted & rigid dividers" },
        ],
      },
    ],
    faqs: [
      {
        q: "Can rigid boxes be shipped flat-packed to save freight?",
        a: "Yes, we manufacture collapsible magnetic rigid boxes with corner adhesive strips so they ship flat and assemble in seconds.",
      },
    ],
  },
  {
    slug: "labels-stickers",
    title: "Labels & Stickers",
    shortDesc:
      "Die-cut roll labels, metallic foil seals, barcode/SKU thermal labels, and woven/printed care labels for apparel & FMCG.",
    heroSubtitle:
      "High-definition rotary, flexo, and offset labels engineered for speed, adhesion, and shelf impact.",
    image: "/images/labels.jpg",
    accentColor: "#53a4cf",
    highlights: [
      "Permanent, removable, freezer-grade & high-tack adhesives",
      "Custom kiss-cut sheets & machine-ready rolls",
      "Variable QR, barcode & sequential numbering",
      "Metallic foil, matte BOPP & waterproof vinyl stocks",
    ],
    specs: [
      {
        category: "Substrates",
        items: [
          { name: "Coated Art Paper", detail: "Semi-gloss & matte paper for dry retail goods" },
          { name: "BOPP & Vinyl", detail: "Waterproof, oil-resistant film for cosmetics & beverages" },
          { name: "Textured Estate Paper", detail: "Uncoated felt-marked stock for artisan bottles" },
        ],
      },
      {
        category: "Finishing",
        items: [
          { name: "Cold & Hot Foil", detail: "Razor-sharp metallic accents on roll or sheet labels" },
          { name: "Matte / Gloss Varnish", detail: "UV-cured scuff protection for automated applicators" },
        ],
      },
    ],
    faqs: [
      {
        q: "Do you supply labels on rolls compatible with automatic labeling machines?",
        a: "Yes—specify your core diameter (typically 76mm / 3-inch), max outer diameter, and unwind direction and we will wind to spec.",
      },
    ],
  },
  {
    slug: "custom-packaging",
    title: "Custom Packaging",
    shortDesc:
      "Bespoke structural engineering, tuck-end folding cartons, gable boxes, and multi-SKU kits built to your exact product geometry.",
    heroSubtitle:
      "Tailored dielines engineered from scratch to protect your product and maximize shelf presence.",
    image: "/images/custom-packaging.png",
    accentColor: "#da5b9b",
    highlights: [
      "In-house CAD structural design & dieline prototyping",
      "Reverse tuck, straight tuck, crash-lock & auto-bottom",
      "Offset CMYK + up to 2 spot Pantone inks in one pass",
      "Optimized sheet layouts to reduce waste and unit cost",
    ],
    specs: [
      {
        category: "Box styles",
        items: [
          { name: "Auto-Lock Bottom", detail: "Fast-assembly base for heavier bottles & jars" },
          { name: "Sleeve & Tray", detail: "Two-piece sliding drawer for kits & electronics" },
          { name: "Gable & Handle Boxes", detail: "Integrated carry handle for retail & food" },
        ],
      },
    ],
    faqs: [
      {
        q: "What if I only have the physical product and no dieline?",
        a: "Send us your product dimensions or physical item—our CAD engineers will create a custom dieline and 3D render free with your order.",
      },
    ],
  },
  {
    slug: "retail-display-packaging",
    title: "Retail & Display Packaging",
    shortDesc:
      "Countertop PDQ trays, shelf-ready packaging (SRP), header cards, and freestanding retail display units built for high-traffic stores.",
    heroSubtitle:
      "Turn retail aisles into brand experiences with sturdy, quick-setup display units.",
    image: "/images/retail-display-packaging.png",
    accentColor: "#f3d573",
    highlights: [
      "Perforated tear-away SRP cartons for fast shelf stocking",
      "Reinforced B-flute & E-flute countertop PDQ displays",
      "High-load capacity tested for retail chains",
      "Flat-packed with visual assembly guides",
    ],
    specs: [
      {
        category: "Display types",
        items: [
          { name: "Countertop PDQ Trays", detail: "Compact point-of-sale trays with removable headers" },
          { name: "Shelf-Ready Cartons", detail: "Zipper-perforated outer cases for instant merchandising" },
          { name: "Blister & Header Cards", detail: "High-bond heat-seal and staple-ready backing cards" },
        ],
      },
    ],
    faqs: [
      {
        q: "Can you meet UK/EU supermarket SRP specifications?",
        a: "Yes, we regularly produce shelf-ready packaging compliant with major UK and European retail chain guidelines.",
      },
    ],
  },
  {
    slug: "eco-friendly-packaging",
    title: "Eco-Friendly Packaging",
    shortDesc:
      "100% recycled kraft, FSC-certified paperboard, soy-based inks, and plastic-free molded or fluted inserts.",
    heroSubtitle:
      "Sustainable packaging that hits strict ESG goals without sacrificing print sharpness or structural strength.",
    image: "/images/eco-friendly-packaging.png",
    accentColor: "#0f5a45",
    highlights: [
      "FSC-certified & 100% post-consumer recycled boards",
      "Soy & vegetable-based offset inks",
      "Plastic-free aqueous barrier coatings",
      "Zero-plastic paperboard internal dividers",
    ],
    specs: [
      {
        category: "Eco materials",
        items: [
          { name: "Uncoated Recycled Kraft", detail: "300gsm – 450gsm biodegradable natural fiber" },
          { name: "FSC Virgin SBS", detail: "Responsibly managed forestry white board" },
        ],
      },
    ],
    faqs: [
      {
        q: "Are your matte coatings recyclable?",
        a: "Our aqueous matte and gloss varnishes are 100% repulpable and recyclable alongside standard paperboard streams.",
      },
    ],
  },
  {
    slug: "business-print-materials",
    title: "Business Print Materials",
    shortDesc:
      "Brand lookbooks, product catalogs, swing manuals, thank-you inserts, and corporate stationery printed with offset precision.",
    heroSubtitle:
      "Consistent brand collateral to accompany every shipment, trade show, and showroom.",
    image: "/images/business-print-materials.png",
    accentColor: "#53a4cf",
    highlights: [
      "Saddle-stitched & perfect-bound catalogs",
      "Heavyweight embossed letterheads & business cards",
      "QR-enabled unboxing & care booklets",
      "Offset litho color consistency",
    ],
    specs: [
      {
        category: "Print formats",
        items: [
          { name: "Lookbooks & Catalogs", detail: "130gsm – 170gsm inner pages with 300gsm matte cover" },
          { name: "Thank-You & Care Cards", detail: "350gsm – 400gsm uncoated or soft-touch cards" },
        ],
      },
    ],
    faqs: [
      {
        q: "Can we bundle print inserts with our box production?",
        a: "Yes—printing your inserts alongside your cartons reduces plate setup and shipping costs.",
      },
    ],
  },
];

export const PROCESS_STEPS = [
  {
    num: "01",
    title: "Inquiry",
    desc: "Share your product dimensions, target quantities, finish preferences, and delivery timeline.",
  },
  {
    num: "02",
    title: "Quote",
    desc: "Receive a transparent, itemized quotation within 24 hours with material and shipping options.",
  },
  {
    num: "03",
    title: "Sampling",
    desc: "Approve your custom CAD dieline, 3D mockup, and physical structural or printed prototype.",
  },
  {
    num: "04",
    title: "Production",
    desc: "Precision offset printing, lamination, foil stamping, die-cutting, and inline QC inspection.",
  },
  {
    num: "05",
    title: "Delivery",
    desc: "Export-grade palletization and global air or sea freight directly to your warehouse or factory.",
  },
];

export const OPTIONS_LIBRARY = [
  {
    category: "Paperboard type",
    items: [
      { name: "SBS / Ivory Board (300–400gsm)", desc: "Bright white virgin fiber ideal for vibrant CMYK & luxury cosmetics." },
      { name: "Duplex Greyback (350–450gsm)", desc: "Economical coated-front board for retail cartons and textile inserts." },
      { name: "Natural Kraft (300–400gsm)", desc: "Unbleached organic brown texture for eco-conscious brands." },
      { name: "Kappa Rigid Greyboard (1000–1500gsm)", desc: "Solid structural core for magnetic and two-piece luxury boxes." },
      { name: "Black Dyed-Through Card (350–700gsm)", desc: "Solid black core with zero white edges for foil-stamped hang tags." },
    ],
  },
  {
    category: "Box Types",
    items: [
      { name: "Reverse & Straight Tuck End", desc: "Classic folding carton for retail shelves and lightweight goods." },
      { name: "Auto-Lock Bottom Carton", desc: "Pre-glued interlocking base built for heavier glass or textile items." },
      { name: "E-Flute Mailer Box", desc: "Self-locking corrugated mailer engineered for e-commerce fulfillment." },
      { name: "Magnetic Closure Rigid Box", desc: "Flagship presentation box with concealed neodymium magnets." },
      { name: "Two-Piece Lid & Base", desc: "Telescoping rigid box for apparel, footwear, and gift sets." },
      { name: "Sleeve & Tray Drawer", desc: "Sliding outer belly band with inner rigid or folded tray." },
    ],
  },
  {
    category: "Coating & Finishes",
    items: [
      { name: "Soft-Touch Matte Lamination", desc: "Velvety anti-scratch matte film with deep black richness." },
      { name: "Gloss Lamination", desc: "High-shine protective film that intensifies saturated photography." },
      { name: "Raised Spot UV", desc: "Tactile high-gloss polymer cured over matte backgrounds." },
      { name: "Hot Foil Stamping", desc: "Metallic gold, silver, rose gold, copper, or holographic foil." },
      { name: "Blind Embossing & Debossing", desc: "Precision brass-die relief without ink for minimalist branding." },
      { name: "Aqueous Eco-Varnish", desc: "Water-based, 100% recyclable protective coat." },
    ],
  },
  {
    category: "Stickers & Labels",
    items: [
      { name: "Die-Cut Vinyl Stickers", desc: "Weatherproof, custom-contoured brand stickers." },
      { name: "Roll Labels (BOPP / Paper)", desc: "Machine-wound rolls for high-speed bottle and jar applicators." },
      { name: "Foil Security Seals", desc: "Tamper-evident and metallic seals for luxury unboxing." },
      { name: "Woven & Satin Care Labels", desc: "Soft-edge apparel care and neck labels." },
    ],
  },
  {
    category: "Inserts & Add-ons",
    items: [
      { name: "CNC EVA Foam Inserts", desc: "Custom-milled charcoal or white foam with optional velvet top." },
      { name: "Fluted Paperboard Dividers", desc: "Plastic-free interlocking partitions for multi-item kits." },
      { name: "PET / Recycled Clear Windows", desc: "Die-cut display windows for retail product visibility." },
      { name: "Custom Ribbons & Twine", desc: "Grosgrain, satin, cotton cord, and metallic eyelets." },
    ],
  },
];

export const CEO_MESSAGE = {
  name: "Muhammad Imran",
  title: "Chief Executive Officer, Choice Printers",
  quote:
    "At Choice Printers, we believe that exceptional presentation does more than contain a product, it narrates the brand's story. Every engagement we undertake is a chance to display dedication, skill, and fresh ideas. We don't just produce prints, we collaborate closely with our clients to actualize their vision with exactness and passion.",
  paragraphs: [
    "We are grateful for the trust and enduring partnerships that have driven our evolution into a prominent player in the printing and packaging sector. Our achievements stem from our skilled workforce, modern production equipment, and unwavering commitment to excellence.",
    "Over the years, we have supported clients across diverse fields—most notably the textile and pharmaceutical industries—delivering packaging solutions that meet strict standards and showcase each brand's individuality. With a forward-looking perspective, we remain focused on innovation, environmental responsibility, and expanding into new global territories.",
  ],
};

export const EXECUTIVE_SUMMARY = {
  headline: "Integrated Packaging & Printing With Over 15 Years of Excellence",
  summary:
    "Choice Printers is a modern printing press in Pakistan's packaging industry, equipped with Amsky CTP, Heidelberg Speedmaster, and Flexo Label Printing technology. Our integrated packaging operations provide a wide range of innovative print and packaging solutions backed by over 15 years of industry experience.",
};

export const MISSION_VISION_VALUES = {
  mission:
    "To provide the best printing services to our clientele by demonstrating responsiveness, diligence, judgments and building on our culture of excellence.",
  vision:
    "We strive to be the highest quality printing company in the country and strive to exceed the expectations of those we partner with by being the best printing service provider our clients have ever had, being the best company our employees have ever worked for and to continuously improve all aspects of our business while building on our culture of excellence.",
  coreValues: [
    "Quality",
    "Client Oriented",
    "Excellence",
    "People",
    "Leadership",
    "Teamwork",
    "Integrity",
    "Diversity",
  ],
};

export const CERTIFICATIONS = [
  {
    name: "FSC® Chain-of-Custody Certified",
    code: "SGSHK-COC-430102",
    standards: "FSC-STD-40-004 V3-1 · FSC-STD-50-001",
    validity: "22 April 2022 – 21 April 2027 (Issue 1)",
    scope:
      "Purchase of FSC Mix and FSC Recycled paper-based raw material and processing & production of FSC Mix & FSC Recycled Printed Products under the transfer system.",
    site: "Chak No. 123 RB Ali Road School Wali Gali, Sidhupura, Faisalabad, Pakistan",
    image: "/images/certificates/fsc-certificate-hd.png",
  },
  {
    name: "OEKO-TEX® Standard 100 Certified",
    code: "21.HPK.61962 (HOHENSTEIN HTTI)",
    standards: "OEKO-TEX® Standard 100 · Product Class I",
    validity: "Certified Textile & Garment Label Production",
    scope:
      "Pigment, flock, printed and woven labels, satin and twill tapes, and ribbons tested for harmful substances across textile and apparel applications.",
    site: "Faisalabad Textile & Label Production Group",
    image: "/images/certificates/oekotex-certificate-hd.png",
  },
];

export const MACHINERY_LIST = [
  { number: "01", name: "CTP Machine", note: "Amsky computer-to-plate prepress imaging" },
  { number: "02", name: "Cutting Machine", note: "Precision guillotine paper & board trimming" },
  { number: "03", name: "Heidelberg 2 Color", note: "High-accuracy offset lithographic press" },
  { number: "04", name: "Roland Favorit", note: "German sheet-fed offset printing press" },
  { number: "05", name: "Solna 125", note: "Commercial single & multi-pass offset press" },
  { number: "06", name: "GTO", note: "Heidelberg GTO precision commercial press" },
  { number: "07", name: "Die Cutting Machine", note: "Custom structural creasing & die-cutting" },
  { number: "08", name: "Pasting Machine", note: "Automated carton folding & side-seam gluing" },
  { number: "09", name: "Paper Folder Machine", note: "High-speed Z-fold, U-fold & pharma leaflet folding" },
  { number: "10", name: "Twill Tape Machine", note: "Woven twill tape & garment trim production" },
  { number: "11", name: "Flexo Machine", note: "Flexographic label & roll printing line" },
  { number: "12", name: "Label Cutting Machine", note: "Precision finishing & cutting for labels and tapes" },
];

export const SERVICES_FEATURES = [
  "Printing in CMYK colour (4 colours)",
  "Print in Grayscale (1 colour)",
  "Single-sided printing",
  "Double-sided printing",
  "Coating (film gloss/matt, foil)",
  "Liquid laminate",
  "Cutting with the OPOS system",
  "Selective varnish (UV)",
  "Punching — cutting punch",
  "Perforation",
  'Folding leaflets ("Z" & "U")',
  "Perfect Binding",
  "Saddle stitching",
  "Spiral Binding",
];

export const SERVICES_PRODUCTS_LIST = [
  "Unit Cartons (Pharmaceuticals)",
  "Master Cartons (Pharmaceuticals)",
  "Leaflets (Pharmaceuticals)",
  "Labels (Pharmaceuticals)",
  "Insert Card",
  "Satin Ribbon Printing",
  "Tyvek Label",
  "Taffeta Label",
  "Woven Label",
  "Twill Tapes",
  "Grosgrain Ribbons",
  "Canvas Tape",
  "Dori / Cords",
  "Tags",
  "Shipping Marks",
  "Barcodes Sticker",
  "Event Brochures",
];

export const FBR_REGISTRATION = {
  registrationNo: "3310009952453",
  referenceNo: "1269850-4",
  taxpayerName: "Muhammad Imran",
  businessName: "CHOICE PRINTERS",
  registeredOn: "06-JUL-2001",
  salesTaxEffective: "19-DEC-2012",
  taxOffice: "RTO Faisalabad",
  principalActivity: "181200 — Manufacturing / Printing and service activities related to printing",
  registeredAddress: "P-75, Street No. 1, Eid Gah Road, Faisalabad Lyallpur Town",
  image: "/images/certificates/fbr-certificate.png",
};
