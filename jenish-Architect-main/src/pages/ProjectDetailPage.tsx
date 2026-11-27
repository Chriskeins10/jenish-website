import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { COMPLETED_PROJECTS } from '../data/projects';
import { ArrowLeft, ArrowUpRight, MessageCircle, Maximize2, Check, ShieldCheck, Compass } from 'lucide-react';
import { getProjectWhatsAppUrl } from '../utils/whatsapp';

interface ProjectDetailPageProps {
  onOpenConsultationModal: (service?: string) => void;
  onOpenLightbox: (images: string[], index: number, title: string) => void;
}

export const ProjectDetailPage: React.FC<ProjectDetailPageProps> = ({
  onOpenConsultationModal,
  onOpenLightbox
}) => {
  const { slug } = useParams<{ slug: string }>();

  const project = COMPLETED_PROJECTS.find((p) => p.slug === slug) || COMPLETED_PROJECTS[0];

  const relatedProjects = COMPLETED_PROJECTS.filter((p) => p.id !== project.id).slice(0, 2);

  return (
    <div className="pt-24 pb-20 bg-[#0A0B0E]">
      
      {/* Breadcrumb & Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex items-center justify-between text-xs text-[#9CA3AF] border-b border-[#1F222B]">
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 hover:text-[#E5A910] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Architectural Works</span>
        </Link>

        <div className="flex items-center gap-2">
          <span>{project.category}</span>
          <span aria-hidden="true">·</span>
          <span>{project.location}</span>
          <span aria-hidden="true">·</span>
          <span className="text-[#E5A910] font-mono">{project.year}</span>
        </div>
      </div>

      {/* Hero Visual & Title */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12">
        <div className="space-y-4 max-w-4xl">
          <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#E5A910]">
            Case Study & Structural Brief
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white font-heading tracking-tight [text-wrap:balance]">
            {project.title}
          </h1>
          <p className="text-base sm:text-lg text-[#9CA3AF] leading-relaxed">
            {project.tagline}
          </p>
        </div>

        {/* Hero Image Container */}
        <div className="relative mt-8 h-[380px] sm:h-[500px] lg:h-[600px] rounded-xl overflow-hidden border border-[#232733] shadow-2xl group">
          <img
            src={project.heroImage}
            alt={project.title}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

          {/* Lightbox trigger */}
          <button
            onClick={() => onOpenLightbox(project.gallery, 0, project.title)}
            className="absolute bottom-6 right-6 inline-flex items-center gap-2 px-4 py-2 rounded-md bg-black/70 backdrop-blur-md text-xs font-semibold text-white hover:bg-[#E5A910] hover:text-black transition-colors"
          >
            <Maximize2 className="w-4 h-4" />
            <span>Open High-Res Gallery ({project.gallery.length} Views)</span>
          </button>
        </div>
      </div>

      {/* Content Grid: Left specs & details, Right summary & inquiry */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Main Column (Span 8) */}
          <div className="lg:col-span-8 space-y-12">
            
            {/* Overview Section */}
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-white font-heading border-b border-[#1F222B] pb-3">
                Architectural Overview
              </h2>
              <p className="text-sm sm:text-base text-[#9CA3AF] leading-relaxed">
                {project.overview}
              </p>
            </div>

            {/* Design Concept & Philosophy */}
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-white font-heading border-b border-[#1F222B] pb-3">
                Spatial Concept & Massing
              </h2>
              <p className="text-sm text-[#9CA3AF] leading-relaxed">
                {project.architecturalPhilosophy}
              </p>
              {project.floorPlanNote && (
                <div className="p-4 rounded-lg bg-[#141722] border border-[#232733] text-xs text-[#D1D5DB] flex items-start gap-2.5">
                  <Compass className="w-4 h-4 text-[#E5A910] shrink-0 mt-0.5" />
                  <span><strong>Spatial Zoning Note:</strong> {project.floorPlanNote}</span>
                </div>
              )}
            </div>

            {/* Structural & Civil Engineering */}
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-white font-heading border-b border-[#1F222B] pb-3">
                Structural & Geotechnical Execution
              </h2>
              <p className="text-sm text-[#9CA3AF] leading-relaxed">
                {project.structuralEngineering}
              </p>
            </div>

            {/* Challenges & Solutions */}
            {project.challengesAndSolutions.length > 0 && (
              <div className="space-y-4">
                <h2 className="text-xl font-bold text-white font-heading border-b border-[#1F222B] pb-3">
                  Engineering Challenges & Solutions
                </h2>
                <div className="space-y-4">
                  {project.challengesAndSolutions.map((cs, idx) => (
                    <div key={idx} className="p-5 rounded-lg bg-[#12141C] border border-[#232733] space-y-2">
                      <div className="text-xs font-bold text-red-300">
                        Challenge: {cs.challenge}
                      </div>
                      <div className="text-xs text-[#9CA3AF] flex items-start gap-2">
                        <Check className="w-4 h-4 text-[#E5A910] shrink-0 mt-0.5" />
                        <span><strong>Engineering Solution:</strong> {cs.solution}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Sustainable Features */}
            {project.sustainableFeatures.length > 0 && (
              <div className="space-y-4">
                <h2 className="text-xl font-bold text-white font-heading border-b border-[#1F222B] pb-3">
                  Environmental & Passive Systems
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {project.sustainableFeatures.map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs text-[#9CA3AF]">
                      <ShieldCheck className="w-4 h-4 text-[#E5A910] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Gallery Thumbnails */}
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-white font-heading border-b border-[#1F222B] pb-3">
                Project Gallery
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {project.gallery.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => onOpenLightbox(project.gallery, idx, project.title)}
                    className="relative h-36 rounded-lg overflow-hidden border border-[#232733] hover:border-[#E5A910] transition-all group"
                  >
                    <img src={img} alt={`${project.title} view ${idx + 1}`} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                      <Maximize2 className="w-5 h-5 text-white" />
                    </div>
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Project Specifications Sheet & CTA (Span 4) */}
          <div className="lg:col-span-4 space-y-6">
            
            <div className="p-6 rounded-xl bg-[#12141C] border border-[#232733] space-y-6 sticky top-28">
              <div className="border-b border-[#1F222B] pb-3">
                <h3 className="text-base font-bold text-white font-heading">
                  Project Dossier Specifications
                </h3>
              </div>

              <div className="space-y-3.5 text-xs">
                {project.specs.map((spec, idx) => (
                  <div key={idx} className="flex justify-between items-start gap-2 border-b border-[#1A1D27] pb-2">
                    <span className="text-[#6B7280]">{spec.label}</span>
                    <span className="text-right text-[#D1D5DB] font-medium">{spec.value}</span>
                  </div>
                ))}
              </div>

              {/* Consultation / Inquire for similar project */}
              <div className="pt-4 space-y-3">
                <button
                  onClick={() => onOpenConsultationModal(project.category)}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-md text-xs font-bold uppercase tracking-wider text-black bg-[#E5A910] hover:bg-[#F59E0B] transition-colors"
                >
                  <span>Inquire for Similar Project</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>

                <a
                  href={getProjectWhatsAppUrl(project.title, project.category)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-md text-xs font-semibold text-[#25D366] bg-[#25D366]/10 border border-[#25D366]/20 hover:bg-[#25D366]/20 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Discuss Project on WhatsApp</span>
                </a>
              </div>
            </div>

          </div>

        </div>
      </div>

      {/* Related Projects Section */}
      {relatedProjects.length > 0 && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-[#1F222B]">
          <h3 className="text-xl font-bold text-white font-heading mb-8">
            Explore Related Architectural Works
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {relatedProjects.map((rel) => (
              <Link
                key={rel.id}
                to={`/projects/${rel.slug}`}
                className="group p-6 rounded-xl bg-[#12141C] border border-[#232733] hover:border-[#E5A910]/40 transition-colors flex items-center gap-4"
              >
                <img src={rel.heroImage} alt={rel.title} className="w-24 h-24 rounded-lg object-cover shrink-0" />
                <div className="space-y-1">
                  <div className="text-[11px] font-mono text-[#E5A910] uppercase">
                    {rel.category} · {rel.location}
                  </div>
                  <h4 className="text-base font-bold text-white group-hover:text-[#E5A910] transition-colors">
                    {rel.title}
                  </h4>
                  <p className="text-xs text-[#9CA3AF] line-clamp-1">{rel.tagline}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
