import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Compass, Home, Phone, Layers } from 'lucide-react';
import { JenishLogo } from '../components/common/JenishLogo';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="min-h-[80vh] flex items-center justify-center pt-24 pb-16 bg-[#0A0B0E] px-4">
      <div className="max-w-md w-full text-center space-y-6">
        
        <div className="flex justify-center max-h-[40px] object-contain" style={{ maxHeight: '40px' }}>
          <JenishLogo size="md" variant="symbol" theme="dark" className="max-h-[40px] object-contain" />
        </div>

        <div className="space-y-2">
          <div className="text-5xl font-extrabold text-[#E5A910] font-mono tracking-tight">
            404
          </div>
          <h1 className="text-xl font-bold text-white font-heading">
            Architectural Coordinates Not Found
          </h1>
          <p className="text-xs text-[#9CA3AF] leading-relaxed">
            The spatial elevation or page you requested does not exist in our architectural index. It may have been relocated or archived.
          </p>
        </div>

        {/* Quick Links */}
        <div className="p-4 rounded-xl bg-[#12141C] border border-[#232733] space-y-2 text-xs">
          <div className="text-[10px] uppercase font-bold tracking-wider text-[#6B7280] mb-2">
            Suggested Destinations:
          </div>

          <Link
            to="/"
            className="flex items-center gap-2.5 p-2 rounded text-[#D1D5DB] hover:text-white hover:bg-white/5 transition-colors"
          >
            <Home className="w-4 h-4 text-[#E5A910]" />
            <span>Studio Homepage & Overview</span>
          </Link>

          <Link
            to="/projects"
            className="flex items-center gap-2.5 p-2 rounded text-[#D1D5DB] hover:text-white hover:bg-white/5 transition-colors"
          >
            <Compass className="w-4 h-4 text-[#E5A910]" />
            <span>Completed Works & Portfolio</span>
          </Link>

          <Link
            to="/services"
            className="flex items-center gap-2.5 p-2 rounded text-[#D1D5DB] hover:text-white hover:bg-white/5 transition-colors"
          >
            <Layers className="w-4 h-4 text-[#E5A910]" />
            <span>Architectural & Civil Services</span>
          </Link>

          <Link
            to="/contact"
            className="flex items-center gap-2.5 p-2 rounded text-[#D1D5DB] hover:text-white hover:bg-white/5 transition-colors"
          >
            <Phone className="w-4 h-4 text-[#E5A910]" />
            <span>Consultation & Inquiries</span>
          </Link>
        </div>

        <div>
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md text-xs font-semibold text-black bg-[#E5A910] hover:bg-[#F59E0B] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Studio Home</span>
          </Link>
        </div>

      </div>
    </div>
  );
};
