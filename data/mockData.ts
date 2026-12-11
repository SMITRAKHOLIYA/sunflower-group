import type {
  Property,
  Project,
  ServiceItem,
  Locality,
  PartnerPlaceholder,
  TeamMemberPlaceholder,
  TestimonialPlaceholder,
  BlogPost,
} from "@/types/real-estate";

export const AHMEDABAD_LOCALITIES: Locality[] = [
  {
    id: "loc-sbr",
    name: "Sindhu Bhavan Road (SBR)",
    corridor: "West Ahmedabad",
    profile: "Premier luxury residential & high-street retail boulevard.",
    image: "/images/corridors/sindhu-bhavan-road.jpg",
  },
  {
    id: "loc-ambli",
    name: "Ambli–Bopal Road",
    corridor: "West Ahmedabad",
    profile: "Low-density bespoke villas, golf-side estates, and sky penthouses.",
    image: "/images/corridors/ambli-bopal.webp",
  },
  {
    id: "loc-prahlad",
    name: "Prahlad Nagar",
    corridor: "SG Highway Belt",
    profile: "Established corporate headquarters and executive residences.",
    image: "/images/corridors/prahlad-nagar.jpg",
  },
  {
    id: "loc-thaltej",
    name: "Thaltej & Shilaj",
    corridor: "North-West Corridor",
    profile: "Architectural residences balancing greenery with urban connectivity.",
    image: "/images/corridors/thaltej-shilaj.jpg",
  },
  {
    id: "loc-science-city",
    name: "Science City",
    corridor: "SG Highway West",
    profile: "Expansive gated communities and contemporary family sanctuaries.",
    image: "/images/corridors/science-city.jpg",
  },
  {
    id: "loc-gift",
    name: "SG Highway & GIFT Corridor",
    corridor: "Institutional & IT Belt",
    profile: "Grade-A commercial towers and institutional investment hubs.",
    image: "/images/corridors/sg-highway-gift.jpg",
  },
];

