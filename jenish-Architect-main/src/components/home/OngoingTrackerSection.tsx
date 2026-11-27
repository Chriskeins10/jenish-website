import React from 'react';
import { Link } from 'react-router-dom';
import { ONGOING_PROJECTS } from '../../data/projects';
import { ArrowUpRight, Activity, MapPin, Calendar, HardHat } from 'lucide-react';

export const OngoingTrackerSection: React.FC = () => {
  return (
    <section className="py-20 bg-[#0D0E13] border-t border-[#1F222B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#E5A910]">
              <Activity className="w-4 h-4 text-[#E5A910]" />
              <span>Live Construction Operations</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-heading tracking-tight">
              Active Project Progress & Milestone Tracking
            </h2>
            <p className="text-xs sm:text-sm text-[#9CA3AF]">
              Full visibility into ongoing civil execution, superstructure casting, and site safety audits.
            </p>
          </div>

          <Link
            to="/ongoing"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#E5A910] hover:text-[#F59E0B] transition-colors whitespace-nowrap self-start md:self-end"
          >
            <span>View Full Site Log & Milestones</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Ongoing Projects Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ONGOING_PROJECTS.map((project) => (
            <div
              key={project.id}
              className="p-6 rounded-xl bg-[#12141C] border border-[#232733] hover:border-[#E5A910]/40 transition-all flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                {/* Media thumbnail */}
                <div className="relative h-44 rounded-lg overflow-hidden bg-black/40">
                  <img
                    src={project.heroImage}
                    alt={project.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  
                  {/* Progress Badge */}
                  <div className="absolute bottom-3 right-3 px-2.5 py-1 bg-[#0D0E13]/90 border border-[#E5A910]/40 rounded font-mono text-xs font-bold text-[#E5A910] tabular-nums">
                    {project.progressPercentage}% Complete
                  </div>
                </div>

                {/* Title & Location */}
                <div>
                  <div className="flex items-center gap-1.5 text-xs text-[#9CA3AF] mb-1">
                    <MapPin className="w-3.5 h-3.5 text-[#E5A910]" />
                    <span>{project.location}</span>
                  </div>
                  <h3 className="text-base font-bold text-white font-heading">
                    {project.title}
                  </h3>
                </div>

                {/* Progress Bar */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-[11px] text-[#9CA3AF]">
                    <span>Current Phase</span>
                    <span className="text-[#E5A910] font-semibold">{project.progressPercentage}%</span>
                  </div>
                  <div className="h-2 w-full bg-[#1C202B] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-[#CA8A04] to-[#E5A910] rounded-full transition-all duration-500"
                      style={{ width: `${project.progressPercentage}%` }}
                    />
                  </div>
                  <p className="text-xs text-[#D1D5DB] line-clamp-1 pt-1">
                    {project.currentPhase}
                  </p>
                </div>

                {/* Handover & Safety notes */}
                <div className="pt-3 border-t border-[#1E222D] flex items-center justify-between text-xs text-[#9CA3AF]">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#E5A910]" />
                    <span>Target: {project.expectedHandover}</span>
                  </div>
                  <div className="flex items-center gap-1 text-[11px] text-[#9CA3AF]">
                    <HardHat className="w-3.5 h-3.5 text-[#E5A910]" />
                    <span>Active Site</span>
                  </div>
                </div>
              </div>

              {/* Action */}
              <Link
                to="/ongoing"
                className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-md text-xs font-semibold text-[#D1D5DB] hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
              >
                <span>Track Milestones</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
