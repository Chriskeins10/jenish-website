import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Clock, MessageCircle, ArrowUpRight } from 'lucide-react';
import { JenishLogo } from './JenishLogo';
import { COMPANY_CONFIG } from '../../config/company';
import { getWhatsAppUrl } from '../../utils/whatsapp';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#090A0E] border-t border-[#232733] text-[#9CA3AF] text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          
          {/* Column 1: Brand & Manifesto (Span 2) */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5A910] rounded-sm max-h-[40px] object-contain" style={{ maxHeight: '40px' }}>
              <JenishLogo size="md" variant="full" theme="dark" className="max-h-[40px] object-contain" />
            </Link>
            
            <p className="text-[#9CA3AF] text-sm leading-relaxed max-w-sm">
              An architectural design and turnkey construction firm dedicated to spatial discipline, climate-conscious engineering, and monolithic craftsmanship.
            </p>

            <div className="pt-2 flex items-center gap-3">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-[#25D366] bg-[#25D366]/10 border border-[#25D366]/20 rounded-md hover:bg-[#25D366]/20 transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Chat with Project Lead</span>
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-white bg-white/5 border border-white/10 rounded-md hover:bg-white/10 transition-colors"
              >
                <span>Request Quotation</span>
                <ArrowUpRight className="w-3 h-3 text-[#E5A910]" />
              </Link>
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-white">
              Studio & Work
            </h4>
            <ul className="space-y-2 text-xs">
              <li><Link to="/about" className="hover:text-white transition-colors">About the Practice</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors">Architectural Services</Link></li>
              <li><Link to="/projects" className="hover:text-white transition-colors">Completed Portfolio</Link></li>
              <li><Link to="/ongoing" className="hover:text-white transition-colors">Live Construction Tracker</Link></li>
              <li><Link to="/testimonials" className="hover:text-white transition-colors">Client Reviews & Proof</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Consultation Inquiries</Link></li>
            </ul>
          </div>

          {/* Column 3: Core Disciplines */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-white">
              Disciplines
            </h4>
            <ul className="space-y-2 text-xs">
              <li><span className="text-[#D1D5DB]">Architectural Master Planning</span></li>
              <li><span className="text-[#D1D5DB]">Structural & Foundation Civil</span></li>
              <li><span className="text-[#D1D5DB]">Turnkey Luxury Villa Construction</span></li>
              <li><span className="text-[#D1D5DB]">Commercial Campus Development</span></li>
              <li><span className="text-[#D1D5DB]">Interior Architecture & Fit-Out</span></li>
              <li><span className="text-[#D1D5DB]">Structural Retrofit & Audit</span></li>
            </ul>
          </div>

          {/* Column 4: Contact & Studio Info */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-white">
              Contact & Studio
            </h4>
            <div className="space-y-2.5 text-xs">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#E5A910] shrink-0 mt-0.5" />
                <span>
                  {COMPANY_CONFIG.officeAddress.line1}, {COMPANY_CONFIG.officeAddress.line2}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#E5A910] shrink-0" />
                <a href={`tel:${COMPANY_CONFIG.phone}`} className="hover:text-white transition-colors">
                  {COMPANY_CONFIG.phone}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#E5A910] shrink-0" />
                <a href={`mailto:${COMPANY_CONFIG.email}`} className="hover:text-white transition-colors">
                  {COMPANY_CONFIG.email}
                </a>
              </div>
              <div className="flex items-start gap-2">
                <Clock className="w-4 h-4 text-[#E5A910] shrink-0 mt-0.5" />
                <span>Monday – Sunday · Open 24 Hours</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar with Integrity Notice & Copyright */}
        <div className="mt-12 pt-8 border-t border-[#1C202B] flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#6B7280]">
          <div>
            © {new Date().getFullYear()} {COMPANY_CONFIG.legalName}. All rights reserved.
          </div>
          <div className="text-center md:text-right text-[11px] max-w-xl text-[#9CA3AF]/70">
            {COMPANY_CONFIG.dataDisclaimer}
          </div>
        </div>
      </div>
    </footer>
  );
};
