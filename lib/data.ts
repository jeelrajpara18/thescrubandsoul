export interface BrandInfo {
  name: string;
  legalName: string;
  tagline: string;
  phoneDisplay: string;
  phoneHref: string;
  whatsappNumber: string;
  email: string;
  addressLine1: string;
  addressLine2: string;
  cityStatePin: string;
  fullAddress: string;
  mapsQueryUrl: string;
  mapsEmbedUrl: string;
}

export const BRAND: BrandInfo = {
  name: "The Scrub Soul",
  legalName: "THE SCRUB SOUL",
  tagline: "Hospital Linen & Medical Apparel",
  phoneDisplay: "+91-9601134399",
  phoneHref: "tel:+919601134399",
  whatsappNumber: "919601134399",
  email: "info@thescrubsoul.com",
  addressLine1: "608 - The Ridge",
  addressLine2: "Iskcon Cross Road, S.G. Road",
  cityStatePin: "Ahmedabad - 380054, Gujarat",
  fullAddress: "608-The Ridge, Iskcon Cross Road, S.G. Road, Ahmedabad-380054",
  mapsQueryUrl:
    "https://www.google.com/maps/search/?api=1&query=The+Ridge+Iskcon+Cross+Road+SG+Road+Ahmedabad+380054",
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=The%20Ridge%2C%20Iskcon%20Cross%20Road%2C%20SG%20Road%2C%20Ahmedabad%20380054&t=&z=15&ie=UTF8&iwloc=&output=embed",
};

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/products", label: "Products" },
  { href: "/gallery", label: "Gallery" },
  { href: "/enquiries", label: "Enquiries" },
  { href: "/contact", label: "Contact" },
] as const;

export interface ProductCategory {
  id: string;
  name: string;
  shortName: string;
  description: string;
  image: string;
  highlight: string;
  galleryGroup: "OT & Surgical" | "Uniforms & Apparel" | "Ward & Bedding";
}

export interface ProductItem {
  id: string;
  name: string;
  categoryId: string;
  categoryName: string;
  image: string;
  colorName?: string;
  swatch?: string;
  sizeSpec?: string;
  typeTag: string;
  description: string;
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    id: "ot-linen",
    name: "OT Linen",
    shortName: "OT Linen",
    description:
      "Sterile-ready surgical gowns designed for operating theatre comfort, breathability, and barrier protection across extended procedures.",
    image: "/images/cat-ot-linen.jpg",
    highlight: "4 Colour Variants",
    galleryGroup: "OT & Surgical",
  },
  {
    id: "scrub-suits",
    name: "Scrub Suits",
    shortName: "Scrub Suits",
    description:
      "Tailored unisex and department-coded scrub suits built for long shifts, frequent laundering, and ease of movement.",
    image: "/images/cat-scrub-suits.jpg",
    highlight: "8 Colour & Style Options",
    galleryGroup: "Uniforms & Apparel",
  },
  {
    id: "doctor-coat",
    name: "Doctor Coat",
    shortName: "Doctor Coats",
    description:
      "Crisp white consultation and laboratory coats in half-sleeve, three-quarter, and full-length silhouettes for physicians and residents.",
    image: "/images/cat-doctor-coats.jpg",
    highlight: "5 Tailored Fits",
    galleryGroup: "Uniforms & Apparel",
  },
  {
    id: "patient-gown",
    name: "Patient Gown",
    shortName: "Patient Gowns",
    description:
      "Soft, breathable hospital gowns and two-piece patient sets engineered for dignity, easy clinical access, and patient comfort.",
    image: "/images/cat-patient-gowns.jpg",
    highlight: "8 Styles & Patterns",
    galleryGroup: "Ward & Bedding",
  },
  {
    id: "hospital-drape-sheet",
    name: "Hospital Drape Sheet",
    shortName: "Drape Sheets",
    description:
      "Precision-cut procedural drapes, fenestrated abdominal sheets, table covers, and specialty sheets in standard hospital dimensions.",
    image: "/images/cat-drape-sheets.jpg",
    highlight: "Exact OT Dimensions",
    galleryGroup: "OT & Surgical",
  },
  {
    id: "bedsheet-curtain",
    name: "Bedsheet & Curtain",
    shortName: "Bedsheets & Curtains",
    description:
      "Reusable cotton and disposable bedsheets, Recron pillows, side screens, and cubicle privacy curtains for wards and ICUs.",
    image: "/images/cat-bedsheets-curtains.jpg",
    highlight: "10 Ward Essentials",
    galleryGroup: "Ward & Bedding",
  },
  {
    id: "aprons",
    name: "Aprons",
    shortName: "Aprons",
    description:
      "Protective disposable and reusable cotton aprons suited for nursing rounds, laboratories, housekeeping, and OT prep.",
    image: "/images/cat-aprons.jpg",
    highlight: "Disposable & Cotton",
    galleryGroup: "OT & Surgical",
  },
  {
    id: "nurse-uniform",
    name: "Nurse Uniform",
    shortName: "Nurse Uniforms",
    description:
      "Smart, structured nursing tunics and sets featuring crisp piping and practical pockets for busy ward teams.",
    image: "/images/cat-nurse-uniforms.jpg",
    highlight: "3 Colourways",
    galleryGroup: "Uniforms & Apparel",
  },
  {
    id: "blankets-towels",
    name: "Blankets & Towels",
    shortName: "Blankets & Towels",
    description:
      "Durable white towel napkins and soft navy blue blankets designed to retain warmth and texture through repeated hospital wash cycles.",
    image: "/images/cat-blankets-towels.jpg",
    highlight: "Heavy-Duty Ward Grade",
    galleryGroup: "Ward & Bedding",
  },
];