export const MOCK_PROPERTIES: Property[] = [
  {
    id: "prop-demo-01",
    slug: "ambli-courtyard-sky-residence",
    title: "The Courtyard Sky Residence",
    isDemoPlaceholder: true,
    purpose: "sale",
    category: "Penthouse",
    locality: "Ambli–Bopal Road",
    city: "Ahmedabad",
    priceDisplay: "Price on Request (Demo Placeholder)",
    budgetBucket: "5cr-plus",
    bhk: "4 BHK",
    areaSqFt: 4850,
    areaDisplay: "4,850 sq.ft. (Demo)",
    availability: "Demo Placeholder — Available",
    featured: true,
    heroImage: "/images/residential-sanctuary.jpg",
    gallery: [
      "/images/residential-sanctuary.jpg",
      "/images/hero-architecture.jpg",
      "/images/ahmedabad-courtyard.jpg",
    ],
    summary:
      "Phase 1 architectural showcase listing illustrating a double-height sky residence layout in West Ahmedabad.",
    description:
      "This demonstration listing illustrates the presentation of a flagship residential building in Phase 1. In Phase 2, verified unit inventory, pricing, GUJRERA registration numbers, and possession status will sync directly from the SUNFLORA GROUP CMS.",
    specifications: [
      { label: "Configuration", value: "4 BHK + Private Terrace (Demo)" },
      { label: "Super Built-Up Area", value: "4,850 sq.ft. (Placeholder)" },
      { label: "Orientation", value: "East–North Cross-Ventilated" },
      { label: "Parking Allocation", value: "3 Covered Bays (Demo)" },
      { label: "Possession", value: "Pending Live CRM Data" },
    ],
    amenities: [
      "Private Elevator Foyer",
      "Double-Height Living Volume",
      "Landscaped Sky Deck",
      "Temperature-Controlled Lap Pool",
      "Residents' Reading Lounge",
      "24/7 Concierge & Security",
    ],
    floorPlans: [
      {
        id: "fp-01-a",
        label: "Lower Level — Living & Veranda",
        areaSqFt: 3100,
        configuration: "Foyer, Double-Height Living, Dining, Kitchen, 2 Suites",
        notes: "Illustrative Phase 1 floor-plan placeholder.",
      },
      {
        id: "fp-01-b",
        label: "Upper Level — Master Suite & Terrace",
        areaSqFt: 1750,
        configuration: "Master Pavilion, Study Lounge, Open Sky Deck",
        notes: "Illustrative Phase 1 floor-plan placeholder.",
      },
    ],
    builderPlaceholder: {
      name: "SUNFLORA GROUP (Developer Record Pending Phase 2 Verification)",
      reraPlaceholder: "GUJRERA ID: Pending Live Inventory Sync",
      note: "Verified project and RERA details will populate from backend records.",
    },
    coordinatesPlaceholder: "Ambli–Bopal Corridor, Ahmedabad (Illustrative Map Zone)",
  },
  {
    id: "prop-demo-02",
    slug: "sbr-travertine-villa-estate",
    title: "SBR Travertine Courtyard Villa",
    isDemoPlaceholder: true,
    purpose: "sale",
    category: "Villa & Bungalow",
    locality: "Sindhu Bhavan Road (SBR)",
    city: "Ahmedabad",
    priceDisplay: "Price on Request (Demo Placeholder)",
    budgetBucket: "5cr-plus",
    bhk: "5 BHK",
    areaSqFt: 6200,
    areaDisplay: "6,200 sq.ft. (Demo)",
    availability: "Demo Placeholder — Pre-Launch",
    featured: true,
    heroImage: "/images/ahmedabad-courtyard.jpg",
    gallery: [
      "/images/ahmedabad-courtyard.jpg",
      "/images/hero-architecture.jpg",
      "/images/residential-sanctuary.jpg",
    ],
    summary:
      "Phase 1 demonstration listing showcasing a contemporary Ahmedabad courtyard bungalow with jaali light screens.",
    description:
      "Designed as a Phase 1 UI reference for independent luxury bungalows along Sindhu Bhavan Road. All specifications, pricing, and availability indicators are explicit placeholders awaiting Phase 2 CRM integration.",
    specifications: [
      { label: "Configuration", value: "5 BHK Independent Villa (Demo)" },
      { label: "Plot & Built Area", value: "6,200 sq.ft. (Placeholder)" },
      { label: "Courtyard Feature", value: "Central Water Court & Jaali" },
      { label: "Parking Allocation", value: "4 Private Bays (Demo)" },
      { label: "Possession", value: "Pending Live CRM Data" },
    ],
    amenities: [
      "Private Reflecting Pool",
      "Carved Stone Jaali Facade",
      "Home Theatre & Wine Cellar Space",
      "Private Lift Shaft",
      "EV Charging Bay",
      "Solar-Ready Roof Terrace",
    ],
    floorPlans: [
      {
        id: "fp-02-a",
        label: "Ground & Courtyard Level",
        areaSqFt: 3400,
        configuration: "Arrival Court, Formal Lounge, Dining, Guest Suite",
        notes: "Illustrative Phase 1 floor-plan placeholder.",
      },
      {
        id: "fp-02-b",
        label: "First Floor Private Suites",
        areaSqFt: 2800,
        configuration: "3 Bedroom Suites, Family Den, Veranda",
        notes: "Illustrative Phase 1 floor-plan placeholder.",
      },
    ],
    builderPlaceholder: {
      name: "SUNFLORA GROUP (Developer Record Pending Phase 2 Verification)",
      reraPlaceholder: "GUJRERA ID: Pending Live Inventory Sync",
      note: "Verified project details will appear in Phase 2.",
    },
    coordinatesPlaceholder: "Sindhu Bhavan Road, Ahmedabad (Illustrative Map Zone)",
  },
  {
    id: "prop-demo-03",
    slug: "prahlad-nagar-grade-a-corporate-floor",
    title: "Prahlad Nagar Grade-A Corporate Floor",
    isDemoPlaceholder: true,
    purpose: "commercial",
    category: "Grade-A Office",
    locality: "Prahlad Nagar",
    city: "Ahmedabad",
    priceDisplay: "Lease / Sale Terms on Request (Demo)",
    budgetBucket: "2cr-5cr",
    bhk: "Commercial",
    areaSqFt: 5400,
    areaDisplay: "5,400 sq.ft. (Demo)",
    availability: "Demo Placeholder — Lease Ready",
    featured: true,
    heroImage: "/images/commercial-tower.jpg",
    gallery: [
      "/images/commercial-tower.jpg",
      "/images/hero-architecture.jpg",
    ],
    summary:
      "Phase 1 commercial showcase representing a full-floor Grade-A corporate suite on the SG Highway business belt.",
    description:
      "An illustrative commercial listing demonstrating how corporate office floors, retail showrooms, and institutional assets are presented on the SUNFLORA GROUP platform.",
    specifications: [
      { label: "Asset Class", value: "Grade-A Corporate Office (Demo)" },
      { label: "Floor Area", value: "5,400 sq.ft. Contiguous (Placeholder)" },
      { label: "Ceiling Height", value: "12.5 ft Clear Slab-to-Slab" },
      { label: "Power Backup", value: "100% DG Redundancy" },
      { label: "Certifications", value: "Pending Live Building Specs" },
    ],
    amenities: [
      "Double-Height Arrival Lobby",
      "High-Speed Destination Elevators",
      "Executive Boardroom Zone",
      "Multi-Level Basement Parking",
      "24/7 Access Control",
      "Cafeteria & Breakout Terrace",
    ],
    floorPlans: [
      {
        id: "fp-03-a",
        label: "Typical Contiguous Office Floor",
        areaSqFt: 5400,
        configuration: "Open Workstation Grid, 4 Cabins, 2 Conference Rooms",
        notes: "Illustrative Phase 1 floor-plan placeholder.",
      },
    ],
    builderPlaceholder: {
      name: "SUNFLORA GROUP (Developer Record Pending Phase 2 Verification)",
      reraPlaceholder: "GUJRERA ID: Pending Live Inventory Sync",
      note: "Commercial project specs will sync from Laravel backend.",
    },
    coordinatesPlaceholder: "Prahlad Nagar, SG Highway, Ahmedabad",
  },
  {
    id: "prop-demo-04",
    slug: "thaltej-executive-3bhk-residence",
    title: "Thaltej Sanctuary Residence",
    isDemoPlaceholder: true,
    purpose: "rent",
    category: "Sky Residence",
    locality: "Thaltej & Shilaj",
    city: "Ahmedabad",
    priceDisplay: "Monthly Lease on Request (Demo)",
    budgetBucket: "lease",
    bhk: "3 BHK",
    areaSqFt: 2650,
    areaDisplay: "2,650 sq.ft. (Demo)",
    availability: "Demo Placeholder — Lease Ready",
    featured: false,
    heroImage: "/images/hero-architecture.jpg",
    gallery: [
      "/images/hero-architecture.jpg",
      "/images/residential-sanctuary.jpg",
    ],
    summary:
      "Phase 1 executive rental placeholder illustrating curated long-term residential leasing in Thaltej.",
    description:
      "Demonstrates the residential leasing workflow for corporate expatriates and families seeking refined homes in Thaltej and Shilaj.",
    specifications: [
      { label: "Configuration", value: "3 BHK + Study (Demo)" },
      { label: "Area", value: "2,650 sq.ft. (Placeholder)" },
      { label: "Furnishing", value: "Semi-Furnished Architectural Finish" },
      { label: "Lease Tenure", value: "Minimum 11 / 24 Months (Demo)" },
    ],
    amenities: [
      "Landscaped Central Lawn",
      "Clubhouse & Fitness Studio",
      "2 Covered Parking Bays",
      "24/7 Gated Security",
    ],
    floorPlans: [
      {
        id: "fp-04-a",
        label: "3 BHK Residence Plan",
        areaSqFt: 2650,
        configuration: "Living–Dining, Balcony Deck, 3 Suites, Utility",
        notes: "Illustrative Phase 1 floor-plan placeholder.",
      },
    ],
    builderPlaceholder: {
      name: "SUNFLORA GROUP (Developer Record Pending Phase 2 Verification)",
      reraPlaceholder: "GUJRERA ID: Pending Live Inventory Sync",
      note: "Verified unit details will populate in Phase 2.",
    },
    coordinatesPlaceholder: "Thaltej–Shilaj Road, Ahmedabad",
  },
  {
    id: "prop-demo-05",
    slug: "science-city-pavilion-4bhk",
    title: "Science City Pavilion Residence",
    isDemoPlaceholder: true,
    purpose: "sale",
    category: "Sky Residence",
    locality: "Science City",
    city: "Ahmedabad",
    priceDisplay: "Price on Request (Demo Placeholder)",
    budgetBucket: "2cr-5cr",
    bhk: "4 BHK",
    areaSqFt: 3550,
    areaDisplay: "3,550 sq.ft. (Demo)",
    availability: "Demo Placeholder — Under Advisory",
    featured: false,
    heroImage: "/images/residential-sanctuary.jpg",
    gallery: [
      "/images/residential-sanctuary.jpg",
      "/images/ahmedabad-courtyard.jpg",
    ],
    summary:
      "Phase 1 demonstration residence in the Science City growth corridor with generous natural light.",
    description:
      "An illustrative 4 BHK residence showcase highlighting spacious family living in Ahmedabad's Science City micro-market.",
    specifications: [
      { label: "Configuration", value: "4 BHK Family Residence (Demo)" },
      { label: "Area", value: "3,550 sq.ft. (Placeholder)" },
      { label: "Balcony", value: "Wrap-Around Sunset Deck" },
    ],
    amenities: [
      "Indoor Swimming Pool",
      "Children's Sensory Park",
      "Banquet & Co-Working Lounge",
      "Jogging & Cycling Track",
    ],
    floorPlans: [
      {
        id: "fp-05-a",
        label: "4 BHK Typical Floor Plan",
        areaSqFt: 3550,
        configuration: "4 Bedrooms, 4 Baths, Family Lounge, Sit-Out",
        notes: "Illustrative Phase 1 floor-plan placeholder.",
      },
    ],
    builderPlaceholder: {
      name: "SUNFLORA GROUP (Developer Record Pending Phase 2 Verification)",
      reraPlaceholder: "GUJRERA ID: Pending Live Inventory Sync",
      note: "Pending Phase 2 backend connection.",
    },
    coordinatesPlaceholder: "Science City Road, Ahmedabad",
  },
  {
    id: "prop-demo-06",
    slug: "sg-highway-flagship-retail-showroom",
    title: "SG Highway Flagship Retail Showroom",
    isDemoPlaceholder: true,
    purpose: "commercial",
    category: "Retail Showroom",
    locality: "SG Highway & GIFT Corridor",
    city: "Ahmedabad",
    priceDisplay: "Price / Lease on Request (Demo)",
    budgetBucket: "5cr-plus",
    bhk: "Commercial",
    areaSqFt: 7800,
    areaDisplay: "7,800 sq.ft. (Demo)",
    availability: "Demo Placeholder — Available",
    featured: false,
    heroImage: "/images/commercial-tower.jpg",
    gallery: [
      "/images/commercial-tower.jpg",
      "/images/hero-architecture.jpg",
    ],
    summary:
      "Phase 1 commercial retail showcase with double-height highway frontage on SG Highway.",
    description:
      "Demonstrates high-visibility retail and showroom developments crafted for flagship brands in Ahmedabad.",
    specifications: [
      { label: "Asset Class", value: "High-Street Flagship Retail (Demo)" },
      { label: "Frontage", value: "65 ft Highway Facing (Placeholder)" },
      { label: "Area", value: "7,800 sq.ft. Ground + Mezzanine" },
    ],
    amenities: [
      "Double-Height Glass Facade",
      "Dedicated Valet Drop-Off",
      "Service Elevator Access",
      "High-Load Electrical Provision",
    ],
    floorPlans: [
      {
        id: "fp-06-a",
        label: "Ground + Mezzanine Retail",
        areaSqFt: 7800,
        configuration: "Showroom Floor, Mezzanine Gallery, Back-of-House",
        notes: "Illustrative Phase 1 floor-plan placeholder.",
      },
    ],
    builderPlaceholder: {
      name: "SUNFLORA GROUP (Developer Record Pending Phase 2 Verification)",
      reraPlaceholder: "GUJRERA ID: Pending Live Inventory Sync",
      note: "Pending Phase 2 backend connection.",
    },
    coordinatesPlaceholder: "SG Highway, Ahmedabad",
  },
];

