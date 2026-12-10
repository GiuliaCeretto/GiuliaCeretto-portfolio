import { Sparkles, ArrowRight } from 'lucide-react';
import { Project } from '../types';

interface ProjectsGridSectionProps {
  projects: Project[];
  onOpenProject: (project: Project) => void;
  onLaunchDemo?: (project: Project) => void;
}

export function ProjectsGridSection({ projects, onOpenProject }: ProjectsGridSectionProps) {
  return (
    <section id="projects" className="py-12 sm:py-16 relative border-t border-slate-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-6 border-b border-slate-200">
          <div>
            <div className="flex items-center gap-2 text-[#335C67] text-xs font-mono mb-1 font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-[#E09F3E]" />
              <span>PORTFOLIO</span>
            </div>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#22383E] tracking-tight">
              My Projects
            </h2>
          </div>

          <span className="text-xs font-mono text-[#335C67] font-medium">
            {projects.length} Projects
          </span>
        </div>

        {/* Griglia di riquadri per ogni progetto */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mt-8">
          {projects.map((project) => (
            <div
              key={project.id}
              id={`project-box-${project.id}`}
              onClick={() => onOpenProject(project)}
              className="group cursor-pointer rounded-2xl bg-[#22383E] border border-[#335C67] hover:border-[#E09F3E] transition-all duration-300 shadow-md hover:shadow-2xl hover:shadow-[#22383E]/25 flex flex-col overflow-hidden hover:-translate-y-1"
            >
              
              {/* Foto in alto */}
              <div className="relative aspect-video w-full overflow-hidden bg-[#1A2C31]">
                <img
                  src={project.coverImage}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#22383E] via-transparent to-transparent" />

                {/* Badge Engine in alto a sinistra */}
                <div className="absolute top-3 left-3 flex items-center gap-1.5">
                  <span className="px-2.5 py-1 rounded-md text-[11px] font-mono font-semibold bg-[#1A2C31]/90 backdrop-blur-md text-[#E09F3E] border border-[#E09F3E]/40 shadow">
                    {project.engine.toLowerCase().includes('unreal') ? 'Unreal' : 'Unity'}
                  </span>
                  {project.externalLink && (
                    <span className="px-2 py-1 rounded-md text-[10px] font-mono font-bold bg-[#9E2A2B]/90 backdrop-blur-md text-white border border-white/20 shadow">
                      itch.io
                    </span>
                  )}
                </div>
              </div>

              {/* Sotto la foto: Titolo, Breve Descrizione del Prototipo e Hashtag delle Skill */}
              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
                
                <div className="space-y-2">
                  {/* Titolo */}
                  <h3 className="font-display font-bold text-xl text-white group-hover:text-[#FFF3B0] transition-colors flex items-center justify-between">
                    <span>{project.title}</span>
                    <ArrowRight className="w-4 h-4 text-white/50 group-hover:text-white group-hover:translate-x-1 transition-all" />
                  </h3>

                  {/* Breve descrizione del prototipo e ruolo */}
                  <p className="text-xs sm:text-sm text-white/85 leading-relaxed font-sans">
                    {project.cardDescription ?? project.shortDescription}
                  </p>
                </div>

                {/* Tag delle skill */}
                <div className="pt-3 border-t border-[#335C67]/70">
                  <div className="flex flex-wrap gap-1.5">
                    {(project.homeTags ?? project.tags).map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2.5 py-1 rounded-md bg-[#1A2C31] text-white text-xs font-mono border border-[#335C67] transition-colors"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
