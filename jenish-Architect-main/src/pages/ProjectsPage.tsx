import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { COMPLETED_PROJECTS } from '../data/projects';
import { ProjectCategory } from '../types';
import { Search, Maximize2, ArrowUpRight, Grid, List } from 'lucide-react';

interface ProjectsPageProps {
  onOpenLightbox: (images: string[], index: number, title: string) => void;
}

export const ProjectsPage: React.FC<ProjectsPageProps> = ({ onOpenLightbox }) => {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const categories: ProjectCategory[] = ['All', 'Residential', 'Commercial', 'Institutional'];

  const filteredProjects = useMemo(() => {
    return COMPLETED_PROJECTS.filter((project) => {
      const matchesCategory = selectedCategory === 'All' || project.category === selectedCategory;
      const matchesSearch =
        project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.scope.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="pt-24 pb-20 bg-[#0A0B0E]">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12 border-b border-[#1F222B]">
        <div className="max-w-3xl space-y-4">
          <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#E5A910]">
            Architectural & Construction Portfolio
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white font-heading tracking-tight">
            Selected Works & Architectural Monograms
          </h1>
          <p className="text-base text-[#9CA3AF]">
            Explore our completed private residences, commercial campuses, and institutional pavilions. Each project represents a unique dialogue with topography, light, and engineering limits.
          </p>
        </div>

        {/* Filter and Search Bar */}
        <div className="mt-10 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#141720] border border-[#232733] rounded-lg">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                  selectedCategory === cat
                    ? 'bg-[#E5A910] text-black font-semibold'
                    : 'text-[#9CA3AF] hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search + View Toggle */}
          <div className="flex items-center gap-3">
            <div className="relative flex-grow sm:w-64">
              <Search className="w-4 h-4 text-[#6B7280] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search projects, location..."
                className="w-full pl-9 pr-3 py-1.5 bg-[#141720] border border-[#232733] rounded-lg text-xs text-white placeholder-[#6B7280] focus:outline-none focus:border-[#E5A910] transition-colors"
              />
            </div>

            <div className="hidden sm:flex items-center gap-1 p-1 bg-[#141720] border border-[#232733] rounded-lg">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-1.5 rounded ${viewMode === 'grid' ? 'bg-[#1E222F] text-[#E5A910]' : 'text-[#6B7280]'}`}
                aria-label="Grid View"
              >
                <Grid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-1.5 rounded ${viewMode === 'list' ? 'bg-[#1E222F] text-[#E5A910]' : 'text-[#6B7280]'}`}
                aria-label="List View"
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* Projects Display Stage */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {filteredProjects.length === 0 ? (
          <div className="py-16 text-center space-y-3 bg-[#12141C] border border-[#232733] rounded-xl">
            <p className="text-base font-semibold text-white">No projects found matching your criteria.</p>
            <p className="text-xs text-[#9CA3AF]">Try resetting the category filter or searching for another term.</p>
            <button
              onClick={() => { setSelectedCategory('All'); setSearchQuery(''); }}
              className="mt-2 px-4 py-2 text-xs font-semibold text-black bg-[#E5A910] rounded"
            >
              Reset Filters
            </button>
          </div>
        ) : viewMode === 'grid' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="group rounded-xl overflow-hidden bg-[#12141C] border border-[#232733] hover:border-[#E5A910]/40 transition-all flex flex-col justify-between"
              >
                <div className="relative h-72 sm:h-80 w-full overflow-hidden bg-black/40">
                  <img
                    src={project.heroImage}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#12141C] via-black/20 to-transparent" />

                  <button
                    onClick={() => onOpenLightbox(project.gallery, 0, project.title)}
                    className="absolute top-4 right-4 p-2 rounded-md bg-black/60 backdrop-blur-sm text-white hover:bg-[#E5A910] hover:text-black transition-colors opacity-0 group-hover:opacity-100"
                    aria-label={`Preview gallery for ${project.title}`}
                  >
                    <Maximize2 className="w-4 h-4" />
                  </button>

                  <div className="absolute bottom-4 left-6 text-xs text-[#E5A910] font-mono tracking-wider uppercase">
                    {project.category} · {project.location}
                  </div>
                </div>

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

                  <div className="pt-4 border-t border-[#1E222D] flex items-center justify-between text-xs text-[#9CA3AF]">
                    <div className="flex items-center gap-2">
                      <span>{project.area}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.scope}</span>
                    </div>

                    <Link
                      to={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1.5 font-semibold text-white group-hover:text-[#E5A910] transition-colors"
                    >
                      <span>Case Study</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="group p-5 rounded-xl bg-[#12141C] border border-[#232733] hover:border-[#E5A910]/40 transition-all flex flex-col md:flex-row items-center justify-between gap-6"
              >
                <div className="flex items-center gap-4 w-full md:w-auto">
                  <img
                    src={project.heroImage}
                    alt={project.title}
                    className="w-20 h-16 rounded object-cover shrink-0"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h3 className="text-base font-bold text-white font-heading group-hover:text-[#E5A910] transition-colors">
                      {project.title}
                    </h3>
                    <div className="flex items-center gap-2 text-xs text-[#9CA3AF] mt-0.5">
                      <span>{project.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.location}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.area}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-end">
                  <span className="text-xs font-mono text-[#6B7280]">{project.year}</span>
                  <Link
                    to={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded text-xs font-semibold text-black bg-[#E5A910] hover:bg-[#F59E0B] transition-colors"
                  >
                    <span>View Details</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
};