export const PRODUCTS: ProductItem[] = [
  // OT Linen (Page 2)
  {
    id: "ot-gown-sky-blue",
    name: "OT Gown – Sky Blue",
    categoryId: "ot-linen",
    categoryName: "OT Linen",
    image: "/images/cat-ot-linen.jpg",
    colorName: "Sky Blue",
    swatch: "#6BA6D6",
    typeTag: "Reusable / OT",
    description: "Lightweight full-coverage operating theatre gown in classic sky blue with elastic cuffs.",
  },
  {
    id: "ot-gown-royal-blue",
    name: "OT Gown – Royal Blue",
    categoryId: "ot-linen",
    categoryName: "OT Linen",
    image: "/images/cat-ot-linen.jpg",
    colorName: "Royal Blue",
    swatch: "#1F62B5",
    typeTag: "Reusable / OT",
    description: "Structured surgical gown in royal blue with reinforced seams for operating theatre teams.",
  },
  {
    id: "ot-gown-surgical-green",
    name: "OT Gown – Surgical Green",
    categoryId: "ot-linen",
    categoryName: "OT Linen",
    image: "/images/cat-ot-linen.jpg",
    colorName: "Surgical Green",
    swatch: "#0B6E4F",
    typeTag: "Reusable / OT",
    description: "Traditional glare-reducing surgical green OT gown tailored for extended theatre sessions.",
  },
  {
    id: "ot-gown-teal-green",
    name: "OT Gown – Teal Green",
    categoryId: "ot-linen",
    categoryName: "OT Linen",
    image: "/images/cat-ot-linen.jpg",
    colorName: "Teal Green",
    swatch: "#0E9F8B",
    typeTag: "Reusable / OT",
    description: "Breathable teal green surgical gown with snug ribbed cuffs and secure tie-back closure.",
  },

  // Scrub Suits (Pages 3 & 4)
  {
    id: "scrub-suit-black",
    name: "Scrub Suit – Classic Black",
    categoryId: "scrub-suits",
    categoryName: "Scrub Suits",
    image: "/images/cat-scrub-suits.jpg",
    colorName: "Black",
    swatch: "#1C2126",
    typeTag: "V-Neck Set",
    description: "Crisp V-neck top and matching trouser set in fade-resistant classic black.",
  },
  {
    id: "scrub-suit-emerald",
    name: "Scrub Suit – Emerald Green",
    categoryId: "scrub-suits",
    categoryName: "Scrub Suits",
    image: "/images/cat-scrub-suits.jpg",
    colorName: "Emerald Green",
    swatch: "#1E8F78",
    typeTag: "V-Neck Set",
    description: "Breathable emerald green surgical scrub set with roomy utility pockets.",
  },
  {
    id: "scrub-suit-crimson",
    name: "Scrub Suit – Crimson Pink",
    categoryId: "scrub-suits",
    categoryName: "Scrub Suits",
    image: "/images/cat-scrub-suits.jpg",
    colorName: "Crimson Pink",
    swatch: "#C82D57",
    typeTag: "Tailored Fit",
    description: "Vibrant crimson pink scrub suit crafted with contoured side seams and deep front pockets.",
  },
  {
    id: "scrub-suit-blush",
    name: "Scrub Suit – Blush Pink",
    categoryId: "scrub-suits",
    categoryName: "Scrub Suits",
    image: "/images/cat-scrub-suits.jpg",
    colorName: "Blush Pink",
    swatch: "#F2B6C9",
    typeTag: "Round-Neck Set",
    description: "Soft blush pink hospital scrub set suited for maternity, paediatrics, and wellness wards.",
  },
  {
    id: "scrub-suit-cerulean",
    name: "Scrub Suit – Cerulean Blue",
    categoryId: "scrub-suits",
    categoryName: "Scrub Suits",
    image: "/images/cat-scrub-suits.jpg",
    colorName: "Cerulean Blue",
    swatch: "#1D8EC2",
    typeTag: "Piping Accent",
    description: "Cerulean blue scrub suit accented with crisp white contrast piping along the neckline.",
  },
  {
    id: "scrub-suit-navy",
    name: "Scrub Suit – Navy Blue",
    categoryId: "scrub-suits",
    categoryName: "Scrub Suits",
    image: "/images/cat-scrub-suits.jpg",
    colorName: "Navy Blue",
    swatch: "#18233A",
    typeTag: "Classic Set",
    description: "All-day navy blue scrub suit preferred for ICU, emergency, and multi-specialty teams.",
  },
  {
    id: "scrub-suit-pearl-grey",
    name: "Scrub Suit – Pearl Grey",
    categoryId: "scrub-suits",
    categoryName: "Scrub Suits",
    image: "/images/cat-scrub-suits.jpg",
    colorName: "Pearl Grey",
    swatch: "#C4C7C9",
    typeTag: "Buttoned Front",
    description: "Minimal pearl grey scrub tunic with front button placket and structured short sleeves.",
  },
  {
    id: "scrub-suit-olive",
    name: "Scrub Suit – Olive Green",
    categoryId: "scrub-suits",
    categoryName: "Scrub Suits",
    image: "/images/cat-scrub-suits.jpg",
    colorName: "Olive Green",
    swatch: "#7C7B48",
    typeTag: "Wrap V-Neck",
    description: "Contemporary olive green wrap-front scrub top with angled patch pockets.",
  },

  // Doctor Coat (Page 5)
  {
    id: "doctor-coat-half-sleeve",
    name: "Half-Sleeve Doctor Coat",
    categoryId: "doctor-coat",
    categoryName: "Doctor Coat",
    image: "/images/cat-doctor-coats.jpg",
    colorName: "White",
    swatch: "#F7F9FB",
    typeTag: "Half Sleeve",
    description: "Cool, airy half-sleeve white coat ideal for warm clinical environments and OPD rounds.",
  },
  {
    id: "doctor-coat-three-quarter",
    name: "Three-Quarter Sleeve Lab Coat",
    categoryId: "doctor-coat",
    categoryName: "Doctor Coat",
    image: "/images/cat-doctor-coats.jpg",
    colorName: "White",
    swatch: "#F7F9FB",
    typeTag: "3/4 Sleeve",
    description: "Mid-length white coat with three-quarter sleeves and dual deep lower pockets.",
  },
  {
    id: "doctor-coat-belted",
    name: "Belted Women's Doctor Coat",
    categoryId: "doctor-coat",
    categoryName: "Doctor Coat",
    image: "/images/cat-doctor-coats.jpg",
    colorName: "White",
    swatch: "#F7F9FB",
    typeTag: "Fitted Waist",
    description: "Tailored silhouette featuring an adjustable waist belt for a sharp clinical presentation.",
  },
  {
    id: "doctor-coat-long-sleeve",
    name: "Long-Sleeve Classic Coat",
    categoryId: "doctor-coat",
    categoryName: "Doctor Coat",
    image: "/images/cat-doctor-coats.jpg",
    colorName: "White",
    swatch: "#F7F9FB",
    typeTag: "Full Sleeve",
    description: "Classic full-length lapel coat with clean button closure and chest pen pocket.",
  },
  {
    id: "doctor-coat-mens-full",
    name: "Men's Full-Length Doctor Coat",
    categoryId: "doctor-coat",
    categoryName: "Doctor Coat",
    image: "/images/cat-doctor-coats.jpg",
    colorName: "White",
    swatch: "#F7F9FB",
    typeTag: "Full Sleeve",
    description: "Structured consultant coat with reinforced collar, breast pocket, and roomy side pockets.",
  },

  // Patient Gown (Pages 6 & 7)
  {
    id: "patient-gown-wrap-blue",
    name: "Wrap Patient Gown – Blue",
    categoryId: "patient-gown",
    categoryName: "Patient Gown",
    image: "/images/cat-patient-gowns.jpg",
    colorName: "Steel Blue",
    swatch: "#5E8DB8",
    typeTag: "Tie-Side Gown",
    description: "Comfortable sleeveless-cut wrap hospital gown offering relaxed coverage and airflow.",
  },
  {
    id: "patient-gown-sky-solid",
    name: "Classic Patient Gown – Sky Blue",
    categoryId: "patient-gown",
    categoryName: "Patient Gown",
    image: "/images/cat-patient-gowns.jpg",
    colorName: "Sky Blue",
    swatch: "#8AC4EB",
    typeTag: "Short Sleeve",
    description: "Soft solid sky-blue ward gown designed for effortless dressing and frequent washing.",
  },
  {
    id: "patient-gown-mint",
    name: "Short-Sleeve Gown – Mint Green",
    categoryId: "patient-gown",
    categoryName: "Patient Gown",
    image: "/images/cat-patient-gowns.jpg",
    colorName: "Mint Green",
    swatch: "#BBE3D8",
    typeTag: "Short Sleeve",
    description: "Gentle mint-green patient gown crafted for soothing inpatient comfort.",
  },
  {
    id: "patient-gown-blue-print",
    name: "Printed Patient Gown – Blue Pattern",
    categoryId: "patient-gown",
    categoryName: "Patient Gown",
    image: "/images/cat-patient-gowns.jpg",
    colorName: "Blue Print",
    swatch: "#7CB2DB",
    typeTag: "Printed Cotton",
    description: "Full-length printed cotton patient gown with classic tie-back closure.",
  },
  {
    id: "patient-gown-white-print",
    name: "Printed Hospital Gown – White Motif",
    categoryId: "patient-gown",
    categoryName: "Patient Gown",
    image: "/images/cat-patient-gowns.jpg",
    colorName: "White Print",
    swatch: "#E4EBEF",
    typeTag: "Printed Cotton",
    description: "Light patterned hospital gown offering modest full-length coverage for inpatient rooms.",
  },
  {
    id: "patient-set-sky-blue",
    name: "Patient Pyjama Set – Sky Blue",
    categoryId: "patient-gown",
    categoryName: "Patient Gown",
    image: "/images/cat-patient-gowns.jpg",
    colorName: "Sky Blue",
    swatch: "#7DA7D9",
    typeTag: "2-Piece Set",
    description: "Button-front collared shirt paired with relaxed drawstring trousers for recovery wards.",
  },
  {
    id: "patient-set-ice-blue",
    name: "V-Neck Patient Set – Ice Blue",
    categoryId: "patient-gown",
    categoryName: "Patient Gown",
    image: "/images/cat-patient-gowns.jpg",
    colorName: "Ice Blue",
    swatch: "#89B7DB",
    typeTag: "2-Piece Set",
    description: "Breathable V-neck top and bottom patient set with front patch pockets.",
  },
  {
    id: "patient-set-lavender",
    name: "Wrap Patient Set – Lavender",
    categoryId: "patient-gown",
    categoryName: "Patient Gown",
    image: "/images/cat-patient-gowns.jpg",
    colorName: "Lavender",
    swatch: "#C6A8E2",
    typeTag: "2-Piece Wrap Set",
    description: "Soft lavender side-tie top and trouser set tailored for comfort during extended stays.",
  },

  // Hospital Drape Sheet (Page 8)
  {
    id: "drape-table-sheet",
    name: "Table Sheet",
    categoryId: "hospital-drape-sheet",
    categoryName: "Hospital Drape Sheet",
    image: "/images/cat-drape-sheets.jpg",
    sizeSpec: "42 × 48 in",
    colorName: "Royal Blue",
    swatch: "#1F5EA8",
    typeTag: "OT Drape",
    description: "Instrument trolley and Mayo stand cover cut precisely for surgical setups.",
  },
  {
    id: "drape-mortuary-bag",
    name: "Mortuary Bag",
    categoryId: "hospital-drape-sheet",
    categoryName: "Hospital Drape Sheet",
    image: "/images/cat-drape-sheets.jpg",
    sizeSpec: "36 × 80 in",
    colorName: "White",
    swatch: "#EAEFF3",
    typeTag: "Heavy Duty",
    description: "Full-length zippered mortuary bag reinforced with secure black restraint straps.",
  },
  {
    id: "drape-draw-sheet",
    name: "Draw Sheet",
    categoryId: "hospital-drape-sheet",
    categoryName: "Hospital Drape Sheet",
    image: "/images/cat-drape-sheets.jpg",
    sizeSpec: "35 × 80 in",
    colorName: "Sky Blue",
    swatch: "#4C93C9",
    typeTag: "Ward & OT",
    description: "Protective middle bed sheet enabling smooth patient repositioning and easy linen changes.",
  },
  {
    id: "drape-abdominal-sheet",
    name: "Abdominal Sheet",
    categoryId: "hospital-drape-sheet",
    categoryName: "Hospital Drape Sheet",
    image: "/images/cat-drape-sheets.jpg",
    sizeSpec: "50 × 90 in",
    colorName: "Royal Blue",
    swatch: "#2680C2",
    typeTag: "Fenestrated",
    description: "Generously sized surgical drape featuring a centred reinforced fenestration opening.",
  },
  {
    id: "drape-angiography",
    name: "Angiography Drape",
    categoryId: "hospital-drape-sheet",
    categoryName: "Hospital Drape Sheet",
    image: "/images/cat-drape-sheets.jpg",
    sizeSpec: "60 × 108 in",
    colorName: "Slate Blue",
    swatch: "#476C8A",
    typeTag: "Cath Lab",
    description: "Extra-large procedural drape tailored for cath lab and angiography interventions.",
  },
  {
    id: "drape-abdominal-waterproof",
    name: "Abdominal Sheet (Waterproof)",
    categoryId: "hospital-drape-sheet",
    categoryName: "Hospital Drape Sheet",
    image: "/images/cat-drape-sheets.jpg",
    colorName: "Surgical Green",
    swatch: "#139A68",
    typeTag: "Waterproof",
    description: "Fluid-repellent fenestrated abdominal drape protecting surgical fields from strike-through.",
  },
  {
    id: "drape-gynae-sheet",
    name: "Gynae Sheet",
    categoryId: "hospital-drape-sheet",
    categoryName: "Hospital Drape Sheet",
    image: "/images/cat-drape-sheets.jpg",
    sizeSpec: "59 × 90 in",
    colorName: "Ice Blue",
    swatch: "#8FC0E3",
    typeTag: "Gynaecology",
    description: "Specialized drape sheet sized specifically for obstetric and gynaecological procedures.",
  },
  {
    id: "drape-eye-sheet",
    name: "Eye Sheet",
    categoryId: "hospital-drape-sheet",
    categoryName: "Hospital Drape Sheet",
    image: "/images/cat-drape-sheets.jpg",
    sizeSpec: "35 × 30 in",
    colorName: "Sky Blue",
    swatch: "#599BD4",
    typeTag: "Ophthalmic",
    description: "Compact ophthalmic surgical drape engineered for focused visibility and sterile isolation.",
  },

  // Bedsheet & Curtain (Page 9)
  {
    id: "bedsheet-disposable-no-pillow",
    name: "Disposable Bedsheet (Without Pillow Cover)",
    categoryId: "bedsheet-curtain",
    categoryName: "Bedsheet & Curtain",
    image: "/images/cat-bedsheets-curtains.jpg",
    colorName: "Sky Blue",
    swatch: "#5AA5DE",
    typeTag: "Disposable",
    description: "Single-use hygienic non-woven bedsheet suited for examination tables and rapid turnover.",
  },
  {
    id: "bedsheet-disposable-with-pillow",
    name: "Disposable Bedsheet (With Pillow Cover)",
    categoryId: "bedsheet-curtain",
    categoryName: "Bedsheet & Curtain",
    image: "/images/cat-bedsheets-curtains.jpg",
    colorName: "Soft Blue",
    swatch: "#7DB9DF",
    typeTag: "Disposable Set",
    description: "Complete single-use patient bedsheet paired with a matching disposable pillow cover.",
  },
  {
    id: "recron-pillow",
    name: "Recron Pillow",
    categoryId: "bedsheet-curtain",
    categoryName: "Bedsheet & Curtain",
    image: "/images/cat-bedsheets-curtains.jpg",
    colorName: "White",
    swatch: "#F6F8FA",
    typeTag: "Ward Bedding",
    description: "Soft, hypoallergenic Recron fibre-filled pillow offering gentle support for patient recovery.",
  },
  {
    id: "bedsheet-plain-pillow",
    name: "Plain Bedsheet (With Pillow Cover)",
    categoryId: "bedsheet-curtain",
    categoryName: "Bedsheet & Curtain",
    image: "/images/cat-bedsheets-curtains.jpg",
    colorName: "Pure White",
    swatch: "#FFFFFF",
    typeTag: "Reusable Set",
    description: "Crisp solid white hospital bedsheet supplied with a matching pillow cover.",
  },
  {
    id: "bedsheet-cotton-3x6",
    name: "Cotton Bedsheet",
    categoryId: "bedsheet-curtain",
    categoryName: "Bedsheet & Curtain",
    image: "/images/cat-bedsheets-curtains.jpg",
    sizeSpec: "3 × 6 ft",
    colorName: "Teal Check",
    swatch: "#0E7A78",
    typeTag: "Cotton",
    description: "Breathable single-bed cotton sheet with classic hospital check weave built for high wash cycles.",
  },
  {
    id: "bedsheet-cotton-standard",
    name: "Cotton Bedsheet (Standard)",
    categoryId: "bedsheet-curtain",
    categoryName: "Bedsheet & Curtain",
    image: "/images/cat-bedsheets-curtains.jpg",
    colorName: "Teal Band",
    swatch: "#0C8A87",
    typeTag: "Cotton",
    description: "Durable woven teal hospital bedsheet with reinforced white border stripes.",
  },
  {
    id: "bedsheet-lining",
    name: "Lining Bedsheet",
    categoryId: "bedsheet-curtain",
    categoryName: "Bedsheet & Curtain",
    image: "/images/cat-bedsheets-curtains.jpg",
    colorName: "Multi-Stripe",
    swatch: "#3E6B9E",
    typeTag: "Striped Cotton",
    description: "Colour-coded striped cotton bedsheets available in blue, green, and maroon lining options.",
  },
  {
    id: "side-screen",
    name: "Side Screen",
    categoryId: "bedsheet-curtain",
    categoryName: "Bedsheet & Curtain",
    image: "/images/cat-bedsheets-curtains.jpg",
    colorName: "Royal Blue",
    swatch: "#2673C2",
    typeTag: "Ward Partition",
    description: "Replacement washable privacy fabric panels tailored for rolling multi-fold bedside screens.",
  },
  {
    id: "cubicle-curtain",
    name: "Cubicle Curtain",
    categoryId: "bedsheet-curtain",
    categoryName: "Bedsheet & Curtain",
    image: "/images/cat-bedsheets-curtains.jpg",
    sizeSpec: "4 × 7 ft",
    colorName: "Royal Blue",
    swatch: "#3071C9",
    typeTag: "Track Curtain",
    description: "Hanging privacy curtain with ventilated top mesh section suited for ICUs and general wards.",
  },
  {
    id: "hospital-curtains",
    name: "Hospital Curtains",
    categoryId: "bedsheet-curtain",
    categoryName: "Bedsheet & Curtain",
    image: "/images/cat-bedsheets-curtains.jpg",
    colorName: "Pastel Green",
    swatch: "#59B080",
    typeTag: "Custom Sizes",
    description: "Custom-drop antibacterial ward and room curtains available in calming hospital tones.",
  },

  // Aprons (Page 10)
  {
    id: "apron-disposable-blue",
    name: "Disposable Apron – Blue",
    categoryId: "aprons",
    categoryName: "Aprons",
    image: "/images/cat-aprons.jpg",
    colorName: "Blue",
    swatch: "#2B8ED1",
    typeTag: "Single-Use",
    description: "Fluid-resistant lightweight disposable apron for examination, ward care, and sanitation.",
  },
  {
    id: "apron-disposable-white",
    name: "Disposable Apron – White",
    categoryId: "aprons",
    categoryName: "Aprons",
    image: "/images/cat-aprons.jpg",
    colorName: "White",
    swatch: "#F2F5F8",
    typeTag: "Single-Use",
    description: "Clean tie-back single-use white apron ideal for clinics, labs, and infection control.",
  },
  {
    id: "apron-cotton-white",
    name: "Cotton Apron – White",
    categoryId: "aprons",
    categoryName: "Aprons",
    image: "/images/cat-aprons.jpg",
    colorName: "White",
    swatch: "#FFFFFF",
    typeTag: "Reusable Cotton",
    description: "Sturdy washable white cotton apron engineered for repeated sterilization and heavy use.",
  },
  {
    id: "apron-green",
    name: "Apron – Surgical Green",
    categoryId: "aprons",
    categoryName: "Aprons",
    image: "/images/cat-aprons.jpg",
    colorName: "Green",
    swatch: "#155742",
    typeTag: "Reusable",
    description: "Full-front dark green protective apron designed for OT utility, labs, and hospital kitchens.",
  },

  // Nurse Uniform (Page 11)
  {
    id: "nurse-uniform-navy",
    name: "Nurse Uniform – Navy Blue",
    categoryId: "nurse-uniform",
    categoryName: "Nurse Uniform",
    image: "/images/cat-nurse-uniforms.jpg",
    colorName: "Navy Blue",
    swatch: "#1E2D59",
    typeTag: "White Trim Set",
    description: "Smart navy blue nursing tunic and pant set highlighted with crisp white sleeve and collar trim.",
  },
  {
    id: "nurse-uniform-coral",
    name: "Nurse Uniform – Coral Pink",
    categoryId: "nurse-uniform",
    categoryName: "Nurse Uniform",
    image: "/images/cat-nurse-uniforms.jpg",
    colorName: "Coral Pink",
    swatch: "#EE9C91",
    typeTag: "Button Front",
    description: "Warm coral pink tailored nurse tunic with contrast dark buttons and functional side pockets.",
  },
  {
    id: "nurse-uniform-lavender",
    name: "Nurse Uniform – Lavender",
    categoryId: "nurse-uniform",
    categoryName: "Nurse Uniform",
    image: "/images/cat-nurse-uniforms.jpg",
    colorName: "Lavender",
    swatch: "#9E8FB2",
    typeTag: "Piping Detail",
    description: "Calm lavender nursing uniform accented with white collar piping for a crisp team appearance.",
  },

  // Blankets & Towels (Page 12)
  {
    id: "towel-napkin-white",
    name: "Towel Napkin – White",
    categoryId: "blankets-towels",
    categoryName: "Blankets & Towels",
    image: "/images/cat-blankets-towels.jpg",
    colorName: "Pure White",
    swatch: "#F8F9FA",
    typeTag: "Absorbent Cotton",
    description: "Soft, quick-drying white cotton towel napkins woven to withstand commercial hospital laundry.",
  },
  {
    id: "hospital-blanket-navy",
    name: "Hospital Blanket – Navy Blue",
    categoryId: "blankets-towels",
    categoryName: "Blankets & Towels",
    image: "/images/cat-blankets-towels.jpg",
    colorName: "Navy Blue",
    swatch: "#1B2840",
    typeTag: "Warm Ward Grade",
    description: "Cozy, low-lint navy blue hospital blanket offering dependable warmth for ICU and inpatient rooms.",
  },
];

