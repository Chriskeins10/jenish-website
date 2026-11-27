import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, MessageCircle, Phone, Mail } from 'lucide-react';
import { COMPANY_CONFIG } from '../../config/company';
import { getWhatsAppUrl } from '../../utils/whatsapp';

interface ContactCtaSectionProps {
  onOpenConsultationModal: () => void;
}

export const ContactCtaSection: React.FC<ContactCtaSectionProps> = ({ onOpenConsultationModal }) => {
  return (
    <section className="py-20 bg-gradient-to-b from-[#0A0B0E] via-[#11131B] to-[#0A0B0E] border-t border-[#1F222B] relative overflow-hidden">
      {/* Decorative architectural grid overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff04_1px,transparent_1px),linear-gradient(to_bottom,#ffffff04_1px,transparent_1px)] bg-[size:3rem_3rem] pointer-events-none" />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
        
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E5A910]/10 border border-[#E5A910]/30 text-xs font-semibold text-[#E5A910]">
          <span>Initiate Your Architectural Journey</span>
        </div>

        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white font-heading tracking-tight [text-wrap:balance]">
          Have an Upcoming Architectural or Construction Project? Let's Build Together.
        </h2>

        <p className="text-sm sm:text-base text-[#9CA3AF] max-w-2xl mx-auto leading-relaxed">
          Whether you hold raw land requiring master zoning, need comprehensive architectural schematics, or require a turnkey civil construction contractor, our senior directors are ready to review your project.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <button
            onClick={onOpenConsultationModal}
            className="inline-flex items-center gap-2 px-7 py-4 text-xs font-bold uppercase tracking-wider text-black bg-[#E5A910] hover:bg-[#F59E0B] active:bg-[#CA8A04] rounded-md transition-all shadow-xl hover:shadow-[#E5A910]/20 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5A910]"
          >
            <span>Book Architectural Consultation</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>

          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-4 text-xs font-semibold text-[#25D366] bg-[#25D366]/10 border border-[#25D366]/25 rounded-md hover:bg-[#25D366]/20 transition-colors whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Chat Directly on WhatsApp</span>
          </a>

          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-6 py-4 text-xs font-semibold uppercase tracking-wider text-[#D1D5DB] hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 rounded-md transition-colors whitespace-nowrap"
          >
            <span>Complete Inquiry Form</span>
          </Link>
        </div>

        {/* Direct Phone & Email Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-wrap items-center justify-center gap-8 text-xs text-[#9CA3AF]">
          <div className="flex items-center gap-2">
            <Phone className="w-4 h-4 text-[#E5A910]" />
            <span>Direct Line: <a href={`tel:${COMPANY_CONFIG.phone}`} className="text-white hover:underline">{COMPANY_CONFIG.phone}</a></span>
          </div>
          <div className="flex items-center gap-2">
            <Mail className="w-4 h-4 text-[#E5A910]" />
            <span>Official Email: <a href={`mailto:${COMPANY_CONFIG.email}`} className="text-white hover:underline">{COMPANY_CONFIG.email}</a></span>
          </div>
        </div>

      </div>
    </section>
  );
};
