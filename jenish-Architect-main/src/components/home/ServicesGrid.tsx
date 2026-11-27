import React from 'react';
import { Link } from 'react-router-dom';
import { SERVICES_DATA } from '../../data/services';
import { ArrowUpRight, Check, Compass, Boxes, Layers, Home, Building2, Wrench, Trees } from 'lucide-react';

interface ServicesGridProps {
  onSelectServiceForConsultation: (serviceTitle: string) => void;
}

const iconMap: Record<string, React.ReactNode> = {
  Compass: <Compass className="w-5 h-5" />,
  Boxes: <Boxes className="w-5 h-5" />,
  Layers: <Layers className="w-5 h-5" />,
  Home: <Home className="w-5 h-5" />,
  Building2: <Building2 className="w-5 h-5" />,
  Wrench: <Wrench className="w-5 h-5" />,
  Trees: <Trees className="w-5 h-5" />
};

export const ServicesGrid: React.FC<ServicesGridProps> = ({ onSelectServiceForConsultation }) => {
  return (
    <section className="py-20 bg-[#0A0B0E] border-t border-[#1F222B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="space-y-3 max-w-2xl">
            <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#E5A910]">
              Complete Design & Construction Disciplines
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-heading tracking-tight">
              Integrated Capabilities for Every Phase of the Built Environment
            </h2>
            <p className="text-xs sm:text-sm text-[#9CA3AF]">
              From raw topography assessment to architectural sanction, structural engineering, and turnkey civil delivery.
            </p>
          </div>

          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#E5A910] hover:text-[#F59E0B] transition-colors whitespace-nowrap self-start md:self-end"
          >
            <span>View All Detailed Scopes</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Services Grid (3 columns; a lone final card is centred on desktop) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES_DATA.map((service, index) => (
            <div
              key={service.id}
              className={`group p-8 rounded-xl bg-[#12141C] border border-[#232733] hover:border-[#E5A910]/50 transition-all duration-300 flex flex-col justify-between ${
                index === SERVICES_DATA.length - 1 && SERVICES_DATA.length % 3 === 1 ? 'lg:col-start-2' : ''
              }`}
            >
              <div className="space-y-4">
                {/* Top Number + Icon */}
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold tracking-widest text-[#E5A910]">
                    {service.number}
                  </span>
                  <div className="w-10 h-10 rounded-lg bg-[#E5A910]/10 flex items-center justify-center text-[#E5A910] group-hover:bg-[#E5A910] group-hover:text-black transition-colors">
                    {iconMap[service.iconName] || <Compass className="w-5 h-5" />}
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-lg font-bold text-white font-heading group-hover:text-[#E5A910] transition-colors">
                  {service.title}
                </h3>

                {/* Short description */}
                <p className="text-xs sm:text-sm text-[#9CA3AF] leading-relaxed">
                  {service.shortDesc}
                </p>

                {/* Key Deliverables */}
                <div className="pt-2 border-t border-[#1E222D] space-y-2">
                  <span className="text-[11px] font-semibold tracking-wider uppercase text-[#D1D5DB]">
                    Key Deliverables:
                  </span>
                  <ul className="space-y-1.5">
                    {service.deliverables.slice(0, 3).map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-[#9CA3AF]">
                        <Check className="w-3.5 h-3.5 text-[#E5A910] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Bottom Action */}
              <div className="mt-6 pt-4 border-t border-[#1E222D] flex items-center justify-between">
                <span className="text-[11px] text-[#6B7280] font-mono">
                  {service.typicalTimeline}
                </span>

                <button
                  onClick={() => onSelectServiceForConsultation(service.title)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#E5A910] hover:text-white transition-colors"
                >
                  <span>Inquire</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
