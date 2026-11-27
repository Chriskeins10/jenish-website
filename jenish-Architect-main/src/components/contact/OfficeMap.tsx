import React from 'react';
import { MapPin, Phone, Mail, Clock, MessageCircle, Navigation } from 'lucide-react';
import { COMPANY_CONFIG } from '../../config/company';
import { getWhatsAppUrl } from '../../utils/whatsapp';

export const OfficeMap: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Studio Contact Card */}
      <div className="bg-[#12141C] border border-[#232733] rounded-xl p-6 sm:p-8 space-y-6 shadow-xl">
        <h3 className="text-xl font-bold text-white font-heading">
          Studio Headquarters & Site Office
        </h3>

        <div className="space-y-4 text-xs text-[#9CA3AF]">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#E5A910]/10 flex items-center justify-center text-[#E5A910] shrink-0">
              <MapPin className="w-4 h-4" />
            </div>
            <div>
              <div className="text-white font-semibold text-sm">Principal Design Studio</div>
              <p className="mt-0.5 leading-relaxed">
                {COMPANY_CONFIG.officeAddress.line1}, {COMPANY_CONFIG.officeAddress.line2}
              </p>
              <p className="text-[#6B7280]">
                {COMPANY_CONFIG.officeAddress.state}
                {COMPANY_CONFIG.officeAddress.postalCode
                  ? ` - ${COMPANY_CONFIG.officeAddress.postalCode}`
                  : ''}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#E5A910]/10 flex items-center justify-center text-[#E5A910] shrink-0">
              <Phone className="w-4 h-4" />
            </div>
            <div>
              <div className="text-white font-semibold text-sm">Inquiry Telephone</div>
              <p className="mt-0.5">
                <a href={`tel:${COMPANY_CONFIG.phone}`} className="hover:text-white transition-colors">
                  {COMPANY_CONFIG.phone}
                </a>
              </p>
              <p className="text-[11px] text-[#6B7280]">
                Direct line to architectural principal and senior civil engineer.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#E5A910]/10 flex items-center justify-center text-[#E5A910] shrink-0">
              <Mail className="w-4 h-4" />
            </div>
            <div>
              <div className="text-white font-semibold text-sm">Official Correspondence</div>
              <p className="mt-0.5">
                <a href={`mailto:${COMPANY_CONFIG.email}`} className="hover:text-white transition-colors">
                  {COMPANY_CONFIG.email}
                </a>
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#E5A910]/10 flex items-center justify-center text-[#E5A910] shrink-0">
              <Clock className="w-4 h-4" />
            </div>
            <div>
              <div className="text-white font-semibold text-sm">Studio Consultation Hours</div>
              <div className="space-y-1 mt-1 text-[11px]">
                {COMPANY_CONFIG.businessHours.map((bh, idx) => (
                  <div key={idx} className="flex justify-between gap-4">
                    <span>{bh.days}</span>
                    <span className="text-white">{bh.hours}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="pt-2 flex flex-col sm:flex-row gap-3">
          <a
            href={getWhatsAppUrl("Hello Jenish team, I would like to book a studio appointment at your office.")}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md text-xs font-semibold text-black bg-[#25D366] hover:bg-[#20ba59] transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Studio Appointment (WhatsApp)</span>
          </a>

          <a
            href={`https://maps.google.com/?q=${encodeURIComponent(
              `${COMPANY_CONFIG.name} ${COMPANY_CONFIG.officeAddress.city}`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md text-xs font-medium text-white bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
          >
            <Navigation className="w-4 h-4 text-[#E5A910]" />
            <span>Open Directions</span>
          </a>
        </div>
      </div>

      {/* Embedded Map Representation */}
      <div className="relative h-64 rounded-xl overflow-hidden border border-[#232733] bg-[#0E1017]">
        <iframe
          title="Jenish Architect & Construction Studio Location"
          src={COMPANY_CONFIG.officeAddress.googleMapsEmbedUrl}
          width="100%"
          height="100%"
          style={{ border: 0, filter: 'grayscale(1) invert(0.9) contrast(1.2)' }}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
        <div className="absolute bottom-3 left-3 bg-[#0D0E13]/90 border border-[#232733] px-3 py-1.5 rounded text-[11px] text-[#9CA3AF] backdrop-blur-sm pointer-events-none">
          <span className="text-[#E5A910] font-semibold">Studio:</span> {COMPANY_CONFIG.officeAddress.city}
        </div>
      </div>
    </div>
  );
};