export interface ProductGroup {
  id: string;
  name: string;
  categoryId: string;
  categoryName: string;
  image: string;
  typeTag: string;
  description: string;
  sizeSpec?: string;
  variants: ProductItem[];
}

interface ProductGroupDef {
  id: string;
  name: string;
  categoryId: string;
  typeTag: string;
  description: string;
  sizeSpec?: string;
  variantIds: string[];
}

const PRODUCT_GROUP_DEFS: ProductGroupDef[] = [
  {
    id: "ot-gown",
    name: "OT Gown",
    categoryId: "ot-linen",
    typeTag: "Operating Theatre",
    description:
      "Full-coverage reusable operating theatre gowns crafted for breathability, barrier protection, and comfort across extended procedures.",
    variantIds: [
      "ot-gown-sky-blue",
      "ot-gown-royal-blue",
      "ot-gown-surgical-green",
      "ot-gown-teal-green",
    ],
  },
  {
    id: "scrub-suit",
    name: "Scrub Suit",
    categoryId: "scrub-suits",
    typeTag: "Unisex & Department Sets",
    description:
      "Tailored hospital scrub suits built for long shifts and frequent laundering, available in 8 colour-coded shades and neck/front styles.",
    variantIds: [
      "scrub-suit-black",
      "scrub-suit-emerald",
      "scrub-suit-crimson",
      "scrub-suit-blush",
      "scrub-suit-cerulean",
      "scrub-suit-navy",
      "scrub-suit-pearl-grey",
      "scrub-suit-olive",
    ],
  },
  {
    id: "doctor-coat",
    name: "Doctor Coat",
    categoryId: "doctor-coat",
    typeTag: "Consultation & Lab Coats",
    description:
      "Crisp white medical coats featuring clean collars and functional utility pockets across half-sleeve, 3/4-sleeve, belted, and full-length cuts.",
    variantIds: [
      "doctor-coat-half-sleeve",
      "doctor-coat-three-quarter",
      "doctor-coat-belted",
      "doctor-coat-long-sleeve",
      "doctor-coat-mens-full",
    ],
  },
  {
    id: "patient-gown",
    name: "Patient Gown",
    categoryId: "patient-gown",
    typeTag: "Inpatient Comfortwear",
    description:
      "Soft, breathable solid and printed hospital gowns designed for patient dignity, easy clinical access, and reliable ward durability.",
    variantIds: [
      "patient-gown-wrap-blue",
      "patient-gown-sky-solid",
      "patient-gown-mint",
      "patient-gown-blue-print",
      "patient-gown-white-print",
    ],
  },
  {
    id: "patient-pyjama-set",
    name: "Patient Pyjama Set",
    categoryId: "patient-gown",
    typeTag: "2-Piece Recovery Set",
    description:
      "Relaxed two-piece inpatient top and trouser sets tailored for comfortable extended hospital stays and recovery wards.",
    variantIds: [
      "patient-set-sky-blue",
      "patient-set-ice-blue",
      "patient-set-lavender",
    ],
  },
  {
    id: "table-sheet",
    name: "Table Sheet",
    categoryId: "hospital-drape-sheet",
    typeTag: "OT Drape",
    sizeSpec: "42 × 48 in",
    description:
      "Instrument trolley and Mayo stand cover cut precisely for operating theatre setups.",
    variantIds: ["drape-table-sheet"],
  },
  {
    id: "mortuary-bag",
    name: "Mortuary Bag",
    categoryId: "hospital-drape-sheet",
    typeTag: "Heavy Duty",
    sizeSpec: "36 × 80 in",
    description:
      "Full-length zippered mortuary bag reinforced with secure black restraint straps.",
    variantIds: ["drape-mortuary-bag"],
  },
  {
    id: "draw-sheet",
    name: "Draw Sheet",
    categoryId: "hospital-drape-sheet",
    typeTag: "Ward & OT",
    sizeSpec: "35 × 80 in",
    description:
      "Protective middle bed sheet enabling smooth patient repositioning and quick linen changes.",
    variantIds: ["drape-draw-sheet"],
  },
  {
    id: "abdominal-sheet",
    name: "Abdominal Sheet",
    categoryId: "hospital-drape-sheet",
    typeTag: "Fenestrated Surgical Drape",
    sizeSpec: "50 × 90 in",
    description:
      "Generously sized fenestrated surgical drape available in standard royal blue and fluid-repellent waterproof surgical green.",
    variantIds: ["drape-abdominal-sheet", "drape-abdominal-waterproof"],
  },
  {
    id: "angiography-drape",
    name: "Angiography Drape",
    categoryId: "hospital-drape-sheet",
    typeTag: "Cath Lab",
    sizeSpec: "60 × 108 in",
    description:
      "Extra-large procedural drape tailored for cath lab and angiography interventions.",
    variantIds: ["drape-angiography"],
  },
  {
    id: "gynae-sheet",
    name: "Gynae Sheet",
    categoryId: "hospital-drape-sheet",
    typeTag: "Gynaecology",
    sizeSpec: "59 × 90 in",
    description:
      "Specialized drape sheet sized specifically for obstetric and gynaecological procedures.",
    variantIds: ["drape-gynae-sheet"],
  },
  {
    id: "eye-sheet",
    name: "Eye Sheet",
    categoryId: "hospital-drape-sheet",
    typeTag: "Ophthalmic",
    sizeSpec: "35 × 30 in",
    description:
      "Compact ophthalmic surgical drape engineered for focused visibility and sterile isolation.",
    variantIds: ["drape-eye-sheet"],
  },
  {
    id: "disposable-bedsheet",
    name: "Disposable Bedsheet",
    categoryId: "bedsheet-curtain",
    typeTag: "Single-Use Non-Woven",
    description:
      "Hygienic single-use hospital bedsheets suited for examination tables and rapid room turnover, with or without pillow covers.",
    variantIds: [
      "bedsheet-disposable-no-pillow",
      "bedsheet-disposable-with-pillow",
    ],
  },
  {
    id: "plain-bedsheet",
    name: "Plain Bedsheet",
    categoryId: "bedsheet-curtain",
    typeTag: "Reusable Set",
    description:
      "Crisp solid white hospital bedsheet supplied with a matching pillow cover.",
    variantIds: ["bedsheet-plain-pillow"],
  },
  {
    id: "cotton-bedsheet",
    name: "Cotton Bedsheet",
    categoryId: "bedsheet-curtain",
    typeTag: "High-Wash Cotton",
    sizeSpec: "3 × 6 ft / Standard",
    description:
      "Breathable woven hospital cotton bedsheets engineered for repeated commercial laundry cycles, in check and banded teal styles.",
    variantIds: ["bedsheet-cotton-3x6", "bedsheet-cotton-standard"],
  },
  {
    id: "lining-bedsheet",
    name: "Lining Bedsheet",
    categoryId: "bedsheet-curtain",
    typeTag: "Striped Cotton",
    description:
      "Colour-coded striped cotton bedsheets available in blue, green, and maroon lining options.",
    variantIds: ["bedsheet-lining"],
  },
  {
    id: "recron-pillow",
    name: "Recron Pillow",
    categoryId: "bedsheet-curtain",
    typeTag: "Ward Bedding",
    description:
      "Soft, hypoallergenic Recron fibre-filled pillow offering gentle support for patient recovery.",
    variantIds: ["recron-pillow"],
  },
  {
    id: "side-screen",
    name: "Side Screen",
    categoryId: "bedsheet-curtain",
    typeTag: "Ward Partition",
    description:
      "Replacement washable privacy fabric panels tailored for rolling multi-fold bedside screens.",
    variantIds: ["side-screen"],
  },
  {
    id: "cubicle-curtain",
    name: "Cubicle Curtain",
    categoryId: "bedsheet-curtain",
    typeTag: "Track Curtain",
    sizeSpec: "4 × 7 ft",
    description:
      "Hanging privacy curtain with ventilated top mesh section suited for ICUs and general wards.",
    variantIds: ["cubicle-curtain"],
  },
  {
    id: "hospital-curtains",
    name: "Hospital Curtains",
    categoryId: "bedsheet-curtain",
    typeTag: "Custom Sizes",
    description:
      "Custom-drop antibacterial ward and room curtains available in calming hospital tones.",
    variantIds: ["hospital-curtains"],
  },
  {
    id: "disposable-apron",
    name: "Disposable Apron",
    categoryId: "aprons",
    typeTag: "Single-Use",
    description:
      "Fluid-resistant lightweight single-use protective aprons suited for ward rounds, labs, and infection control.",
    variantIds: ["apron-disposable-blue", "apron-disposable-white"],
  },
  {
    id: "reusable-apron",
    name: "Reusable Apron",
    categoryId: "aprons",
    typeTag: "Washable Cotton",
    description:
      "Sturdy full-front protective aprons built for repeated laundering across OT utility, labs, and hospital operations.",
    variantIds: ["apron-cotton-white", "apron-green"],
  },
  {
    id: "nurse-uniform",
    name: "Nurse Uniform",
    categoryId: "nurse-uniform",
    typeTag: "Tailored Nursing Sets",
    description:
      "Smart, structured nursing tunics and pant sets accented with crisp piping and practical pockets in 3 calm colourways.",
    variantIds: [
      "nurse-uniform-navy",
      "nurse-uniform-coral",
      "nurse-uniform-lavender",
    ],
  },
  {
    id: "towel-napkin",
    name: "Towel Napkin",
    categoryId: "blankets-towels",
    typeTag: "Absorbent Cotton",
    description:
      "Soft, quick-drying white cotton towel napkins woven to withstand commercial hospital laundry.",
    variantIds: ["towel-napkin-white"],
  },
  {
    id: "hospital-blanket",
    name: "Hospital Blanket",
    categoryId: "blankets-towels",
    typeTag: "Warm Ward Grade",
    description:
      "Cozy, low-lint navy blue hospital blanket offering dependable warmth for ICU and inpatient rooms.",
    variantIds: ["hospital-blanket-navy"],
  },
];

