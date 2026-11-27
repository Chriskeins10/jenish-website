import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  CheckCircle,
  Layers,
  Frame,
  DraftingCompass,
  Droplets,
  ClipboardCheck,
  ShieldCheck,
  LucideIcon,
} from 'lucide-react';
import { COMPANY_CONFIG } from '../config/company';

interface CivilStandard {
  number: string;
  title: string;
  description: string;
  Icon: LucideIcon;
  image: string;
  imageAlt: string;
  /** Tailwind object-position class; lets two cards share a photo without looking identical */
  imagePosition?: string;
}

const CIVIL_STANDARDS: CivilStandard[] = [
  {
    number: "01",
    title: "Quality Material Selection",
    description:
      "Carefully sourced, high-quality construction materials that ensure durability, reliability, and long-term performance.",
    Icon: Layers,
    image: "/src/assets/images/standards/material-testing.jpg",
    imageAlt: "Engineer performing a concrete slump test on site",
    imagePosition: "object-[center_22%]",
  },
  {
    number: "02",
    title: "Structural Integrity",
    description:
      "Strong structural foundations, engineering precision, and dependable construction techniques.",
    Icon: Frame,
    image: "/src/assets/images/standards/structural-reinforcement.jpg",
    imageAlt: "Inspector verifying reinforcement bars and formwork",
    imagePosition: "object-[center_20%]",
  },
  {
    number: "03",
    title: "Precision in Execution",
    description:
      "Accurate measurements, detailed planning, and attention to every construction detail.",
    Icon: DraftingCompass,
    image: "/src/assets/images/standards/facade-precision.jpg",
    imageAlt: "Precisely aligned facade and balcony detailing",
    imagePosition: "object-center",
  },
  {
    number: "04",
    title: "Waterproofing & Protection",
    description:
      "Effective waterproofing and preventive measures to protect buildings against moisture and damage.",
    Icon: Droplets,
    image: "/src/assets/images/standards/waterproofing-application.jpg",
    imageAlt: "Workers applying protective waterproofing membrane to a terrace",
    imagePosition: "object-[center_42%]",
  },
  {
    number: "05",
    title: "Project Supervision",
    description:
      "Continuous site monitoring, progress tracking, and quality inspections throughout every project stage.",
    Icon: ClipboardCheck,
    image: "/src/assets/images/standards/drawing-review.jpg",
    imageAlt: "Project team reviewing construction drawings on site",
    imagePosition: "object-[center_40%]",
  },
  {
    number: "06",
    title: "Safety & Compliance",
    description:
      "Following applicable building regulations, construction standards, and workplace safety practices.",
    Icon: ShieldCheck,
    image: "/src/assets/images/standards/site-safety-ppe.jpg",
    imageAlt: "Site team in hard hats and safety harnesses on a reinforcement deck",
    imagePosition: "object-[center_20%]",
  },
];

