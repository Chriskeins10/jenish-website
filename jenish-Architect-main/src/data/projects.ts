import { Project, OngoingProject } from '../types';

export const COMPLETED_PROJECTS: Project[] = [
  {
    id: "villa-horizon",
    slug: "villa-horizon",
    title: "Villa Horizon",
    tagline: "Cantilevered Coastal Luxury Residence with Seamless Indoor-Outdoor Living",
    category: "Residential",
    location: "Alibaug Coastal Bluff, Maharashtra",
    year: "2024",
    area: "9,800 sq.ft",
    clientType: "Private Estate Owner",
    scope: "Full Architectural Design & Turnkey Civil Construction",
    status: "Completed",
    heroImage: "/src/assets/images/project_villa_horizon_1792390259253.jpg",
    gallery: [
      "/src/assets/images/project_villa_horizon_1792390259253.jpg",
      "/src/assets/images/hero_modern_residence_1792390256464.jpg",
      "/src/assets/images/construction_site_framework_1792390258495.jpg"
    ],
    overview: "Perched along an elevated coastal promontory, Villa Horizon is a masterwork of exposed formwork concrete, ultra-slim structural glazing, and floating cantilevered terraces. The residence embraces the panoramic sea horizon while buffering harsh sea winds through an aerodynamically calibrated geometric roofline.",
    architecturalPhilosophy: "The design explores the tension between structural mass and spatial weightlessness. By utilizing high-strength post-tensioned slabs, we achieved 6.5-meter column-free cantilevers that appear to hover effortlessly above the infinity reflecting pool.",
    structuralEngineering: "Constructed on hard basalt rock bedrock with rock-anchored pile footings. The superstructure features grade M40 fair-faced architectural concrete with micro-silica additives to resist saline maritime corrosion.",
    sustainableFeatures: [
      "Rainwater harvesting cistern with 85,000-liter subterranean storage",
      "Low-E double glazing reducing solar heat gain by 54%",
      "Passive stack ventilation chimney channeling coastal breezes",
      "Rooftop solar photovoltaic array generating 18 kW capacity"
    ],
    specs: [
      { label: "Built-up Area", value: "9,800 sq.ft (910 sq.m)" },
      { label: "Site Footprint", value: "24,000 sq.ft" },
      { label: "Structural Framing", value: "Post-tensioned RCC & Structural Steel Hybrid" },
      { label: "Lead Architect", value: "Jenish Team (Principal Architectural Director)" },
      { label: "Construction Duration", value: "19 Months (Delivered 2 weeks ahead of schedule)" },
      { label: "Civil Contractor", value: "Jenish Turnkey Construction Division" }
    ],
    challengesAndSolutions: [
      {
        challenge: "Steep 35-degree rocky terrain with restricted heavy machinery access.",
        solution: "Engineered a modular tower crane setup and staged material delivery schedule, using lightweight self-compacting concrete pumped directly from lower access road."
      },
      {
        challenge: "Aggressive maritime atmospheric humidity and saline corrosion risk.",
        solution: "Applied migratory corrosion inhibitors in the concrete mix and used marine-grade 316 stainless steel connectors with anodized thermal-break window systems."
      }
    ],
    floorPlanNote: "Open-plan main living pavilion on upper tier with private family suites buffered below, connected by a sculptural concrete spiral staircase.",
    isFeatured: true
  },
  {
    id: "veridian-tower",
    slug: "veridian-tower",
    title: "Veridian Commercial Headquarters",
    tagline: "Next-Generation Biophilic Corporate Campus with Tiered Green Sky Terraces",
    category: "Commercial",
    location: "Bandra-Kurla Complex (BKC) Annex, Mumbai",
    year: "2023",
    area: "84,000 sq.ft",
    clientType: "Institutional Tech Group",
    scope: "Structural Engineering, Architectural Facade & Project Management",
    status: "Completed",
    heroImage: "/src/assets/images/project_commercial_tower_1792390258298.jpg",
    gallery: [
      "/src/assets/images/project_commercial_tower_1792390258298.jpg",
      "/src/assets/images/project_civic_center_1792390257987.jpg",
      "/src/assets/images/construction_site_framework_1792390258495.jpg"
    ],
    overview: "Veridian Headquarters redefines the contemporary commercial workplace by weaving biophilic cascading sky gardens into a 14-story corporate tower. Deep bronze architectural solar fins shield the building envelope while celebrating sculptural verticality.",
    architecturalPhilosophy: "Rather than an isolated glass monolith, Veridian opens vertical breezeways between departments. Deep stepped terraces provide landscaped breakout zones for workers, actively lowering ambient temperatures and filtering urban acoustic noise.",
    structuralEngineering: "Cast-in-situ reinforced concrete shear core coupled with perimeter outrigger columns. Steel composite deck flooring enables large open floor spans of up to 14 meters without intermediate columns.",
    sustainableFeatures: [
      "LEED Platinum certified energy performance design",
      "Automated solar-tracking louvers optimizing indoor daylighting",
      "Greywater treatment system providing 100% landscape irrigation",
      "High-efficiency Variable Refrigerant Flow (VRF) HVAC system"
    ],
    specs: [
      { label: "Gross Floor Area", value: "84,000 sq.ft across 14 levels" },
      { label: "Floor-to-Floor Height", value: "4.2 meters generous clearance" },
      { label: "Foundation System", value: "Bored cast-in-situ friction piles (1.2m diameter)" },
      { label: "Energy Certification", value: "LEED Platinum & IGBC Green Building" },
      { label: "Project Value", value: "Confidential Institutional Tier" }
    ],
    challengesAndSolutions: [
      {
        challenge: "Intense urban traffic corridor bordering two sides of the construction site.",
        solution: "Adopted just-in-time logistics with night delivery protocols and prefabricated perimeter curtain wall units assembled rapidly in sequenced craning."
      }
    ],
    floorPlanNote: "Efficient central service core surrounded by perimeter column-free flexible workstation layouts with direct access to shaded outdoor terraces.",
    isFeatured: true
  },
  {
    id: "lumina-pavilion",
    slug: "lumina-pavilion",
    title: "Lumina Cultural & Exhibition Center",
    tagline: "Parametric Glulam Timber & Glass Pavilion with Public Amphitheater",
    category: "Institutional",
    location: "Knowledge Park District, Pune",
    year: "2024",
    area: "32,500 sq.ft",
    clientType: "Municipal Arts Council & Foundation",
    scope: "Architectural Design, Interior Acoustics & Landscape Integration",
    status: "Completed",
    heroImage: "/src/assets/images/project_civic_center_1792390257987.jpg",
    gallery: [
      "/src/assets/images/project_civic_center_1792390257987.jpg",
      "/src/assets/images/hero_modern_residence_1792390256464.jpg",
      "/src/assets/images/project_villa_horizon_1792390259253.jpg"
    ],
    overview: "A community-focused civic landmark featuring an undulating double-curved timber canopy that mirrors surrounding foothills. The structure houses dual exhibition galleries, a 300-seat acoustic auditorium, and an open civic courtyard.",
    architecturalPhilosophy: "Architecture as civic invitation. The pavilion's fluid timber fins transition from structural roof beams into functional shade canopies and perimeter seating, erasing boundaries between public parkland and museum.",
    structuralEngineering: "Hybrid glue-laminated timber (Glulam) portal frames supported on cast-in-place concrete abutments. Parametrically calculated connections using CNC-milled steel nodes.",
    sustainableFeatures: [
      "100% sustainably harvested certified PEFC timber framework",
      "Zero net carbon footprint during operational daylight hours",
      "Geothermal heat exchange coils under public plaza cooling the main hall"
    ],
    specs: [
      { label: "Total Footprint", value: "32,500 sq.ft" },
      { label: "Auditorium Capacity", value: "320 Fixed Ergonomic Seats" },
      { label: "Structural Material", value: "Engineered Glulam + High-Transmittance Glass" },
      { label: "Year Completed", value: "2024" }
    ],
    challengesAndSolutions: [
      {
        challenge: "Achieving high acoustic clarity inside a predominantly glass and timber vaulted space.",
        solution: "Engineered micro-perforated acoustic timber paneling on ceiling ribs with concealed mineral wool absorbers that tame reverberation to a crisp 1.1 seconds."
      }
    ],
    floorPlanNote: "Double-height central gallery illuminated by northern skylights, flank-protected by insulated storage vaults and workshop spaces.",
    isFeatured: true
  },
  {
    id: "skyline-residence",
    slug: "skyline-residence",
    title: "The Solarium Hilltop Residence",
    tagline: "Contemporary Minimalist Sanctuary Framed by Cast Concrete and Reflecting Pools",
    category: "Residential",
    location: "Lonavala Foothills, Maharashtra",
    year: "2023",
    area: "12,200 sq.ft",
    clientType: "Private Family Office",
    scope: "Comprehensive Design-Build Architecture & Landscaping",
    status: "Completed",
    heroImage: "/src/assets/images/hero_modern_residence_1792390256464.jpg",
    gallery: [
      "/src/assets/images/hero_modern_residence_1792390256464.jpg",
      "/src/assets/images/project_villa_horizon_1792390259253.jpg"
    ],
    overview: "Nestled into a serene mountain saddle, this private retreat balances monolithic board-marked concrete with warm oiled teak paneling and infinity-edge water reflections. Designed for contemplative retreat and multigenerational gatherings.",
    architecturalPhilosophy: "Subtractive architecture: carving out volumes from solid stone and concrete to create protected courtyards that frame the setting sun and dramatic monsoon mountain cloudscapes.",
    structuralEngineering: "Cast board-marked concrete bearing walls with post-tensioned horizontal roof slabs that eliminate intrusive internal columns.",
    sustainableFeatures: [
      "Extensive green roof insulation reducing internal temperature swings by 6°C",
      "On-site solar water preheating and integrated greywater reuse"
    ],
    specs: [
      { label: "Area", value: "12,200 sq.ft" },
      { label: "Bedrooms", value: "5 En-suite Master Suites" },
      { label: "Construction Time", value: "21 Months" }
    ],
    challengesAndSolutions: [
      {
        challenge: "Intense seasonal monsoon rainfall exceeding 3,500 mm annually.",
        solution: "Custom multi-tier concealed drainage scuppers with oversized architectural downspouts feeding a sunken retention biopool."
      }
    ],
    floorPlanNote: "East-facing sleeping wings catching the dawn light; west-facing living pavilion opening to the dusk horizon.",
    isFeatured: true
  }
];

