import React from 'react';
import { ShieldCheck, CalendarCheck, Scale, Cpu, CheckCircle2 } from 'lucide-react';

export const DifferentiatorsSection: React.FC = () => {
  return (
    <section className="py-20 bg-[#0A0B0E] border-t border-[#1F222B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl space-y-3 mb-16">
          <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#E5A910]">
            The Engineering Advantage
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-heading tracking-tight">
            Why High-Value Clients Entrust Us with Their Capital & Spatial Legacy
          </h2>
          <p className="text-sm text-[#9CA3AF] leading-relaxed">
            Constructing a landmark requires far more than artistic flair. It demands civil engineering precision, uncompromising material testing, and airtight project governance.
          </p>
        </div>

        {/* 4 Differentiator Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          <div className="p-8 rounded-xl bg-[#12141C] border border-[#232733] space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#E5A910]/10 flex items-center justify-center text-[#E5A910]">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-white font-heading">
                Resident Structural Supervision
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-[#9CA3AF] leading-relaxed">
              Every major slab pour, foundation anchor, and waterproofing membrane is personally inspected and certified by our licensed civil engineers on site. We take legal and structural liability for our work.
            </p>
            <div className="pt-2 flex items-center gap-2 text-xs text-[#E5A910]">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>IS 456 & IS 1893 seismic compliance verified on all RCC pours</span>
            </div>
          </div>

          <div className="p-8 rounded-xl bg-[#12141C] border border-[#232733] space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#E5A910]/10 flex items-center justify-center text-[#E5A910]">
                <CalendarCheck className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-white font-heading">
                Contractual Milestone Guarantees
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-[#9CA3AF] leading-relaxed">
              We operate under milestone-linked turnkey contracts. Project schedules are mapped down to 14-day operational sprints, tracked via digital Primavera Gantt charts shared transparently with owners.
            </p>
            <div className="pt-2 flex items-center gap-2 text-xs text-[#E5A910]">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>96.4% on-time milestone completion track record</span>
            </div>
          </div>

          <div className="p-8 rounded-xl bg-[#12141C] border border-[#232733] space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#E5A910]/10 flex items-center justify-center text-[#E5A910]">
                <Scale className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-white font-heading">
                Zero Hidden Contractor Markups
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-[#9CA3AF] leading-relaxed">
              Clients receive an itemized, open-book Bill of Quantities (BOQ). Material specifications (brands of rebar, cement grade, marble origin, glass coefficients) are locked prior to contract execution.
            </p>
            <div className="pt-2 flex items-center gap-2 text-xs text-[#E5A910]">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>Itemized material procurement dossiers with original manufacturer test certificates</span>
            </div>
          </div>

          <div className="p-8 rounded-xl bg-[#12141C] border border-[#232733] space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#E5A910]/10 flex items-center justify-center text-[#E5A910]">
                <Cpu className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-white font-heading">
                Advanced Digital BIM & 3D Scanning
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-[#9CA3AF] leading-relaxed">
              Before a single shovel hits the ground, every structural rebar junction, MEP pipe run, and air duct is clash-detected in 3D BIM (LOD 350), eliminating costly on-site breaking and re-work.
            </p>
            <div className="pt-2 flex items-center gap-2 text-xs text-[#E5A910]">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>3D point-cloud laser scanning verifies as-built tolerance to within 3mm</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