interface AboutPageProps {
  onOpenConsultationModal: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onOpenConsultationModal }) => {
  return (
    <div className="pt-24 pb-20 bg-[#0A0B0E]">
      {/* Hero Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16 border-b border-[#1F222B]">
        <div className="max-w-3xl space-y-4">
          <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#E5A910]">
            About Jenish Architect & Construction
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white font-heading tracking-tight [text-wrap:balance]">
            Where High Architectural Ambition Meets Civil Engineering Mastery.
          </h1>
          <p className="text-base sm:text-lg text-[#9CA3AF] leading-relaxed">
            Founded on the principle that the finest buildings emerge when design vision and construction craftsmanship operate in absolute unison.
          </p>
        </div>
      </div>

      {/* Main Narrative Split */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-6 space-y-6 text-sm text-[#9CA3AF] leading-relaxed">
            <h2 className="text-2xl font-bold text-white font-heading">
              A Unified Design-Build Practice
            </h2>
            <p>
              Traditional building procurement is fragmented. An architect envisions a sculptural building, hands the drawings to a commercial contractor, and hopes the nuances survive the value engineering process. All too frequently, structural elegance is lost, schedules blow out, and budgets escalate.
            </p>
            <p>
              At <strong className="text-white">Jenish Architect & Construction</strong>, we restructured the model. Our studio unites registered architects, licensed structural engineers, project managers, and skilled master builders in a single collaborative practice.
            </p>
            <p>
              From the initial contour survey and solar-path analysis to the placement of high-tolerance post-tensioned tendons and hand-finished micro-cement surfaces, one unified team assumes total responsibility for your project.
            </p>

            <div className="pt-2">
              <button
                onClick={onOpenConsultationModal}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-md text-xs font-bold uppercase tracking-wider text-black bg-[#E5A910] hover:bg-[#F59E0B] transition-colors"
              >
                <span>Schedule Discussion with Principals</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative rounded-xl overflow-hidden border border-[#232733] shadow-2xl">
              <img
                src="/src/assets/images/project_villa_horizon_1792390259253.jpg"
                alt="Architectural villa executed by Jenish Architect & Construction"
                className="w-full h-[400px] object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 p-4 rounded-lg bg-black/60 backdrop-blur-md text-xs text-white border border-white/10">
                <span className="text-[#E5A910] font-mono font-semibold">CRAFTSMANSHIP BENCHMARK</span>
                <p className="text-[11px] text-[#9CA3AF] mt-0.5">
                  Fair-faced structural concrete with column-free 6.5m cantilevers.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Core Studio Standards */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-[#1F222B]">
        <div className="max-w-3xl mb-12">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#E5A910] mb-3">
            <span className="w-6 h-[1.5px] bg-[#E5A910]" />
            <span>Practice Benchmarks</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white font-heading tracking-tight">
            Our Quality &amp; Civil Standards
          </h2>
          <p className="mt-3 text-sm text-[#9CA3AF] leading-relaxed">
            Six non-negotiable benchmarks govern every project we take on, from the first material specification to the final safety audit on site.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {CIVIL_STANDARDS.map(({ number, title, description, Icon, image, imageAlt, imagePosition }) => (
            <article
              key={number}
              className="group relative rounded-xl overflow-hidden bg-[#12141C] border border-[#232733] transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#E5A910]/40 hover:shadow-[0_18px_40px_-20px_rgba(0,0,0,0.95)]"
            >
              {/* Thumbnail */}
              <div className="relative aspect-[16/9] overflow-hidden bg-[#0A0B0E]">
                <img
                  src={image}
                  alt={imageAlt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className={`w-full h-full object-cover transition-transform duration-[600ms] ease-out group-hover:scale-[1.06] ${imagePosition || 'object-center'}`}
                />
                {/* Tonal unification + scrim for legibility on any photo */}
                <div className="absolute inset-0 bg-[#0A0B0E]/25" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#12141C] via-[#12141C]/30 to-transparent" />

                {/* Index chip */}
                <span className="absolute top-3 right-3 px-1.5 py-0.5 rounded bg-black/50 backdrop-blur-sm border border-white/10 font-mono text-[10px] font-bold tracking-widest text-[#D1D5DB] transition-colors duration-300 group-hover:text-[#E5A910] group-hover:border-[#E5A910]/40">
                  {number}
                </span>

                {/* Icon tile anchored to the image base */}
                <div className="absolute bottom-3 left-5 w-10 h-10 rounded-lg bg-[#0A0B0E]/85 backdrop-blur-sm border border-[#E5A910]/25 flex items-center justify-center text-[#E5A910] transition-colors duration-300 group-hover:border-[#E5A910]/50">
                  <Icon className="w-[18px] h-[18px]" strokeWidth={1.5} aria-hidden="true" />
                </div>
              </div>

              {/* Content */}
              <div className="px-6 pt-3 pb-6">
                <h3 className="text-base font-bold text-white font-heading tracking-tight">
                  {title}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-[#9CA3AF] leading-relaxed">
                  {description}
                </p>
              </div>

              {/* Hairline accent revealed on hover */}
              <span
                aria-hidden="true"
                className="absolute left-6 right-6 bottom-0 h-[2px] rounded-full bg-gradient-to-r from-[#E5A910] via-[#E5A910]/50 to-transparent scale-x-0 origin-left transition-transform duration-300 ease-out group-hover:scale-x-100"
              />
            </article>
          ))}
        </div>
      </div>

      {/* Illustrative Disclaimer Box */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="p-4 rounded-lg bg-[#141722] border border-[#232733] flex items-start gap-3 text-xs text-[#9CA3AF]">
          <CheckCircle className="w-4 h-4 text-[#E5A910] shrink-0 mt-0.5" />
          <p>
            <strong className="text-white">Editorial Note:</strong> In compliance with our professional code, metrics and milestones labeled as sample placeholders are structured prototypes to illustrate project scope and capabilities. Contact our studio directly for verified corporate credentials and registration certificates.
          </p>
        </div>
      </div>

    </div>
  );
};