const productById = new Map(PRODUCTS.map((p) => [p.id, p]));
const categoryById = new Map(PRODUCT_CATEGORIES.map((c) => [c.id, c]));

export const PRODUCT_GROUPS: ProductGroup[] = PRODUCT_GROUP_DEFS.map((def) => {
  const category = categoryById.get(def.categoryId)!;
  const variants = def.variantIds
    .map((id) => productById.get(id))
    .filter((item): item is ProductItem => Boolean(item));
  return {
    id: def.id,
    name: def.name,
    categoryId: def.categoryId,
    categoryName: category.name,
    image: category.image,
    typeTag: def.typeTag,
    description: def.description,
    sizeSpec: def.sizeSpec,
    variants,
  };
});

export function getProductGroupBySlug(slug: string): ProductGroup | undefined {
  return PRODUCT_GROUPS.find((group) => group.id === slug);
}

export function getProductVariantBySlugs(
  slug: string,
  variantSlug: string
): { group: ProductGroup; variant: ProductItem } | undefined {
  const group = getProductGroupBySlug(slug);
  if (!group) return undefined;
  const variant = group.variants.find((item) => item.id === variantSlug);
  if (!variant) return undefined;
  return { group, variant };
}

export function getRelatedProductGroups(
  group: ProductGroup,
  limit = 4
): ProductGroup[] {
  const sameCategory = PRODUCT_GROUPS.filter(
    (g) => g.categoryId === group.categoryId && g.id !== group.id
  );
  if (sameCategory.length >= limit) return sameCategory.slice(0, limit);
  const others = PRODUCT_GROUPS.filter(
    (g) => g.categoryId !== group.categoryId && g.id !== group.id
  );
  return [...sameCategory, ...others].slice(0, limit);
}

