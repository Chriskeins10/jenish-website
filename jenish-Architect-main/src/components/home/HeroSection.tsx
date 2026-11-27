import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, MessageCircle, ShieldCheck, Compass, CheckCircle } from 'lucide-react';
import { getWhatsAppUrl } from '../../utils/whatsapp';

interface HeroSectionProps {
  onOpenConsultationModal: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenConsultationModal }) => {
  return (
    <section className="relative pt-24 pb-16 lg:pt-32 lg:pb-20 overflow-hidden bg-[#0A0B0F]">
      {/* Subtle ambient architectural grid lines */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Split Hero: Left Column Typography, Right Column Visual Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-stretch">
          
          {/* Left Column (Span 7) */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
            
            {/* Architectural Kicker (Unboxed clean metadata, no pill badge) */}
            <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase text-[#E5A910]">
              <span className="w-6 h-[1.5px] bg-[#E5A910]" />
              <span>Architectural Design & Turnkey Civil Engineering</span>
            </div>

            {/* Display Headline with balanced wrap */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-extrabold text-white tracking-tight leading-[1.08] font-heading [text-wrap:balance]">
              Sculpting Spaces of Enduring Precision and Timeless Form.
            </h1>

            {/* Lead Narrative */}
            <p className="text-base sm:text-lg text-[#9CA3AF] max-w-2xl leading-relaxed font-normal">
              Jenish Architect & Construction bridges visionary spatial design with uncompromising structural execution. We deliver private residential estates, commercial hubs, and civic landmarks from initial master plan to final structural key handover.
            </p>

            {/* Action Zone: Primary Consultation CTA + WhatsApp + Portfolio Link */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                onClick={onOpenConsultationModal}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-black bg-[#E5A910] hover:bg-[#F59E0B] active:bg-[#CA8A04] rounded-md transition-all shadow-lg hover:shadow-[#E5A910]/20 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5A910]"
              >
                <span>Request Consultation</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <a
                href={getWhatsAppUrl("Hello Jenish team, I would like to consult with an architect regarding an upcoming build.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-xs font-semibold text-[#25D366] bg-[#25D366]/10 border border-[#25D366]/25 rounded-md hover:bg-[#25D366]/20 transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Instant WhatsApp Inquiry</span>
              </a>

              <Link
                to="/projects"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#D1D5DB] hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 rounded-md transition-colors whitespace-nowrap"
              >
                <span>Explore Works</span>
              </Link>
            </div>

            {/* Trust highlights rendered as clean unboxed text */}
            <div className="pt-4 flex flex-wrap items-center gap-6 text-xs text-[#9CA3AF] border-t border-white/5">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#E5A910]" />
                <span>Single-Point Design-Build Accountability</span>
              </div>
              <div className="flex items-center gap-2">
                <Compass className="w-4 h-4 text-[#E5A910]" />
                <span>BIM LOD 350 Precision Modeling</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-[#E5A910]" />
                <span>Seismic Zone IV & V Compliance</span>
              </div>
            </div>
          </div>

          {/* Right Column: Hero Visual Container (Span 5) */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            <div className="relative w-full h-[400px] sm:h-[480px] lg:h-full min-h-[420px] rounded-xl overflow-hidden border border-[#232733] shadow-2xl group">
              <img
                src="/src/assets/images/hero_modern_residence_1792390256464.jpg"
                alt="Architectural residence design by Jenish Architect & Construction"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              {/* Cinematic contrast scrim */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />

              {/* Inset architectural specification caption */}
              <div className="absolute bottom-4 left-4 right-4 p-4 rounded-lg bg-black/60 backdrop-blur-md border border-white/10 text-white">
                <div className="flex items-center justify-between text-xs text-[#E5A910] font-mono mb-1">
                  <span>RESIDENTIAL CASE STUDY</span>
                  <span>THE SOLARIUM VILLA</span>
                </div>
                <div className="text-sm font-semibold text-white">
                  Post-Tensioned Concrete & Integrated Water Reflections
                </div>
                <div className="mt-2 flex items-center gap-3 text-[11px] text-[#9CA3AF]">
                  <span>12,200 sq.ft</span>
                  <span aria-hidden="true">·</span>
                  <span>Turnkey Execution</span>
                  <span aria-hidden="true">·</span>
                  <span>Western Ghats</span>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Full-width 4-Column Metric Strip below the hero split (Mandatory per Section 1.C & 2.B) */}
        <div className="mt-14 pt-8 border-t border-[#232733] grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="space-y-1">
            <div className="text-2xl sm:text-3xl font-extrabold text-white font-mono tabular-nums">
              250+ <span className="text-[#E5A910] text-xl font-sans">Projects</span>
            </div>
            <div className="text-xs text-[#9CA3AF]">
              Architectural designs and turnkey structures delivered across Western India.
            </div>
          </div>

          <div className="space-y-1">
            <div className="text-2xl sm:text-3xl font-extrabold text-white font-mono tabular-nums">
              1,000–6,000 <span className="text-[#E5A910] text-xl font-sans">sq.ft</span>
            </div>
            <div className="text-xs text-[#9CA3AF]">
              Typical built-up area range across our residential and commercial commissions.
            </div>
          </div>

          <div className="space-y-1">
            <div className="text-2xl sm:text-3xl font-extrabold text-white font-mono tabular-nums">
              100% <span className="text-[#E5A910] text-xl font-sans">Turnkey</span>
            </div>
            <div className="text-xs text-[#9CA3AF]">
              Integrated architectural concept, municipal sanction, and civil completion.
            </div>
          </div>

          <div className="space-y-1">
            <div className="text-2xl sm:text-3xl font-extrabold text-white font-mono tabular-nums">
              Zero <span className="text-[#E5A910] text-xl font-sans">Compromise</span>
            </div>
            <div className="text-xs text-[#9CA3AF]">
              Rigorous laboratory testing for all rebar, cement, and structural concrete pours.
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
