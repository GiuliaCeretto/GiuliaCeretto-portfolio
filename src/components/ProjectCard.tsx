import { Play, Download, Code, Cpu, Sparkles, Layers, ArrowRight, ExternalLink, Users, Calendar, Video, FileCode } from 'lucide-react';
import { Project } from '../types';

interface ProjectCardProps {
  key?: string;
  project: Project;
  viewMode?: 'caseStudy' | 'grid';
  onOpenDetails: (project: Project) => void;
  onPlayDemo: (project: Project) => void;
}

export function ProjectCard({ project, viewMode = 'caseStudy', onOpenDetails, onPlayDemo }: ProjectCardProps) {
  const isUnity = project.engine === 'Unity';

  if (viewMode === 'grid') {
    return (
      <div
        id={`project-card-${project.id}`}
        className="group relative rounded-2xl bg-neutral-900/90 border border-neutral-800 hover:border-neutral-700 transition-all duration-300 hover:shadow-2xl hover:shadow-indigo-500/10 flex flex-col overflow-hidden"
      >
        {/* Thumbnail Banner */}
        <div className="relative aspect-video w-full overflow-hidden bg-neutral-950">
          <img
            src={project.coverImage}
            alt={project.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/20 to-transparent" />

          {/* Engine Badge */}
          <div className="absolute top-3 left-3 flex items-center gap-1.5">
            <span
              className={`px-3 py-1 rounded-full text-xs font-mono font-semibold shadow-md backdrop-blur-md ${
                isUnity
                  ? 'bg-neutral-900/90 text-neutral-100 border border-neutral-700'
                  : 'bg-indigo-950/90 text-indigo-200 border border-indigo-700/60'
              }`}
            >
              {project.engineVersion}
            </span>
          </div>

          {/* Playable Demo Available Pill */}
          <div className="absolute top-3 right-3">
            <button
              id={`card-quick-demo-${project.id}`}
              onClick={(e) => {
                e.stopPropagation();
                onPlayDemo(project);
              }}
              className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950/90 border border-emerald-700/70 text-emerald-300 text-xs font-mono hover:bg-emerald-900 transition-colors shadow-lg"
              title="Demo giocabile disponibile"
            >
              <Play className="w-3 h-3 fill-emerald-400 text-emerald-400" />
              <span>Demo Live</span>
            </button>
          </div>

          {/* Bottom banner info overlay */}
          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs text-neutral-400 font-mono">
            <span>{project.role}</span>
            <span>{project.teamSize.includes('12') ? 'Level Up Lab' : project.context.split('—')[0]}</span>
          </div>
        </div>

        {/* Card Content Body */}
        <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            <h3 className="font-display font-bold text-xl text-white group-hover:text-indigo-400 transition-colors">
              {project.title}
            </h3>
            <p className="text-xs font-mono text-indigo-400/90">{project.subtitle}</p>
            <p className="text-sm text-neutral-300 line-clamp-3 leading-relaxed">
              {project.shortDescription}
            </p>
          </div>

          {/* Technical Highlights previews */}
          <div className="space-y-1.5 pt-2 border-t border-neutral-800/80">
            <div className="text-xs font-mono text-neutral-400 flex items-center gap-1.5">
              <Code className="w-3.5 h-3.5 text-indigo-400" />
              <span>Focus 3Cs & Systems:</span>
            </div>
            <ul className="text-xs text-neutral-400 space-y-1 pl-1">
              {project.codeHighlights.slice(0, 2).map((highlight, idx) => (
                <li key={idx} className="flex items-center gap-1.5 truncate">
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 shrink-0" />
                  <span className="truncate">{highlight.title.split('(')[0]}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tag pills */}
          <div className="flex flex-wrap gap-1.5 pt-1">
            {project.tags.slice(0, 4).map((tag, idx) => (
              <span
                key={idx}
                className="px-2 py-0.5 rounded bg-neutral-950 text-neutral-400 text-[11px] font-mono border border-neutral-800"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="pt-3 border-t border-neutral-800/80 flex items-center justify-between gap-2">
            <button
              id={`card-details-btn-${project.id}`}
              onClick={() => onOpenDetails(project)}
              className="flex-1 py-2.5 px-3 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-neutral-200 text-xs font-medium transition-colors flex items-center justify-center gap-1.5"
            >
              <span>Case Study & Code</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <button
              id={`card-play-btn-${project.id}`}
              onClick={() => onPlayDemo(project)}
              className="py-2.5 px-3 rounded-xl bg-indigo-600/90 hover:bg-indigo-600 text-white text-xs font-medium transition-colors flex items-center justify-center gap-1.5"
              title="Launch game simulator in browser"
            >
              <Play className="w-3.5 h-3.5 fill-white" />
              <span>Play</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // FEATURED CASE STUDY VIEW (Full Width style inspired by roberto-parente.com)
  return (
    <div
      id={`project-case-study-${project.id}`}
      className="rounded-3xl bg-neutral-900/90 border border-neutral-800 hover:border-neutral-700/80 transition-all overflow-hidden shadow-2xl space-y-0"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12">
        
        {/* Left Visual & Quick Media (lg:col-span-5) */}
        <div className="lg:col-span-5 relative bg-neutral-950 flex flex-col justify-between overflow-hidden border-b lg:border-b-0 lg:border-r border-neutral-800">
          <div className="relative aspect-video lg:aspect-auto lg:h-full w-full group overflow-hidden">
            <img
              src={project.coverImage}
              alt={project.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/30 to-transparent" />

            {/* Quick Play overlay button */}
            <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity">
              <button
                onClick={() => onPlayDemo(project)}
                className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold shadow-xl transition-transform hover:scale-105"
              >
                <Play className="w-4 h-4 fill-white" />
                <span>Test Prototype in Browser</span>
              </button>
            </div>

            {/* Top Badges */}
            <div className="absolute top-4 left-4 flex flex-wrap gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-neutral-900/90 backdrop-blur-md text-white border border-neutral-700 shadow-md">
                {project.engineVersion}
              </span>
              <span className="px-2.5 py-1 rounded-full text-xs font-mono bg-indigo-950/90 backdrop-blur-md text-indigo-200 border border-indigo-800/80 shadow-md">
                {project.genre}
              </span>
            </div>

            {/* Bottom Media Bar */}
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
              <span className="text-xs font-mono text-neutral-300 bg-neutral-900/80 px-2.5 py-1 rounded-lg backdrop-blur-md border border-neutral-800">
                {project.teamSize}
              </span>
              <button
                onClick={() => onPlayDemo(project)}
                className="flex items-center gap-1.5 text-xs font-mono text-emerald-400 bg-neutral-900/90 px-3 py-1 rounded-lg backdrop-blur-md border border-emerald-800 hover:bg-emerald-950 transition-colors"
              >
                <Play className="w-3 h-3 fill-emerald-400" />
                <span>Try Demo</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right Content & Technical Contributions (lg:col-span-7) */}
        <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-6">
          
          {/* Header & Meta */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-mono text-indigo-400 flex items-center gap-1.5 font-semibold">
                <Cpu className="w-4 h-4" />
                <span>{project.role}</span>
              </span>
              <span className="text-xs font-mono text-neutral-500">
                {project.duration}
              </span>
            </div>

            <div>
              <h3 className="font-display font-bold text-2xl sm:text-3xl text-white">
                {project.title}
              </h3>
              <p className="text-xs sm:text-sm font-mono text-neutral-400 mt-0.5">
                {project.subtitle} • <span className="text-indigo-300">{project.context}</span>
              </p>
            </div>

            <p className="text-sm text-neutral-300 leading-relaxed pt-1">
              {project.shortDescription}
            </p>
          </div>

          {/* Key Contributions & 3Cs Breakdown (Like Roberto Parente's site) */}
          <div className="space-y-3 p-4 sm:p-5 rounded-2xl bg-neutral-950/70 border border-neutral-800/90">
            <div className="flex items-center justify-between text-xs font-mono text-neutral-400">
              <span className="flex items-center gap-1.5 text-indigo-400 font-semibold">
                <Code className="w-3.5 h-3.5" />
                <span>KEY TECHNICAL CONTRIBUTIONS (3Cs & SYSTEMS):</span>
              </span>
              <span className="text-[11px] text-neutral-500">{project.engine}</span>
            </div>

            <ul className="text-xs sm:text-sm text-neutral-300 space-y-2 pl-4 list-disc marker:text-indigo-500 leading-relaxed">
              {project.codeHighlights.map((ch, idx) => (
                <li key={idx}>
                  <strong className="text-white font-mono">{ch.title.split('(')[0]}:</strong>{' '}
                  <span className="text-neutral-400">{ch.description}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tech Stack Pills */}
          <div className="space-y-2">
            <span className="text-[11px] font-mono text-neutral-500 uppercase tracking-wider block">
              Technologies & Architecture:
            </span>
            <div className="flex flex-wrap gap-1.5">
              {project.tags.map((tag, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-1 rounded-lg bg-neutral-950 text-neutral-300 text-xs font-mono border border-neutral-800"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Action CTAs */}
          <div className="pt-4 border-t border-neutral-800 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <button
                id={`case-study-details-${project.id}`}
                onClick={() => onOpenDetails(project)}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs sm:text-sm transition-all shadow-md shadow-indigo-600/30 hover:scale-[1.02]"
              >
                <FileCode className="w-4 h-4" />
                <span>Case Study & Source Code</span>
              </button>

              <button
                id={`case-study-play-${project.id}`}
                onClick={() => onPlayDemo(project)}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-emerald-400 hover:text-emerald-300 font-mono text-xs transition-colors border border-neutral-700"
              >
                <Play className="w-3.5 h-3.5 fill-emerald-400" />
                <span>Play in Browser</span>
              </button>
            </div>

            <button
              onClick={() => onOpenDetails(project)}
              className="text-xs font-mono text-neutral-400 hover:text-indigo-400 flex items-center gap-1 transition-colors"
            >
              <span>View Blueprints & Architecture</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}
