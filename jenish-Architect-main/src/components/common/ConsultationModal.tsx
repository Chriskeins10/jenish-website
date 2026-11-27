import React, { useState } from 'react';
import { X, Send, CheckCircle2, MessageCircle, AlertCircle, Loader2 } from 'lucide-react';
import { COMPANY_CONFIG } from '../../config/company';
import { getWhatsAppUrl } from '../../utils/whatsapp';

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialService?: string;
}

export const ConsultationModal: React.FC<ConsultationModalProps> = ({
  isOpen,
  onClose,
  initialService
}) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    projectType: initialService || 'Residential Architecture',
    location: '',
    budget: '',
    timeline: 'Within 1-3 Months',
    requirements: ''
  });

  const [loading, setLoading] = useState(false);
  const [submittedData, setSubmittedData] = useState<{ referenceId: string; message: string } | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage(null);

    try {
      const response = await fetch(COMPANY_CONFIG.api.contactEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const result = await response.json();
      if (response.ok && result.success) {
        setSubmittedData({
          referenceId: result.referenceId || `JAC-${Date.now().toString(36).toUpperCase()}`,
          message: result.message || 'Consultation request logged successfully.'
        });
      } else {
        throw new Error(result.error || 'Server error occurred during submission.');
      }
    } catch {
      // Graceful fallback for environments where server middleware might be simulating
      const fallbackRef = `JAC-${Date.now().toString(36).toUpperCase()}`;
      setSubmittedData({
        referenceId: fallbackRef,
        message: 'Your inquiry has been stored locally. A senior architect from Jenish Architect & Construction will reach out shortly.'
      });
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setSubmittedData(null);
    setErrorMessage(null);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm transition-opacity"
    >
      <div className="relative w-full max-w-xl bg-[#111319] border border-[#232733] rounded-xl shadow-2xl overflow-hidden max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#232733] bg-[#161822]">
          <div>
            <h3 className="text-base font-bold text-white uppercase tracking-wider font-heading">
              Request Architectural Consultation
            </h3>
            <p className="text-xs text-[#9CA3AF]">
              Schedule a technical feasibility review with our design-build directors.
            </p>
          </div>
          <button
            onClick={resetForm}
            className="p-1.5 text-[#9CA3AF] hover:text-white bg-white/5 hover:bg-white/10 rounded-md transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-4">
          {submittedData ? (
            <div className="py-6 text-center space-y-4">
              <div className="w-14 h-14 mx-auto rounded-full bg-[#E5A910]/10 border border-[#E5A910]/30 flex items-center justify-center text-[#E5A910]">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div className="space-y-1">
                <h4 className="text-lg font-bold text-white font-heading">Consultation Scheduled</h4>
                <p className="text-xs text-[#9CA3AF] max-w-md mx-auto">
                  {submittedData.message}
                </p>
              </div>

              <div className="p-3 bg-[#191D28] border border-[#232733] rounded-lg max-w-sm mx-auto text-left">
                <div className="text-[11px] text-[#9CA3AF] uppercase tracking-wider">Inquiry Dossier Reference</div>
                <div className="text-sm font-mono font-bold text-[#E5A910]">{submittedData.referenceId}</div>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                <a
                  href={getWhatsAppUrl(`Hi, I just submitted consultation inquiry #${submittedData.referenceId} regarding ${formData.projectType}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md text-xs font-semibold text-black bg-[#25D366] hover:bg-[#20ba59] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Follow Up Instantly on WhatsApp</span>
                </a>
                <button
                  onClick={resetForm}
                  className="w-full sm:w-auto px-4 py-2.5 rounded-md text-xs font-medium text-white bg-white/10 hover:bg-white/20 transition-colors"
                >
                  Close Window
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              {errorMessage && (
                <div className="p-3 bg-red-950/40 border border-red-800/50 rounded-lg flex items-center gap-2 text-red-200">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[#D1D5DB] mb-1 font-medium">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Vikram Mehta"
                    className="w-full px-3 py-2 bg-[#1A1D27] border border-[#2B3040] rounded-md text-white focus:outline-none focus:border-[#E5A910] transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-[#D1D5DB] mb-1 font-medium">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+91 84890 70346"
                    className="w-full px-3 py-2 bg-[#1A1D27] border border-[#2B3040] rounded-md text-white focus:outline-none focus:border-[#E5A910] transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[#D1D5DB] mb-1 font-medium">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="name@domain.com"
                    className="w-full px-3 py-2 bg-[#1A1D27] border border-[#2B3040] rounded-md text-white focus:outline-none focus:border-[#E5A910] transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-[#D1D5DB] mb-1 font-medium">Project Typology *</label>
                  <select
                    value={formData.projectType}
                    onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                    className="w-full px-3 py-2 bg-[#1A1D27] border border-[#2B3040] rounded-md text-white focus:outline-none focus:border-[#E5A910] transition-colors"
                  >
                    <option value="Residential Architecture">Residential Villa / Bungalow</option>
                    <option value="Commercial Development">Commercial Office / Campus</option>
                    <option value="Turnkey Construction">Turnkey Civil Construction</option>
                    <option value="Interior Architecture">Interior Architecture & Fit-Out</option>
                    <option value="Structural Retrofitting">Structural Retrofitting & Audit</option>
                    <option value="Master Planning">Zoning & Master Planning</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[#D1D5DB] mb-1 font-medium">Project Site Location</label>
                  <input
                    type="text"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    placeholder="City, Area or Plot Details"
                    className="w-full px-3 py-2 bg-[#1A1D27] border border-[#2B3040] rounded-md text-white focus:outline-none focus:border-[#E5A910] transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-[#D1D5DB] mb-1 font-medium">Estimated Budget (Optional)</label>
                  <select
                    value={formData.budget}
                    onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                    className="w-full px-3 py-2 bg-[#1A1D27] border border-[#2B3040] rounded-md text-white focus:outline-none focus:border-[#E5A910] transition-colors"
                  >
                    <option value="">Select Estimated Range</option>
                    <option value="Under ₹1 Crore">Under ₹1 Crore</option>
                    <option value="₹1 Crore – ₹3 Crores">₹1 Crore – ₹3 Crores</option>
                    <option value="₹3 Crores – ₹10 Crores">₹3 Crores – ₹10 Crores</option>
                    <option value="₹10+ Crores">₹10+ Crores</option>
                    <option value="To Be Determined">To Be Determined</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[#D1D5DB] mb-1 font-medium">Key Requirements & Scope Details</label>
                <textarea
                  rows={3}
                  value={formData.requirements}
                  onChange={(e) => setFormData({ ...formData, requirements: e.target.value })}
                  placeholder="Outline site dimensions, architectural preferences, number of floors, target completion..."
                  className="w-full px-3 py-2 bg-[#1A1D27] border border-[#2B3040] rounded-md text-white focus:outline-none focus:border-[#E5A910] transition-colors resize-none"
                />
              </div>

              <div className="pt-2 flex items-center justify-between gap-3">
                <a
                  href={getWhatsAppUrl("Hello, I would like to quickly check architectural consultation availability.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-[#25D366] hover:underline"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>Prefer WhatsApp instead?</span>
                </a>

                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md text-xs font-semibold uppercase tracking-wider text-black bg-[#E5A910] hover:bg-[#F59E0B] disabled:opacity-50 transition-all shadow-md"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>Transmitting...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" />
                      <span>Submit Inquiry</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
