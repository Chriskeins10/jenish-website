import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { COMPLETED_PROJECTS } from '../../data/projects';
import { ArrowUpRight, Maximize2 } from 'lucide-react';
import { ProjectCategory } from '../../types';

interface FeaturedProjectsProps {
  onOpenLightbox: (images: string[], index: number, title: string) => void;
}

export const FeaturedProjects: React.FC<FeaturedProjectsProps> = ({ onOpenLightbox }) => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');

  const categories: ProjectCategory[] = ['All', 'Residential', 'Commercial', 'Institutional'];

  const filteredProjects = activeCategory === 'All'
    ? COMPLETED_PROJECTS
    : COMPLETED_PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <section className="py-20 bg-[#0D0E12] border-t border-[#1F222B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header with Title and Category Filter Controls (Buttons allowed per 1.A) */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3 max-w-xl">
            <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#E5A910]">
              Curated Architectural Portfolio
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-heading tracking-tight">
              Selected Architectural & Structural Milestones
            </h2>
          </div>

          {/* Interactive filter segmented buttons */}
          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#141720] border border-[#232733] rounded-lg">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-all whitespace-nowrap shrink-0 ${
                  activeCategory === cat
                    ? 'bg-[#E5A910] text-black font-semibold shadow-sm'
                    : 'text-[#9CA3AF] hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Bento Grid Layout (Wide cards & complementary thumbnails) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project, idx) => (
            <div
              key={project.id}
              className="group rounded-xl overflow-hidden bg-[#12141C] border border-[#232733] hover:border-[#E5A910]/40 transition-all duration-300 flex flex-col"
            >
              {/* Media Container with measured scrim */}
              <div className="relative h-72 sm:h-80 w-full overflow-hidden bg-black/40">
                <img
                  src={project.heroImage}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#12141C] via-black/20 to-transparent" />

                {/* Quick Lightbox Action Icon */}
                <button
                  onClick={() => onOpenLightbox(project.gallery, 0, project.title)}
                  className="absolute top-4 right-4 p-2 rounded-md bg-black/60 backdrop-blur-sm text-white hover:bg-[#E5A910] hover:text-black transition-colors opacity-0 group-hover:opacity-100"
                  aria-label={`Preview gallery for ${project.title}`}
                >
                  <Maximize2 className="w-4 h-4" />
                </button>

                {/* Unboxed category label at bottom of media */}
                <div className="absolute bottom-4 left-6 text-xs text-[#E5A910] font-mono tracking-wider uppercase">
                  {project.category} · {project.location}
                </div>
              </div>

              {/* Text Information (No pill badges!) */}
              <div className="p-6 sm:p-8 flex flex-col justify-between flex-grow space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-bold text-white font-heading group-hover:text-[#E5A910] transition-colors">
                      {project.title}
                    </h3>
                    <span className="text-xs font-mono text-[#6B7280]">
                      {project.year}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-[#9CA3AF] leading-relaxed line-clamp-2">
                    {project.tagline}
                  </p>
                </div>

                {/* Unboxed Metadata with typographic separators */}
                <div className="pt-4 border-t border-[#1E222D] flex items-center justify-between text-xs text-[#9CA3AF]">
                  <div className="flex items-center gap-2">
                    <span>{project.area}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.status}</span>
                  </div>

                  <Link
                    to={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-1.5 font-semibold text-white group-hover:text-[#E5A910] transition-colors"
                  >
                    <span>View Case Study</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Projects Action */}
        <div className="mt-12 text-center">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-md text-xs font-bold uppercase tracking-wider text-black bg-[#E5A910] hover:bg-[#F59E0B] transition-colors"
          >
            <span>Explore Complete Architectural Archive</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

      </div>
    </section>
  );
};
