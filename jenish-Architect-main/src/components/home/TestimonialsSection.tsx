import React from 'react';
import { Link } from 'react-router-dom';
import { TESTIMONIALS_DATA } from '../../data/testimonials';
import { Quote, Star, ArrowUpRight } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  return (
    <section className="py-20 bg-[#0D0E13] border-t border-[#1F222B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="space-y-3 max-w-2xl">
            <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#E5A910]">
              Client Voices & Verified Outcomes
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-heading tracking-tight">
              Built on Unyielding Trust & Structural Integrity
            </h2>
            <p className="text-xs sm:text-sm text-[#9CA3AF]">
              What estate owners, commercial developers, and institutional trustees say about collaborating with Jenish Architect & Construction.
            </p>
          </div>

          <Link
            to="/testimonials"
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#E5A910] hover:text-[#F59E0B] transition-colors whitespace-nowrap self-start md:self-end"
          >
            <span>View All Endorsements</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Testimonials 2-Column or 3-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TESTIMONIALS_DATA.slice(0, 3).map((item) => (
            <div
              key={item.id}
              className="p-8 rounded-xl bg-[#12141C] border border-[#232733] hover:border-[#E5A910]/40 transition-colors flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                {/* Top Quote Icon & Stars */}
                <div className="flex items-center justify-between">
                  <Quote className="w-7 h-7 text-[#E5A910] opacity-80" />
                  <div className="flex items-center gap-1 text-[#E5A910]">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                    <span className="text-xs font-mono font-bold text-white ml-1">
                      {item.satisfactionScore.toFixed(1)}
                    </span>
                  </div>
                </div>

                {/* Main Quote */}
                <p className="text-xs sm:text-sm text-[#D1D5DB] leading-relaxed italic">
                  "{item.quote}"
                </p>

                {/* Highlight metric or takeaway */}
                <div className="p-2.5 rounded-lg bg-[#181B26] border border-[#232733] text-[11px] text-[#E5A910]">
                  <span className="font-semibold">Outcome:</span> {item.highlight}
                </div>
              </div>

              {/* Attribution */}
              <div className="pt-4 border-t border-[#1E222D] flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-[#E5A910]/20 border border-[#E5A910]/40 flex items-center justify-center font-bold text-xs text-[#E5A910]">
                    {item.avatarInitials}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white font-heading">
                      {item.clientName}
                    </h4>
                    <p className="text-[10px] text-[#9CA3AF]">
                      {item.designation}
                    </p>
                    <p className="text-[10px] text-[#6B7280]">
                      {item.projectTitle}
                    </p>
                  </div>
                </div>

                {/* Explicit Illustrative Badge for absolute transparency */}
                <span className="text-[9px] uppercase tracking-wider text-[#6B7280] bg-[#181B26] px-1.5 py-0.5 rounded border border-[#232733]">
                  Illustrative Sample
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