export interface GalleryItem {
  id: string;
  title: string;
  subtitle: string;
  category: "OT & Surgical" | "Uniforms & Apparel" | "Ward & Bedding" | "Quality & Craft";
  image: string;
  productLink: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-hero-collection",
    title: "Hospital Linen Collection",
    subtitle: "Breathable cottons, surgical blues, and ward-ready essentials",
    category: "Quality & Craft",
    image: "/images/hero-hospital-linen.jpg",
    productLink: "/products",
  },
  {
    id: "gal-ot-linen",
    title: "Operating Theatre Gowns",
    subtitle: "Sky blue, royal blue, surgical green, and teal OT gowns",
    category: "OT & Surgical",
    image: "/images/cat-ot-linen.jpg",
    productLink: "/products?category=ot-linen",
  },
  {
    id: "gal-scrub-suits",
    title: "Colour-Coded Scrub Suits",
    subtitle: "8 shade & style variants for multi-department teams",
    category: "Uniforms & Apparel",
    image: "/images/cat-scrub-suits.jpg",
    productLink: "/products?category=scrub-suits",
  },
  {
    id: "gal-drape-sheets",
    title: "Precision Surgical Drapes",
    subtitle: "Abdominal, Gynae, Eye, Angiography, Draw & Table sheets",
    category: "OT & Surgical",
    image: "/images/cat-drape-sheets.jpg",
    productLink: "/products?category=hospital-drape-sheet",
  },
  {
    id: "gal-doctor-coats",
    title: "Tailored Doctor Coats",
    subtitle: "Half-sleeve, 3/4-sleeve, belted, and classic full-length coats",
    category: "Uniforms & Apparel",
    image: "/images/cat-doctor-coats.jpg",
    productLink: "/products?category=doctor-coat",
  },
  {
    id: "gal-bedsheets",
    title: "Ward Bedsheets & Privacy Curtains",
    subtitle: "Cotton & disposable bedsheets, Recron pillows & 4×7 ft cubicle curtains",
    category: "Ward & Bedding",
    image: "/images/cat-bedsheets-curtains.jpg",
    productLink: "/products?category=bedsheet-curtain",
  },
  {
    id: "gal-patient-gowns",
    title: "Patient Gowns & Recovery Sets",
    subtitle: "Solid, printed, and two-piece patient comfortwear",
    category: "Ward & Bedding",
    image: "/images/cat-patient-gowns.jpg",
    productLink: "/products?category=patient-gown",
  },
  {
    id: "gal-nurse-uniforms",
    title: "Nursing Team Uniforms",
    subtitle: "Navy blue, coral pink, and lavender tailored sets",
    category: "Uniforms & Apparel",
    image: "/images/cat-nurse-uniforms.jpg",
    productLink: "/products?category=nurse-uniform",
  },
  {
    id: "gal-aprons",
    title: "Protective Aprons",
    subtitle: "Single-use disposable and washable cotton options",
    category: "OT & Surgical",
    image: "/images/cat-aprons.jpg",
    productLink: "/products?category=aprons",
  },
  {
    id: "gal-blankets",
    title: "Blankets & Towel Napkins",
    subtitle: "Plush absorbent towels and low-lint navy ward blankets",
    category: "Ward & Bedding",
    image: "/images/cat-blankets-towels.jpg",
    productLink: "/products?category=blankets-towels",
  },
  {
    id: "gal-fabric-quality",
    title: "Medical-Grade Fabric Craft",
    subtitle: "Double-stitched seams and breathable high-durability weaves",
    category: "Quality & Craft",
    image: "/images/about-quality-fabric.jpg",
    productLink: "/about",
  },
];

