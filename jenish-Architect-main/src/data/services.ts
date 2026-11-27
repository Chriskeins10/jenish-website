import { ServiceItem } from '../types';

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: "architectural-design",
    number: "01",
    title: "Architectural Design & Master Planning",
    shortDesc: "Visionary spatial design, solar-orientation zoning, and contextual master planning from initial conceptualization to municipal sanction drawings.",
    fullDesc: "We craft contextual, climate-responsive architectural designs that merge aesthetic boldness with pragmatic constructability. Every spatial volume is calibrated for natural cross-ventilation, daylight penetration, and structural efficiency.",
    deliverables: [
      "Conceptual massing & volumetric 3D models",
      "Detailed architectural floor plans, sections & elevations",
      "Municipal authority sanction & zoning documentation",
      "Comprehensive Building Information Modeling (BIM - LOD 350)",
      "Solar path, wind analysis & environmental zoning"
    ],
    technologies: ["AutoCAD", "Revit", "3ds Max"],
    typicalTimeline: "2 to 4 Weeks",
    iconName: "Compass",
    caseStudyRefId: "villa-horizon"
  },
  {
    id: "structural-engineering",
    number: "02",
    title: "Structural & Civil Engineering",
    shortDesc: "Precision seismic-resilient structural engineering, post-tensioned concrete designs, and rigorous geotechnical foundation engineering.",
    fullDesc: "Engineering safety is non-negotiable. Our in-house structural engineers analyze wind loads, dynamic seismic responses, soil bearing limits, and high-performance material stress to engineer graceful, slender, and durable structures.",
    deliverables: [
      "Foundation engineering & deep piling design",
      "RCC & Post-Tensioned (PT) structural detailing",
      "Structural steel framing & connection design",
      "Seismic resistance & wind tunnel load analysis",
      "Bar Bending Schedules (BBS) & material quantity bills (BOQ)"
    ],
    technologies: ["AutoCAD", "Revit", "3ds Max"],
    typicalTimeline: "2 to 4 Weeks",
    iconName: "Boxes",
    caseStudyRefId: "veridian-tower"
  },
  {
    id: "interior-architecture",
    number: "03",
    title: "Interior Architecture & Custom Fit-Out",
    shortDesc: "Bespoke interior spatial choreography, acoustic balancing, custom millwork engineering, and tailored luxury lighting environments.",
    fullDesc: "Interior spaces should feel seamless with the exterior architectural envelope. We design bespoke joinery, integrate smart home automation, select tactile natural materials, and curate micro-architectural lighting scenes.",
    deliverables: [
      "Interior spatial layouts & furniture ergonomics",
      "Custom millwork, joinery & cabinetry shop drawings",
      "Comprehensive lighting schedules & electrical design",
      "Material palette selection (Italian marble, veneers, acoustic woods)",
      "Reflected ceiling plans (RCP) & HVAC integration"
    ],
    technologies: ["AutoCAD", "Revit", "3ds Max"],
    typicalTimeline: "2 to 4 Weeks",
    iconName: "Layers",
    caseStudyRefId: "lumina-pavilion"
  },
  {
    id: "residential-construction",
    number: "04",
    title: "Turnkey Luxury Residential Construction",
    shortDesc: "End-to-end execution of bespoke private villas, luxury estates, and duplex residences with rigorous on-site quality benchmarks.",
    fullDesc: "From initial excavation to final coat of micro-cement, we supervise every pour, weld, and tile. Our turnkey model unifies architectural intent with construction craftsmanship, eliminating contractor blame-games and cost overruns.",
    deliverables: [
      "Turnkey site management & full civil execution",
      "Reinforced concrete slab pours with laser leveling",
      "Thermal waterproofing & acoustic dampening installations",
      "Full MEP (Mechanical, Electrical, Plumbing) rough-ins",
      "Final handover inspection with warranty dossier"
    ],
    technologies: ["AutoCAD", "Revit", "3ds Max"],
    typicalTimeline: "2 to 4 Weeks",
    iconName: "Home",
    caseStudyRefId: "villa-horizon"
  },
  {
    id: "commercial-institutional",
    number: "05",
    title: "Commercial & Institutional Development",
    shortDesc: "Scalable commercial offices, educational facilities, and corporate headquarters engineered for productivity, lifecycle durability, and LEED compliance.",
    fullDesc: "Commercial projects demand strict adherence to deadlines, fire-life safety codes, high occupant circulation, and energy conservation. We deliver corporate assets that elevate brand stature and lower operating expenditure.",
    deliverables: [
      "High-occupancy egress & fire safety integration",
      "Double-glazed unitized curtain wall facade installation",
      "LEED & Green Building energy modeling",
      "High-speed elevator core & utility shaft engineering",
      "Phase-wise handover & commissioning certification"
    ],
    technologies: ["AutoCAD", "Revit", "3ds Max"],
    typicalTimeline: "2 to 4 Weeks",
    iconName: "Building2",
    caseStudyRefId: "veridian-tower"
  },
  {
    id: "retrofit-management",
    number: "06",
    title: "Renovation, Retrofit & Project Management",
    shortDesc: "Structural retrofitting, heritage conservation, spatial reconfiguration, and independent owner's representative project management.",
    fullDesc: "Extending the lifespan of existing structures through carbon-fiber polymer wrapping, jacketing of columns, internal wall removal with steel header supports, and comprehensive project timeline audits.",
    deliverables: [
      "Non-destructive structural integrity testing (NDT)",
      "Column jacketing & structural retrofitting",
      "As-built 3D point-cloud laser scanning",
      "Contractor procurement & budget variance audits",
      "Comprehensive quality control (QA/QC) logbooks"
    ],
    technologies: ["AutoCAD", "Revit", "3ds Max"],
    typicalTimeline: "2 to 4 Weeks",
    iconName: "Wrench",
    caseStudyRefId: "opus-residences"
  },
  {
    id: "landscape-architecture",
    number: "07",
    title: "Landscape Architecture & Site Development",
    shortDesc: "Site-responsive landscape design, hardscape engineering, softscape planting, and irrigation infrastructure that complete the built environment.",
    fullDesc: "Landscape is the connective tissue between a building and its setting. We engineer site grading, drainage, and hardscape structures, then layer planting, lighting, and irrigation so the grounds mature into the architectural composition rather than competing with it.",
    deliverables: [
      "Site grading, levels & stormwater drainage design",
      "Hardscape layouts: paving, decks, retaining walls & pergolas",
      "Plant selection, softscape zoning & soil specification",
      "Irrigation networks, landscape lighting & water features",
      "Terrace gardens, green roofs & seasonal maintenance schedules"
    ],
    technologies: ["AutoCAD", "Revit", "3ds Max"],
    typicalTimeline: "2 to 4 Weeks",
    iconName: "Trees",
    caseStudyRefId: "villa-horizon"
  }
];