export const MOCK_PROJECTS: Project[] = [
  {
    id: "proj-demo-01",
    slug: "aurelia-courtyard-residences-ambli",
    name: "The Aurelia Courtyard (Demo Project)",
    isDemoPlaceholder: true,
    type: "Residential",
    locality: "Ambli–Bopal Road, Ahmedabad",
    status: "Phase 1 Showcase Placeholder",
    configurations: "4 & 5 BHK Sky Residences",
    areaRange: "4,200 – 6,800 sq.ft. (Demo)",
    heroImage: "/images/hero-architecture.jpg",
    gallery: [
      "/images/hero-architecture.jpg",
      "/images/residential-sanctuary.jpg",
      "/images/ahmedabad-courtyard.jpg",
    ],
    tagline: "Low-density architectural living framed by water courts and travertine.",
    description:
      "An illustrative flagship residential development concept for Phase 1. Showcases how SUNFLORA GROUP presents landmark Ahmedabad projects with spatial storytelling and floor-plan previews.",
    amenities: [
      "Infinity Reflecting Pool",
      "Private Concierge & Valet",
      "Wellness Spa & Movement Studio",
      "Landscaped Sculpture Court",
      "Private Dining & Wine Lounge",
      "EV-Ready Basement Parking",
    ],
    floorPlans: [
      {
        id: "proj-fp-1",
        label: "Wing A — 4 BHK Sky Villa",
        areaSqFt: 4200,
        configuration: "4 Suites, Double-Height Living, Private Lift Lobby",
        notes: "Phase 1 illustrative floor plan.",
      },
      {
        id: "proj-fp-2",
        label: "Penthouse — 5 BHK Crown",
        areaSqFt: 6800,
        configuration: "5 Suites, Sky Pool Deck, Entertainment Pavilion",
        notes: "Phase 1 illustrative floor plan.",
      },
    ],
    builderName: "SUNFLORA GROUP (Phase 1 Showcase Placeholder)",
    availabilityNote:
      "Availability matrix and live unit inventory will connect to the Laravel backend in Phase 2.",
  },
  {
    id: "proj-demo-02",
    slug: "meridian-one-commercial-prahlad-nagar",
    name: "Meridian One Tower (Demo Project)",
    isDemoPlaceholder: true,
    type: "Commercial",
    locality: "Prahlad Nagar, SG Highway",
    status: "Phase 1 Showcase Placeholder",
    configurations: "Grade-A Office Spaces & Flagship Retail",
    areaRange: "2,800 – 18,000 sq.ft. (Demo)",
    heroImage: "/images/commercial-tower.jpg",
    gallery: [
      "/images/commercial-tower.jpg",
      "/images/hero-architecture.jpg",
    ],
    tagline: "Brushed bronze fins and column-free corporate offices on SG Highway.",
    description:
      "A Phase 1 commercial project placeholder demonstrating institutional-grade office and retail presentation for Ahmedabad's corporate corridor.",
    amenities: [
      "Double-Height Travertine Lobby",
      "Smart Destination Dispatch Lifts",
      "Rooftop Executive Lounge",
      "100% Power Backup",
      "Multi-Tier Security",
    ],
    floorPlans: [
      {
        id: "proj-fp-3",
        label: "Full Corporate Floor Plan",
        areaSqFt: 18000,
        configuration: "Column-Free Core, 4 Corner Executive Zones",
        notes: "Phase 1 illustrative floor plan.",
      },
    ],
    builderName: "SUNFLORA GROUP (Phase 1 Showcase Placeholder)",
    availabilityNote:
      "Lease and acquisition schedules will populate from Phase 2 CRM.",
  },
  {
    id: "proj-demo-03",
    slug: "vasundhara-jaali-villas-sbr",
    name: "Vasundhara Jaali Enclave (Demo Project)",
    isDemoPlaceholder: true,
    type: "Residential",
    locality: "Sindhu Bhavan Road, Ahmedabad",
    status: "Phase 1 Showcase Placeholder",
    configurations: "Bespoke Courtyard Villas",
    areaRange: "5,500 – 7,900 sq.ft. (Demo)",
    heroImage: "/images/ahmedabad-courtyard.jpg",
    gallery: [
      "/images/ahmedabad-courtyard.jpg",
      "/images/residential-sanctuary.jpg",
    ],
    tagline: "Modern-heritage bungalows celebrating Ahmedabad's craft and climate.",
    description:
      "A Phase 1 placeholder celebrating climate-responsive luxury residences with shaded verandas, carved stone jaalis, and serene water courts.",
    amenities: [
      "Private Plunge Pools",
      "Shaded Veranda Courtyards",
      "Residents' Clubhouse",
      "24/7 Perimeter Security",
    ],
    floorPlans: [
      {
        id: "proj-fp-4",
        label: "Courtyard Villa Type A",
        areaSqFt: 5500,
        configuration: "5 BHK, Central Water Court, Servant Quarters",
        notes: "Phase 1 illustrative floor plan.",
      },
    ],
    builderName: "SUNFLORA GROUP (Phase 1 Showcase Placeholder)",
    availabilityNote: "Pending Phase 2 live inventory integration.",
  },
];