export const FEATURED_DRAPE_SPECS = [
  { name: "Table Sheet", size: "42 × 48 in", note: "OT Trolley Cover" },
  { name: "Draw Sheet", size: "35 × 80 in", note: "Ward & OT Bed" },
  { name: "Abdominal Sheet", size: "50 × 90 in", note: "Fenestrated / Waterproof" },
  { name: "Angiography Drape", size: "60 × 108 in", note: "Cath Lab Ready" },
  { name: "Gynae Sheet", size: "59 × 90 in", note: "OB-GYN Procedures" },
  { name: "Eye Sheet", size: "35 × 30 in", note: "Ophthalmic Surgery" },
  { name: "Mortuary Bag", size: "36 × 80 in", note: "Zippered with Straps" },
  { name: "Cubicle Curtain", size: "4 × 7 ft", note: "ICU & Ward Privacy" },
];

export const FAQ_ITEMS = [
  {
    question: "Can we customize sizes, colours, and add our hospital logo?",
    answer:
      "Yes. As noted in our brochure, we handle complete customization across sizes, fabric colours, department colour-coding, and embroidered or printed hospital logos for bulk orders.",
  },
  {
    question: "Do you supply both disposable and reusable hospital linen?",
    answer:
      "Yes. We supply reusable cotton/blended linens (OT gowns, scrub suits, doctor coats, patient gowns, cotton bedsheets, aprons, curtains) as well as disposable bedsheets (with or without pillow covers) and disposable aprons.",
  },
  {
    question: "Can I order custom surgical drape dimensions?",
    answer:
      "Absolutely. Beyond our standard brochure dimensions such as Table Sheets (42 × 48 in), Abdominal Sheets (50 × 90 in), and Angiography Drapes (60 × 108 in), we can tailor sizes to your OT protocol.",
  },
  {
    question: "How do I request pricing for my hospital or clinic?",
    answer:
      "Use our Enquiries page to select your required categories, sizes, and estimated quantities. You can also call or WhatsApp us directly on +91-9601134399 or email info@thescrubsoul.com for a prompt quotation.",
  },
];
