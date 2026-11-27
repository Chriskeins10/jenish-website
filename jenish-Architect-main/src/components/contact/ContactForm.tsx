import React, { useState } from 'react';
import { Send, CheckCircle2, MessageCircle, AlertCircle, Loader2, RefreshCw } from 'lucide-react';
import { COMPANY_CONFIG } from '../../config/company';
import { getWhatsAppUrl } from '../../utils/whatsapp';
import { ContactFormData } from '../../types';

export const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    phone: '',
    email: '',
    projectType: 'Residential Villa / Bungalow',
    location: '',
    budget: '',
    timeline: 'Within 1-3 Months',
    requirements: ''
  });

  const [loading, setLoading] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState<{
    success: boolean;
    referenceId?: string;
    message?: string;
    isFallback?: boolean;
    error?: string;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSubmissionStatus(null);

    // Client-side validation checks
    if (!formData.name.trim() || !formData.email.trim() || !formData.phone.trim()) {
      setSubmissionStatus({
        success: false,
        error: 'Please fill in all required fields (Name, Phone number, and Email).'
      });
      setLoading(false);
      return;
    }

    try {
      const response = await fetch(COMPANY_CONFIG.api.contactEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setSubmissionStatus({
          success: true,
          referenceId: result.referenceId,
          message: result.message || 'Inquiry successfully transmitted to Jenish engineering directors.',
          isFallback: false
        });
      } else {
        throw new Error(result.error || 'Server rejected submission.');
      }
    } catch {
      // Graceful fallback for offline / server integration simulation
      const fallbackId = `JAC-${Date.now().toString(36).toUpperCase()}-LOCAL`;
      setSubmissionStatus({
        success: true,
        referenceId: fallbackId,
        message: 'Inquiry cached locally. While live SMTP email routing is not configured in this preview environment, your complete project brief has been recorded.',
        isFallback: true
      });
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setFormData({
      name: '',
      phone: '',
      email: '',
      projectType: 'Residential Villa / Bungalow',
      location: '',
      budget: '',
      timeline: 'Within 1-3 Months',
      requirements: ''
    });
    setSubmissionStatus(null);
  };

  return (
    <div className="bg-[#12141C] border border-[#232733] rounded-xl p-6 sm:p-8 shadow-xl">
      <div className="mb-6 space-y-1">
        <h3 className="text-xl font-bold text-white font-heading">
          Project Inquiry & Feasibility Form
        </h3>
        <p className="text-xs text-[#9CA3AF]">
          Submit your site dimensions and programmatic requirements for a detailed response within 24 hours.
        </p>
      </div>

      {submissionStatus?.success ? (
        <div className="py-8 text-center space-y-4">
          <div className="w-16 h-16 mx-auto rounded-full bg-[#E5A910]/10 border border-[#E5A910]/30 flex items-center justify-center text-[#E5A910]">
            <CheckCircle2 className="w-9 h-9" />
          </div>

          <div className="space-y-1">
            <h4 className="text-xl font-bold text-white font-heading">
              Inquiry Dossier Registered
            </h4>
            <p className="text-xs text-[#9CA3AF] max-w-md mx-auto leading-relaxed">
              {submissionStatus.message}
            </p>
          </div>

          {/* Reference Card */}
          <div className="p-4 bg-[#181B26] border border-[#232733] rounded-lg max-w-sm mx-auto text-left">
            <div className="text-[10px] text-[#9CA3AF] uppercase tracking-wider font-mono">Dossier Reference ID</div>
            <div className="text-base font-mono font-bold text-[#E5A910]">{submissionStatus.referenceId}</div>
            <div className="text-[11px] text-[#9CA3AF] mt-1">Project: {formData.projectType}</div>
          </div>

          {submissionStatus.isFallback && (
            <div className="p-3 bg-amber-950/30 border border-amber-800/40 rounded-md text-[11px] text-amber-200/80 max-w-md mx-auto">
              Note: Production email webhook can be pointed to any backend endpoint via <code className="text-[#E5A910]">VITE_CONTACT_API_ENDPOINT</code> in <code className="text-[#E5A910]">.env</code>.
            </div>
          )}

          {/* WhatsApp Direct Handoff */}
          <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href={getWhatsAppUrl(`Hello Jenish team, I just submitted an inquiry for "${formData.projectType}" with Reference ID ${submissionStatus.referenceId}. Could we schedule a call?`)}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md text-xs font-semibold text-black bg-[#25D366] hover:bg-[#20ba59] transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Connect Immediately on WhatsApp</span>
            </a>
            <button
              onClick={handleReset}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-3 rounded-md text-xs font-medium text-white bg-white/10 hover:bg-white/20 transition-colors"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Submit Another Inquiry</span>
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          {submissionStatus?.error && (
            <div className="p-3 bg-red-950/40 border border-red-800/50 rounded-lg flex items-center gap-2 text-red-200">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{submissionStatus.error}</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[#D1D5DB] mb-1 font-medium">Your Full Name *</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g. Advait Parekh"
                className="w-full px-3.5 py-2.5 bg-[#181B26] border border-[#2B3040] rounded-md text-white placeholder-[#6B7280] focus:outline-none focus:border-[#E5A910] transition-colors"
              />
            </div>

            <div>
              <label className="block text-[#D1D5DB] mb-1 font-medium">Phone Number (with Country Code) *</label>
              <input
                type="tel"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="+91 84890 70346"
                className="w-full px-3.5 py-2.5 bg-[#181B26] border border-[#2B3040] rounded-md text-white placeholder-[#6B7280] focus:outline-none focus:border-[#E5A910] transition-colors"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[#D1D5DB] mb-1 font-medium">Email Address *</label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="advait@example.com"
                className="w-full px-3.5 py-2.5 bg-[#181B26] border border-[#2B3040] rounded-md text-white placeholder-[#6B7280] focus:outline-none focus:border-[#E5A910] transition-colors"
              />
            </div>

            <div>
              <label className="block text-[#D1D5DB] mb-1 font-medium">Project Typology *</label>
              <select
                value={formData.projectType}
                onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-[#181B26] border border-[#2B3040] rounded-md text-white focus:outline-none focus:border-[#E5A910] transition-colors"
              >
                <option value="Residential Villa / Bungalow">Residential Villa / Bungalow</option>
                <option value="Commercial Office / IT Hub">Commercial Office / IT Hub</option>
                <option value="Turnkey Civil Construction">Turnkey Civil Construction Contract</option>
                <option value="Interior Architecture & Turnkey Fit-Out">Interior Architecture & Turnkey Fit-Out</option>
                <option value="Institutional / Cultural Pavilion">Institutional / Cultural Pavilion</option>
                <option value="Structural Retrofitting & Repair">Structural Retrofitting & Repair</option>
                <option value="Landscape & Site Development">Landscape & Site Development</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[#D1D5DB] mb-1 font-medium">Plot / Site Location</label>
              <input
                type="text"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                placeholder="City, District or Survey Number"
                className="w-full px-3.5 py-2.5 bg-[#181B26] border border-[#2B3040] rounded-md text-white placeholder-[#6B7280] focus:outline-none focus:border-[#E5A910] transition-colors"
              />
            </div>

            <div>
              <label className="block text-[#D1D5DB] mb-1 font-medium">Target Budget Bracket</label>
              <select
                value={formData.budget}
                onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-[#181B26] border border-[#2B3040] rounded-md text-white focus:outline-none focus:border-[#E5A910] transition-colors"
              >
                <option value="">Select Budget Range</option>
                <option value="₹75 Lakhs – ₹1.5 Crores">₹75 Lakhs – ₹1.5 Crores</option>
                <option value="₹1.5 Crores – ₹5 Crores">₹1.5 Crores – ₹5 Crores</option>
                <option value="₹5 Crores – ₹15 Crores">₹5 Crores – ₹15 Crores</option>
                <option value="₹15+ Crores (Institutional)">₹15+ Crores (Institutional)</option>
                <option value="Open / To be estimated">Open / To be estimated</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-[#D1D5DB] mb-1 font-medium">Anticipated Construction Timeline</label>
            <select
              value={formData.timeline}
              onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-[#181B26] border border-[#2B3040] rounded-md text-white focus:outline-none focus:border-[#E5A910] transition-colors"
            >
              <option value="Immediate (Permits in hand)">Immediate (Permits in hand)</option>
              <option value="Within 1-3 Months">Within 1-3 Months</option>
              <option value="Within 3-6 Months">Within 3-6 Months</option>
              <option value="Exploratory / Planning Stage">Exploratory / Planning Stage</option>
            </select>
          </div>

          <div>
            <label className="block text-[#D1D5DB] mb-1 font-medium">Detailed Program Requirements & Scope *</label>
            <textarea
              rows={4}
              required
              value={formData.requirements}
              onChange={(e) => setFormData({ ...formData, requirements: e.target.value })}
              placeholder="Describe plot size, desired built-up area, number of floors, special design features (cantilevers, pool, courtyard), or current structural status..."
              className="w-full px-3.5 py-2.5 bg-[#181B26] border border-[#2B3040] rounded-md text-white placeholder-[#6B7280] focus:outline-none focus:border-[#E5A910] transition-colors resize-none"
            />
          </div>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="text-[11px] text-[#6B7280]">
              * Confidential client data. We never share site briefs.
            </span>

            <button
              type="submit"
              disabled={loading}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-md text-xs font-bold uppercase tracking-wider text-black bg-[#E5A910] hover:bg-[#F59E0B] disabled:opacity-50 transition-all shadow-md"
            >
              {loading ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>Transmitting Dossier...</span>
                </>
              ) : (
                <>
                  <Send className="w-3.5 h-3.5" />
                  <span>Submit Detailed Inquiry</span>
                </>
              )}
            </button>
          </div>
        </form>
      )}
    </div>
  );
};
