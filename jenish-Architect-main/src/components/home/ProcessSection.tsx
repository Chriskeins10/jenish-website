import React from 'react';
import { Search, PenTool, FileCheck, KeyRound } from 'lucide-react';

export const ProcessSection: React.FC = () => {
  const steps = [
    {
      number: "01",
      title: "Consultation & Feasibility",
      icon: <Search className="w-5 h-5 text-[#E5A910]" />,
      desc: "Topographical survey, zoning regulatory bylaws review, client vision briefing, and initial budgetary feasibility matrix.",
      deliverable: "Feasibility Brief & Plot Zoning Matrix"
    },
    {
      number: "02",
      title: "Schematic & Spatial Design",
      icon: <PenTool className="w-5 h-5 text-[#E5A910]" />,
      desc: "Volumetric massing studies, functional floor layouts, 3D photorealistic renderings, and natural daylight orientation analysis.",
      deliverable: "3D Visualizations & Architectural Plans"
    },
    {
      number: "03",
      title: "Engineering & Sanctions",
      icon: <FileCheck className="w-5 h-5 text-[#E5A910]" />,
      desc: "Municipal authority sanction approvals, ETABS seismic structural design, MEP coordination, and itemized Bill of Quantities (BOQ).",
      deliverable: "Sanction Set, BIM LOD 350 & BOQ"
    },
    {
      number: "04",
      title: "Civil Execution & Handover",
      icon: <KeyRound className="w-5 h-5 text-[#E5A910]" />,
      desc: "Resident engineer supervision, concrete strength cube tests, waterproofing hydrostatic trials, interior fit-out, and snag-free key handover.",
      deliverable: "Occupancy Dossier & Built-to-Drawings Asset"
    }
  ];

  return (
    <section className="py-20 bg-[#0A0B0E] border-t border-[#1F222B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-3xl space-y-3 mb-16 text-center mx-auto">
          <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#E5A910]">
            The 4-Step Methodology
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-heading tracking-tight">
            From Spatial Vision to Monolithic Reality
          </h2>
          <p className="text-xs sm:text-sm text-[#9CA3AF]">
            A disciplined, stage-gated delivery framework that eliminates project ambiguity and ensures cost certainty.
          </p>
        </div>

        {/* 4 Steps Horizontal Sequence */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {steps.map((step, idx) => (
            <div
              key={step.number}
              className="p-6 rounded-xl bg-[#12141C] border border-[#232733] hover:border-[#E5A910]/40 transition-colors flex flex-col justify-between space-y-6 relative"
            >
              <div className="space-y-4">
                {/* Step Index & Icon */}
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-mono font-bold text-[#E5A910] opacity-80">
                    {step.number}
                  </span>
                  <div className="w-10 h-10 rounded-lg bg-[#E5A910]/10 flex items-center justify-center">
                    {step.icon}
                  </div>
                </div>

                <h3 className="text-base font-bold text-white font-heading">
                  {step.title}
                </h3>

                <p className="text-xs text-[#9CA3AF] leading-relaxed">
                  {step.desc}
                </p>
              </div>

              {/* Step Output */}
              <div className="pt-4 border-t border-[#1E222D]">
                <div className="text-[10px] uppercase font-bold tracking-wider text-[#6B7280]">
                  Key Output:
                </div>
                <div className="text-xs font-medium text-[#D1D5DB] mt-0.5">
                  {step.deliverable}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