export const ADVISORY_SERVICES: ServiceItem[] = [
  {
    id: "srv-residential",
    slug: "residential-towers",
    title: "Residential Towers & Sky Homes",
    subtitle: "Architectural Apartments & Penthouses",
    description:
      "Design, engineering, and construction of low-density 3, 4 & 5 BHK sky residences with generous cross-ventilation, double-height foyers, and curated lifestyle amenities across West Ahmedabad.",
    deliverables: [
      "Low-density floor plates & private elevator lobbies",
      "Earthquake-resistant RCC & acoustic facade engineering",
      "Transparent GUJRERA milestones & sample suite previews",
    ],
    iconName: "Home",
  },
  {
    id: "srv-villas",
    slug: "courtyard-villas",
    title: "Courtyard Villas & Plotted Enclaves",
    subtitle: "Climate-Responsive Independent Homes",
    description:
      "Bespoke courtyard bungalows and gated bungalow enclaves centered around shaded verandas, natural stone jaalis, landscaped courts, and private plunge decks.",
    deliverables: [
      "Vastu-harmonized & daylight-optimized villa planning",
      "Carved stone masonry & water-court landscaping",
      "End-to-end infrastructure & gated security services",
    ],
    iconName: "Landmark",
  },
  {
    id: "srv-commercial",
    slug: "commercial-developments",
    title: "Commercial Towers & Retail Plazas",
    subtitle: "Grade-A Workspaces & Showrooms",
    description:
      "Development of column-free corporate office buildings and high-visibility retail frontages engineered for institutional durability along SG Highway and GIFT corridors.",
    deliverables: [
      "Efficient structural column grids & double-height lobbies",
      "High-speed destination elevators & multi-tier parking",
      "100% power redundancy & sustainable MEP systems",
    ],
    iconName: "Building2",
  },
  {
    id: "srv-jv",
    slug: "land-joint-ventures",
    title: "Land Acquisition & Joint Development",
    subtitle: "Partnering With Ahmedabad Landowners",
    description:
      "Collaborative joint-venture and redevelopment partnerships that unlock architectural and long-term value for residential, commercial, and mixed-use land parcels across Gujarat.",
    deliverables: [
      "Feasibility, FSI & architectural massing studies",
      "Transparent revenue-share or area-share JV structuring",
      "Complete design, statutory approvals & project execution",
    ],
    iconName: "TrendingUp",
  },
  {
    id: "srv-handover",
    slug: "engineering-stewardship",
    title: "Construction QA & Handover Care",
    subtitle: "End-to-End Build Governance",
    description:
      "Strict in-house material testing, waterproofing checks, and post-possession society onboarding ensuring every SUNFLORA GROUP building ages with dignity.",
    deliverables: [
      "Multi-stage structural, concrete & MEP quality audits",
      "BU certification & complete legal handover dossiers",
      "Structured post-handover building maintenance support",
    ],
    iconName: "KeyRound",
  },
];

