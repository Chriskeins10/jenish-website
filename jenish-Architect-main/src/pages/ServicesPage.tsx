import React from 'react';
import { SERVICES_DATA } from '../data/services';
import { ArrowUpRight, Check, Compass, Boxes, Layers, Home, Building2, Wrench, Trees, MessageCircle } from 'lucide-react';
import { getServiceWhatsAppUrl } from '../utils/whatsapp';

interface ServicesPageProps {
  onOpenConsultationModal: (serviceTitle?: string) => void;
}

const iconMap: Record<string, React.ReactNode> = {
  Compass: <Compass className="w-6 h-6" />,
  Boxes: <Boxes className="w-6 h-6" />,
  Layers: <Layers className="w-6 h-6" />,
  Home: <Home className="w-6 h-6" />,
  Building2: <Building2 className="w-6 h-6" />,
  Wrench: <Wrench className="w-6 h-6" />,
  Trees: <Trees className="w-6 h-6" />
};

export const ServicesPage: React.FC<ServicesPageProps> = ({ onOpenConsultationModal }) => {
  return (
    <div className="pt-24 pb-20 bg-[#0A0B0E]">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16 border-b border-[#1F222B]">
        <div className="max-w-3xl space-y-4">
          <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#E5A910]">
            Comprehensive Architectural & Civil Capabilities
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white font-heading tracking-tight">
            Integrated Design & Turnkey Construction Services
          </h1>
          <p className="text-base sm:text-lg text-[#9CA3AF] leading-relaxed">
            Seven disciplined practice areas covering the entire life-cycle of bespoke residential estates, commercial headquarters, and civic spaces.
          </p>
        </div>
      </div>

      {/* Services List Detailed Deep-Dive */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
        {SERVICES_DATA.map((service) => (
          <div
            key={service.id}
            id={service.id}
            className="p-8 sm:p-10 rounded-xl bg-[#12141C] border border-[#232733] hover:border-[#E5A910]/40 transition-colors"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Left Column: Number, Title, Overview (Span 7) */}
              <div className="lg:col-span-7 space-y-5">
                <div className="flex items-center gap-4">
                  <span className="text-sm font-mono font-bold tracking-widest text-[#E5A910]">
                    SERVICE {service.number}
                  </span>
                  <div className="w-10 h-10 rounded-lg bg-[#E5A910]/10 flex items-center justify-center text-[#E5A910]">
                    {iconMap[service.iconName] || <Compass className="w-5 h-5" />}
                  </div>
                </div>

                <h2 className="text-2xl sm:text-3xl font-bold text-white font-heading">
                  {service.title}
                </h2>

                <p className="text-sm sm:text-base text-[#9CA3AF] leading-relaxed">
                  {service.fullDesc}
                </p>

                {/* Key Deliverables List */}
                <div className="space-y-3 pt-2">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#D1D5DB]">
                    Key Technical Deliverables:
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {service.deliverables.map((item, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-[#9CA3AF]">
                        <Check className="w-3.5 h-3.5 text-[#E5A910] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: Technologies, Timeline & Consultation CTAs (Span 5) */}
              <div className="lg:col-span-5 bg-[#181B26] p-6 rounded-lg border border-[#232733] space-y-5 flex flex-col justify-between">
                <div className="space-y-4">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#6B7280]">
                      Standard Engagement Timeline
                    </span>
                    <div className="text-sm font-mono font-semibold text-white mt-0.5">
                      {service.typicalTimeline}
                    </div>
                  </div>

                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#6B7280]">
                      Software & Engineering Stack
                    </span>
                    <div className="flex flex-wrap gap-2 mt-1.5">
                      {service.technologies.map((tech, idx) => (
                        <span
                          key={idx}
                          className="text-[11px] font-mono text-[#D1D5DB] bg-[#12141C] border border-[#2B3040] px-2.5 py-1 rounded"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Direct Action Buttons */}
                <div className="pt-4 border-t border-[#232733] flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={() => onOpenConsultationModal(service.title)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-md text-xs font-bold uppercase tracking-wider text-black bg-[#E5A910] hover:bg-[#F59E0B] transition-colors"
                  >
                    <span>Request Proposal</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>

                  <a
                    href={getServiceWhatsAppUrl(service.title)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-md text-xs font-semibold text-[#25D366] bg-[#25D366]/10 border border-[#25D366]/20 hover:bg-[#25D366]/20 transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>

            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