export const ONGOING_PROJECTS: OngoingProject[] = [
  {
    id: "opus-residences",
    slug: "opus-residences",
    title: "The Opus Sky Residences",
    category: "Turnkey Construction",
    location: "Worli Sea Face, Mumbai",
    commenced: "November 2024",
    expectedHandover: "Q3 2026",
    progressPercentage: 68,
    currentPhase: "Superstructure Level 18 Slab Casting & Facade Glazing",
    heroImage: "/src/assets/images/construction_site_framework_1792390258495.jpg",
    siteEngineer: "Jenish Senior Resident Construction Manager",
    safetyRecord: "420+ Days Zero-Lost-Time Incident Record",
    recentUpdate: "Completed Level 18 post-tensioned slab pour. Unitized double-glazed facade panels installed up to Level 11. Core plumbing shafts pressure-tested.",
    milestones: [
      {
        title: "Substructure & Basement Diaphragm Wall",
        status: "completed",
        completionDate: "Feb 2025",
        description: "3-level subterranean basement with deep foundation anchors completed."
      },
      {
        title: "RCC Superstructure Framing (Levels 1 - 15)",
        status: "completed",
        completionDate: "Aug 2025",
        description: "Shear core and post-tensioned floor slabs cast and certified."
      },
      {
        title: "Upper Superstructure & Roof Terraces (Levels 16 - 24)",
        status: "in-progress",
        description: "Currently pouring Level 18 floor plate. Target completion Nov 2025."
      },
      {
        title: "Unitized Architectural Facade & MEP Fit-Out",
        status: "in-progress",
        description: "Low-E glass curtain walls and electrical risers advancing concurrently."
      },
      {
        title: "Interior Turnkey Finishes & Commissioning",
        status: "upcoming",
        description: "Luxury Italian marble flooring, VRV commissioning, and acoustic ceilings."
      },
      {
        title: "Final Inspection & Client Handover",
        status: "upcoming",
        description: "Comprehensive occupancy certificate clearance and owner walkthrough."
      }
    ],
    specs: [
      { label: "Building Footprint", value: "115,000 sq.ft Total Built-up" },
      { label: "Floors", value: "Ground + 24 Luxury Floors" },
      { label: "Execution Model", value: "Turnkey EPC (Engineering, Procurement, Construction)" },
      { label: "Concrete Grade", value: "High-Performance M50 Self-Compacting" }
    ]
  },
  {
    id: "zenith-business-hub",
    slug: "zenith-business-hub",
    title: "Zenith Tech & Business Hub",
    category: "Commercial",
    location: "Viman Nagar Tech Corridor, Pune",
    commenced: "January 2025",
    expectedHandover: "Q4 2026",
    progressPercentage: 45,
    currentPhase: "Core Structural Framing & Shear Wall Formwork",
    heroImage: "/src/assets/images/project_commercial_tower_1792390258298.jpg",
    siteEngineer: "Lead Civil Infrastructure Engineer",
    safetyRecord: "100% PPE Compliance & Daily Tool-Box Audits",
    recentUpdate: "Erected secondary tower crane. Level 7 floor slab rebar binding underway with rigorous ultrasonic weld inspection.",
    milestones: [
      {
        title: "Excavation & Geotechnical Stabilization",
        status: "completed",
        completionDate: "April 2025",
        description: "22,000 cu.m excavation with contiguous bored piling."
      },
      {
        title: "Basement Slab & Ground Level Plinth",
        status: "completed",
        completionDate: "July 2025",
        description: "Heavy duty raft foundation slab and anti-termite waterproofing barrier."
      },
      {
        title: "Mid-Rise Structural Framing",
        status: "in-progress",
        description: "Casting slabs at 12-day per floor turnaround cycle."
      },
      {
        title: "Facade & Building Management Systems",
        status: "upcoming",
        description: "Double skin ventilated glass facade and smart energy sub-metering."
      }
    ],
    specs: [
      { label: "Total Area", value: "140,000 sq.ft Commercial Space" },
      { label: "Capacity", value: "1,200 Workstations + Auditorium" },
      { label: "Target Certification", value: "GRIHA 4-Star Green Building" }
    ]
  },
  {
    id: "solarium-estate",
    slug: "solarium-estate",
    title: "The Crest Luxury Residence",
    category: "Residential",
    location: "Udaipur Lake Ridge, Rajasthan",
    commenced: "March 2025",
    expectedHandover: "Q1 2026",
    progressPercentage: 82,
    currentPhase: "Finishing, Custom Joinery & Landscaping",
    heroImage: "/src/assets/images/hero_modern_residence_1792390256464.jpg",
    siteEngineer: "Senior Architectural Project Coordinator",
    safetyRecord: "Zero Incident Site across 300+ working days",
    recentUpdate: "Installing imported micro-cement floor finishes. Infinity pool waterproofing verified via 72-hour hydrostatic test.",
    milestones: [
      {
        title: "Civil Superstructure",
        status: "completed",
        completionDate: "June 2025",
        description: "Exposed architectural concrete columns and cantilevered roof overhangs completed."
      },
      {
        title: "MEP Rough-in & Thermal Insulation",
        status: "completed",
        completionDate: "August 2025",
        description: "High-spec acoustic drainage, concealed copper piping, and roof insulation."
      },
      {
        title: "Architectural Interior Fit-Out",
        status: "in-progress",
        description: "Custom fluted teak wall paneling and German slim-line sliding glass doors."
      },
      {
        title: "Landscape Architecture & Pool Finishing",
        status: "in-progress",
        description: "Indigenous xeriscape garden planting and granite coping for pool."
      }
    ],
    specs: [
      { label: "Residence Size", value: "14,500 sq.ft private estate" },
      { label: "Style", value: "Contemporary Minimalist Haveli" },
      { label: "Timeline", value: "Handover in 4 Months" }
    ]
  }
];