export const PARTNER_PLACEHOLDERS: PartnerPlaceholder[] = [
  {
    id: "part-1",
    name: "Architectural Partner Slot 01",
    category: "Lead Master Planning & Facade Design",
    note: "Verified architectural studio credits will sync in Phase 2.",
  },
  {
    id: "part-2",
    name: "Structural Engineering Slot 02",
    category: "Seismic RCC & Foundation Consultants",
    note: "Verified structural engineering alliance pending Phase 2 data.",
  },
  {
    id: "part-3",
    name: "Landscape Studio Slot 03",
    category: "Courtyard & Water-Court Ecology",
    note: "Verified landscape architecture alliance pending Phase 2 data.",
  },
  {
    id: "part-4",
    name: "MEP & Sustainability Slot 04",
    category: "HVAC, Solar & Water Conservation",
    note: "Verified MEP & green-building consultant pending Phase 2 data.",
  },
  {
    id: "part-5",
    name: "Banking Finance Slot 05",
    category: "APF & Home Loan Banking Alliances",
    note: "Approved project finance bank panels pending Phase 2 data.",
  },
  {
    id: "part-6",
    name: "Material & Craft Slot 06",
    category: "Elevators, Glazing & Stone Engineering",
    note: "Verified OEM & facade engineering partners pending Phase 2 data.",
  },
];

