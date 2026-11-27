import React, { useState } from 'react';
import { TESTIMONIALS_DATA } from '../data/testimonials';
import { Quote, Star, ArrowUpRight, MessageCircle, CheckCircle, ShieldCheck } from 'lucide-react';
import { getWhatsAppUrl } from '../utils/whatsapp';

interface TestimonialsPageProps {
  onOpenConsultationModal: () => void;
}

export const TestimonialsPage: React.FC<TestimonialsPageProps> = ({ onOpenConsultationModal }) => {
  const [filterType, setFilterType] = useState<string>('All');

  const filtered = filterType === 'All'
    ? TESTIMONIALS_DATA
    : TESTIMONIALS_DATA.filter((t) => t.projectType.toLowerCase().includes(filterType.toLowerCase()));

  return (
    <div className="pt-24 pb-20 bg-[#0A0B0E]">
      
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12 border-b border-[#1F222B]">
        <div className="max-w-3xl space-y-4">
          <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#E5A910]">
            Client Trust & Experience
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white font-heading tracking-tight">
            Client Endorsements & Architectural Testimonials
          </h1>
          <p className="text-base text-[#9CA3AF]">
            Read first-hand accounts of how we navigate complex topographical hurdles, municipal permits, and structural engineering execution for private estate owners and commercial leaders.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="mt-8 flex flex-wrap gap-2">
          {['All', 'Residential', 'Commercial', 'Institutional'].map((tab) => (
            <button
              key={tab}
              onClick={() => setFilterType(tab)}
              className={`px-3.5 py-1.5 rounded-md text-xs font-medium transition-colors ${
                filterType === tab
                  ? 'bg-[#E5A910] text-black font-semibold'
                  : 'bg-[#141720] border border-[#232733] text-[#9CA3AF] hover:text-white'
              }`}
            >
              {tab} Projects
            </button>
          ))}
        </div>
      </div>

      {/* Testimonials Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="p-8 rounded-xl bg-[#12141C] border border-[#232733] hover:border-[#E5A910]/40 transition-colors flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Quote className="w-8 h-8 text-[#E5A910] opacity-80" />
                  <div className="flex items-center gap-1 text-[#E5A910]">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                    <span className="text-xs font-mono font-bold text-white ml-1">
                      {item.satisfactionScore.toFixed(1)} / 5.0
                    </span>
                  </div>
                </div>

                <p className="text-sm text-[#D1D5DB] leading-relaxed italic">
                  "{item.quote}"
                </p>

                <div className="p-3 rounded-lg bg-[#181B26] border border-[#232733] text-xs text-[#E5A910]">
                  <span className="font-semibold">Quantified Deliverable:</span> {item.highlight}
                </div>
              </div>

              <div className="pt-4 border-t border-[#1E222D] flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#E5A910]/20 border border-[#E5A910]/40 flex items-center justify-center font-bold text-sm text-[#E5A910]">
                    {item.avatarInitials}
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white font-heading">
                      {item.clientName}
                    </h3>
                    <p className="text-xs text-[#9CA3AF]">{item.designation}</p>
                    <p className="text-xs text-[#6B7280]">{item.projectTitle} · {item.location}</p>
                  </div>
                </div>

                <span className="text-[10px] uppercase tracking-wider text-[#6B7280] bg-[#181B26] px-2 py-1 rounded border border-[#232733]">
                  Sample Case
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Data Integrity Notice */}
        <div className="mt-12 p-4 rounded-lg bg-[#141722] border border-[#232733] flex items-start gap-3 text-xs text-[#9CA3AF]">
          <ShieldCheck className="w-4 h-4 text-[#E5A910] shrink-0 mt-0.5" />
          <p>
            <strong className="text-white">Professional Integrity Policy:</strong> Reviews displayed on this preview site represent illustrative case archetypes formatted according to typical client feedback metrics. For signed client references and NDA-cleared letters of satisfaction, please request our certified corporate credentials.
          </p>
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center space-y-4">
          <h2 className="text-2xl font-bold text-white font-heading">
            Ready to Begin Your Architectural Project?
          </h2>
          <div className="flex justify-center gap-4">
            <button
              onClick={onOpenConsultationModal}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md text-xs font-bold uppercase tracking-wider text-black bg-[#E5A910] hover:bg-[#F59E0B] transition-colors"
            >
              <span>Schedule Initial Project Review</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-md text-xs font-semibold text-[#25D366] bg-[#25D366]/10 border border-[#25D366]/20 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp Inquiry</span>
            </a>
          </div>
        </div>

      </div>

    </div>
  );
};
