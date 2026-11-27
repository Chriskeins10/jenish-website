import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Ruler, HardHat, Sparkles } from 'lucide-react';

export const PhilosophySection: React.FC = () => {
  return (
    <section className="py-20 bg-[#0D0E13] border-t border-[#1F222B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl space-y-3 mb-16">
          <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#E5A910]">
            The Studio Manifesto
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-heading tracking-tight [text-wrap:balance]">
            Form Without Structural Rigor Is Merely a Sketch. Construction Without Vision Is Merely Mass.
          </h2>
          <p className="text-sm sm:text-base text-[#9CA3AF] leading-relaxed">
            In standard practice, a deep rift exists between the design studio and the active construction site. Architects draw lines that contractors claim cannot be built; contractors compromise spatial subtleties to cut corners. Jenish Architect & Construction was founded to eliminate this divide forever.
          </p>
        </div>

        {/* 3 Pillars of Unified Execution */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="p-8 rounded-xl bg-[#13151D] border border-[#232733] hover:border-[#E5A910]/40 transition-colors duration-300 space-y-4">
            <div className="w-12 h-12 rounded-lg bg-[#E5A910]/10 flex items-center justify-center text-[#E5A910]">
              <Ruler className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white font-heading">
              01. Architectural Intent Integrity
            </h3>
            <p className="text-xs sm:text-sm text-[#9CA3AF] leading-relaxed">
              We never compromise on micro-proportions, daylight angles, or shadow reveals. Because our team engineers and builds what we design, the finished building mirrors the original rendering down to the millimeter.
            </p>
          </div>

          <div className="p-8 rounded-xl bg-[#13151D] border border-[#232733] hover:border-[#E5A910]/40 transition-colors duration-300 space-y-4">
            <div className="w-12 h-12 rounded-lg bg-[#E5A910]/10 flex items-center justify-center text-[#E5A910]">
              <HardHat className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white font-heading">
              02. In-House Civil Execution
            </h3>
            <p className="text-xs sm:text-sm text-[#9CA3AF] leading-relaxed">
              We do not farm out critical structural works to unknown subcontractors. Our certified resident civil engineers supervise foundation pours, curing schedules, waterproofing membranes, and structural rebar binding.
            </p>
          </div>

          <div className="p-8 rounded-xl bg-[#13151D] border border-[#232733] hover:border-[#E5A910]/40 transition-colors duration-300 space-y-4">
            <div className="w-12 h-12 rounded-lg bg-[#E5A910]/10 flex items-center justify-center text-[#E5A910]">
              <Sparkles className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white font-heading">
              03. Transparent Budget Control
            </h3>
            <p className="text-xs sm:text-sm text-[#9CA3AF] leading-relaxed">
              With unified design-build coordination, cost modeling happens during concept development—not after municipal approval. Clients receive an audited Bill of Quantities (BOQ) with locked-in material specifications.
            </p>
          </div>

        </div>

        {/* Adjacency Link to About */}
        <div className="mt-10 flex items-center justify-end">
          <Link
            to="/about"
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#E5A910] hover:text-[#F59E0B] transition-colors group"
          >
            <span>Learn more about our practice & leadership</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

      </div>
    </section>
  );
};