export const TEAM_PLACEHOLDERS: TeamMemberPlaceholder[] = [
  {
    id: "team-1",
    name: "Managing Director (Profile Placeholder)",
    role: "Founder & Principal Builder",
    specialty: "Project Vision, Land & Development Strategy",
    bio: "Verified leadership biography and completed project portfolio will be populated from the Phase 2 CMS.",
  },
  {
    id: "team-2",
    name: "Head of Engineering (Placeholder)",
    role: "Director — Structural & Site Execution",
    specialty: "RCC Engineering, QA & Construction Delivery",
    bio: "Verified engineering leadership profile pending Phase 2 CMS integration.",
  },
  {
    id: "team-3",
    name: "Head of Design & Planning (Placeholder)",
    role: "Principal Architect — Projects",
    specialty: "Master Planning, Daylighting & Spatial Craft",
    bio: "Verified architectural leadership profile pending Phase 2 CMS integration.",
  },
];

export const TESTIMONIAL_PLACEHOLDERS: TestimonialPlaceholder[] = [
  {
    id: "test-1",
    clientLabel: "Homeowner Testimonial Placeholder 01",
    context: "Sky Residence Owner — West Ahmedabad (Sample Format)",
    quote:
      "\"[Phase 1 Placeholder] Verified homeowner reflections from delivered SUNFLORA GROUP residences will be published here once connected to the Phase 2 review repository.\"",
    isPlaceholder: true,
  },
  {
    id: "test-2",
    clientLabel: "Commercial Occupant Placeholder 02",
    context: "Corporate Floor Occupant — SG Highway (Sample Format)",
    quote:
      "\"[Phase 1 Placeholder] Authentic client feedback from commercial tenants and buyers will replace this placeholder block in Phase 2.\"",
    isPlaceholder: true,
  },
  {
    id: "test-3",
    clientLabel: "Land Partner Testimonial Placeholder 03",
    context: "Joint Development Partner — Ahmedabad (Sample Format)",
    quote:
      "\"[Phase 1 Placeholder] Reserved for verified homeowner, corporate buyer, and joint-development partner endorsements.\"",
    isPlaceholder: true,
  },
];

