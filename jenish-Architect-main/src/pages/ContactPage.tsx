import React from 'react';
import { ContactForm } from '../components/contact/ContactForm';
import { OfficeMap } from '../components/contact/OfficeMap';
import { Phone, Mail, Clock, MessageCircle, HelpCircle } from 'lucide-react';
import { COMPANY_CONFIG } from '../config/company';
import { getWhatsAppUrl } from '../utils/whatsapp';

export const ContactPage: React.FC = () => {
  const faqs = [
    {
      q: "What is the typical process for engaging Jenish Architect & Construction?",
      a: "Our engagement begins with a preliminary feasibility meeting to review your plot survey, programmatic goals, and budget. Following this, we draft a schematic architectural proposal and preliminary cost estimate before entering into contract."
    },
    {
      q: "Do you handle municipal authority sanction drawings and building approvals?",
      a: "Yes. Our architectural team prepares all municipal sanction drawings, liaises with local urban planning bodies, and coordinates NOCs for fire safety, environmental clearance, and height sanctions."
    },
    {
      q: "Can we hire you strictly for architectural design or only for turnkey construction?",
      a: "We offer both modular architectural consulting and complete turnkey design-build execution. However, our turnkey model provides the greatest value, as it locks in pricing and guarantees that the architectural intent is constructed without compromises."
    },
    {
      q: "How are construction milestones tracked and billed?",
      a: "Billing is strictly milestone-linked (e.g., foundation completion, plinth casting, floor slab casting, facade glazing, interior fit-out). Owners receive third-party concrete cube test reports and resident engineer inspection logs before each tranche."
    }
  ];

  return (
    <div className="pt-24 pb-20 bg-[#0A0B0E]">
      
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12 border-b border-[#1F222B]">
        <div className="max-w-3xl space-y-4">
          <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#E5A910]">
            Connect With Our Studio
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white font-heading tracking-tight">
            Initiate a Project Consultation
          </h1>
          <p className="text-base text-[#9CA3AF]">
            Discuss your upcoming architectural project, structural engineering requirements, or turnkey construction contract directly with our principals.
          </p>
        </div>

        {/* Quick Contact Bar */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-4 rounded-lg bg-[#141720] border border-[#232733] flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#E5A910]/10 flex items-center justify-center text-[#E5A910] shrink-0">
              <Phone className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[11px] text-[#6B7280] uppercase tracking-wider">Direct Line</div>
              <a href={`tel:${COMPANY_CONFIG.phone}`} className="text-xs font-bold text-white hover:text-[#E5A910] transition-colors">
                {COMPANY_CONFIG.phone}
              </a>
            </div>
          </div>

          <div className="p-4 rounded-lg bg-[#141720] border border-[#232733] flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#E5A910]/10 flex items-center justify-center text-[#E5A910] shrink-0">
              <Mail className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[11px] text-[#6B7280] uppercase tracking-wider">Inquiry Email</div>
              <a href={`mailto:${COMPANY_CONFIG.email}`} className="text-xs font-bold text-white hover:text-[#E5A910] transition-colors">
                {COMPANY_CONFIG.email}
              </a>
            </div>
          </div>

          <div className="p-4 rounded-lg bg-[#141720] border border-[#232733] flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#25D366]/10 flex items-center justify-center text-[#25D366] shrink-0">
              <MessageCircle className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[11px] text-[#6B7280] uppercase tracking-wider">Instant Chat</div>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-bold text-[#25D366] hover:underline"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid: Form on Left, Map & Address on Right */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Contact Form (Span 7) */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>

          {/* Office Map & Details (Span 5) */}
          <div className="lg:col-span-5">
            <OfficeMap />
          </div>

        </div>

        {/* Architectural FAQ Section */}
        <div className="mt-20 pt-16 border-t border-[#1F222B]">
          <div className="max-w-3xl mb-10">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#E5A910] mb-2">
              <HelpCircle className="w-4 h-4 text-[#E5A910]" />
              <span>Frequently Asked Questions</span>
            </div>
            <h2 className="text-2xl font-bold text-white font-heading">
              Key Engagement Inquiries
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {faqs.map((faq, idx) => (
              <div key={idx} className="p-6 rounded-xl bg-[#12141C] border border-[#232733] space-y-2">
                <h3 className="text-sm font-bold text-white font-heading">
                  {faq.q}
                </h3>
                <p className="text-xs text-[#9CA3AF] leading-relaxed">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
};
