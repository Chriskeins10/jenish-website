import React, { useState } from 'react';
import { ONGOING_PROJECTS } from '../data/projects';
import { Activity, MapPin, Calendar, HardHat, ShieldCheck, CheckCircle2, Clock, ArrowUpRight, MessageCircle } from 'lucide-react';
import { getWhatsAppUrl } from '../utils/whatsapp';

interface OngoingProjectsPageProps {
  onOpenConsultationModal: (service?: string) => void;
  onOpenLightbox: (images: string[], index: number, title: string) => void;
}

export const OngoingProjectsPage: React.FC<OngoingProjectsPageProps> = ({
  onOpenConsultationModal,
  onOpenLightbox
}) => {
  const [selectedProjectId, setSelectedProjectId] = useState<string>(ONGOING_PROJECTS[0].id);

  const activeProject = ONGOING_PROJECTS.find((p) => p.id === selectedProjectId) || ONGOING_PROJECTS[0];

  return (
    <div className="pt-24 pb-20 bg-[#0A0B0E]">
      
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12 border-b border-[#1F222B]">
        <div className="max-w-3xl space-y-4">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#E5A910]">
            <Activity className="w-4 h-4 text-[#E5A910]" />
            <span>Real-Time Civil Operations</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white font-heading tracking-tight">
            Active Construction Sites & Handover Tracker
          </h1>
          <p className="text-base text-[#9CA3AF]">
            We maintain open, transparent operational progress across all live sites. Track structural slab pours, MEP rough-ins, and safety compliance benchmarks in real time.
          </p>
        </div>

        {/* Project Selector Tabs */}
        <div className="mt-8 flex flex-wrap gap-2">
          {ONGOING_PROJECTS.map((project) => (
            <button
              key={project.id}
              onClick={() => setSelectedProjectId(project.id)}
              className={`px-4 py-2.5 rounded-lg text-xs font-medium transition-all flex items-center gap-2 ${
                selectedProjectId === project.id
                  ? 'bg-[#E5A910] text-black font-semibold shadow-md'
                  : 'bg-[#141720] border border-[#232733] text-[#9CA3AF] hover:text-white'
              }`}
            >
              <span>{project.title}</span>
              <span className="font-mono text-[11px] opacity-80">({project.progressPercentage}%)</span>
            </button>
          ))}
        </div>
      </div>

      {/* Main Tracker Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Visual, Live Progress, Updates (Span 7) */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Site Image Stage */}
            <div className="relative rounded-xl overflow-hidden border border-[#232733] shadow-2xl h-80 sm:h-96 group">
              <img
                src={activeProject.heroImage}
                alt={activeProject.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />

              {/* Progress Overlay */}
              <div className="absolute top-4 right-4 px-3 py-1.5 bg-black/70 backdrop-blur-md border border-[#E5A910]/40 rounded font-mono text-xs font-bold text-[#E5A910]">
                {activeProject.progressPercentage}% Civil Completion
              </div>

              <div className="absolute bottom-4 left-4 right-4 p-4 rounded-lg bg-black/60 backdrop-blur-md border border-white/10 text-white">
                <div className="text-xs text-[#E5A910] font-mono uppercase tracking-wider mb-1">
                  Active Superstructure Phase
                </div>
                <div className="text-sm font-semibold">{activeProject.currentPhase}</div>
                <div className="flex items-center gap-4 text-xs text-[#9CA3AF] mt-2">
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#E5A910]" />
                    <span>{activeProject.location}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#E5A910]" />
                    <span>Target: {activeProject.expectedHandover}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Overall Progress Bar */}
            <div className="p-6 rounded-xl bg-[#12141C] border border-[#232733] space-y-3">
              <div className="flex items-center justify-between text-xs text-[#D1D5DB]">
                <span className="font-semibold uppercase tracking-wider">Overall Progress to Handover</span>
                <span className="font-mono font-bold text-[#E5A910] text-sm">{activeProject.progressPercentage}%</span>
              </div>
              <div className="h-3 w-full bg-[#1C202B] rounded-full overflow-hidden p-0.5">
                <div
                  className="h-full bg-gradient-to-r from-[#CA8A04] via-[#E5A910] to-[#FBBF24] rounded-full transition-all duration-700"
                  style={{ width: `${activeProject.progressPercentage}%` }}
                />
              </div>
              <div className="flex items-center justify-between text-[11px] text-[#6B7280]">
                <span>Commenced: {activeProject.commenced}</span>
                <span>Anticipated Handover: {activeProject.expectedHandover}</span>
              </div>
            </div>

            {/* Resident Site Engineer Log */}
            <div className="p-6 rounded-xl bg-[#12141C] border border-[#232733] space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-[#E5A910]/10 flex items-center justify-center text-[#E5A910]">
                  <HardHat className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white font-heading">
                    Resident Engineering Site Dispatch
                  </h3>
                  <div className="text-xs text-[#9CA3AF]">
                    Supervised by: {activeProject.siteEngineer}
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-lg bg-[#181B26] border border-[#232733] text-xs text-[#D1D5DB] leading-relaxed">
                "{activeProject.recentUpdate}"
              </div>

              <div className="flex items-center gap-2 text-xs text-emerald-400">
                <ShieldCheck className="w-4 h-4 shrink-0" />
                <span>Site Safety: {activeProject.safetyRecord}</span>
              </div>
            </div>

          </div>

          {/* Right Column: Step-by-Step Milestone Timeline & Specs (Span 5) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Milestones Timeline */}
            <div className="p-6 rounded-xl bg-[#12141C] border border-[#232733] space-y-6">
              <h3 className="text-base font-bold text-white font-heading border-b border-[#1F222B] pb-3">
                Construction Milestone Roadmap
              </h3>

              <div className="space-y-6 relative before:absolute before:inset-0 before:left-3.5 before:w-0.5 before:bg-[#232733]">
                {activeProject.milestones.map((ms, idx) => {
                  const isCompleted = ms.status === 'completed';
                  const isInProgress = ms.status === 'in-progress';

                  return (
                    <div key={idx} className="relative flex items-start gap-4">
                      {/* Status indicator dot */}
                      <div
                        className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 z-10 ${
                          isCompleted
                            ? 'bg-emerald-950 text-emerald-400 border border-emerald-600'
                            : isInProgress
                            ? 'bg-[#E5A910]/20 text-[#E5A910] border border-[#E5A910] animate-pulse'
                            : 'bg-[#181B26] text-[#6B7280] border border-[#232733]'
                        }`}
                      >
                        {isCompleted ? (
                          <CheckCircle2 className="w-4 h-4" />
                        ) : isInProgress ? (
                          <Clock className="w-3.5 h-3.5" />
                        ) : (
                          <span className="w-2 h-2 rounded-full bg-[#6B7280]" />
                        )}
                      </div>

                      <div className="space-y-1 flex-grow">
                        <div className="flex items-center justify-between text-xs">
                          <h4 className="font-semibold text-white">{ms.title}</h4>
                          {ms.completionDate && (
                            <span className="text-[10px] font-mono text-emerald-400">
                              {ms.completionDate}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-[#9CA3AF] leading-relaxed">
                          {ms.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="p-6 rounded-xl bg-[#12141C] border border-[#232733] space-y-4">
              <h3 className="text-sm font-bold text-white font-heading">
                Inquire Regarding Turnkey Contracting
              </h3>
              <p className="text-xs text-[#9CA3AF]">
                Have an active plot requiring structural engineering or EPC civil construction?
              </p>

              <button
                onClick={() => onOpenConsultationModal("Turnkey Civil Construction")}
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-md text-xs font-bold uppercase tracking-wider text-black bg-[#E5A910] hover:bg-[#F59E0B] transition-colors"
              >
                <span>Request Civil Site Inspection</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <a
                href={getWhatsAppUrl(`Hello, I would like to inquire about turnkey civil construction execution similar to "${activeProject.title}".`)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-md text-xs font-semibold text-[#25D366] bg-[#25D366]/10 border border-[#25D366]/20 hover:bg-[#25D366]/20 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Discuss on WhatsApp</span>
              </a>
            </div>

          </div>

        </div>
      </div>

    </div>
  );
};