export const MOCK_BLOG_POSTS: BlogPost[] = [
  {
    id: "blog-1",
    slug: "architectural-evolution-west-ahmedabad",
    title: "The Architectural Evolution of West Ahmedabad's Luxury Corridors",
    category: "Architecture & Urbanism",
    publishedAt: "Phase 1 Editorial Sample",
    readTime: "5 min read",
    excerpt:
      "How Sindhu Bhavan Road and Ambli–Bopal are shifting toward low-density, climate-responsive residences.",
    image: "/images/ahmedabad-courtyard.jpg",
    sections: [
      {
        heading: "Beyond Vertical Density",
        body: "Discerning homeowners in Ahmedabad increasingly prioritize natural cross-ventilation, shaded verandas, and quiet acoustic separation over sheer tower height. Contemporary developments along Ambli–Bopal and SBR are embracing travertine facades, deeper overhangs, and landscaped courtyards.",
      },
      {
        heading: "What a Builder Prioritizes",
        body: "When evaluating a new residence, examine structural column layout, floor-plate efficiency, elevator-to-apartment ratios, solar orientation, waterproofing specs, and long-term maintenance alongside GUJRERA documentation.",
      },
    ],
  },
  {
    id: "blog-2",
    slug: "grade-a-commercial-outlook-sg-highway",
    title: "Evaluating Grade-A Commercial Spaces Along SG Highway & GIFT",
    category: "Commercial Intelligence",
    publishedAt: "Phase 1 Editorial Sample",
    readTime: "4 min read",
    excerpt:
      "Key spatial, structural, and connectivity benchmarks for corporate occupiers in Ahmedabad.",
    image: "/images/commercial-tower.jpg",
    sections: [
      {
        heading: "The Flight to Quality",
        body: "Modern enterprises are consolidating into buildings that offer high-efficiency column grids, abundant natural daylight, destination-dispatch elevators, and seamless metro or highway access.",
      },
      {
        heading: "Specification Checklist",
        body: "Before committing to a long-term corporate lease or floor acquisition, assess parking ratios, HVAC tonnage, DG backup capacity, and institutional building management.",
      },
    ],
  },
  {
    id: "blog-3",
    slug: "due-diligence-luxury-real-estate-gujarat",
    title: "Essential Due Diligence for High-Value Real Estate in Gujarat",
    category: "Buyer & Engineering Guide",
    publishedAt: "Phase 1 Editorial Sample",
    readTime: "6 min read",
    excerpt:
      "A structured framework covering title clarity, RERA verification, and specification audits.",
    image: "/images/residential-sanctuary.jpg",
    sections: [
      {
        heading: "Clarity Before Commitment",
        body: "Every significant real estate acquisition begins with transparent legal and technical verification—from title chain continuity and approved FSI to carpet-area definitions under RERA.",
      },
      {
        heading: "Choosing a Trusted Developer",
        body: "A disciplined builder prioritizes transparent statutory compliance, clean engineering drawings, and milestone-driven delivery so homeowners and corporate buyers enjoy lasting asset confidence.",
      },
    ],
  },
];
