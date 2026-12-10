import { useState, useEffect, useRef } from 'react';
import { 
  ChevronRight, 
  ChevronLeft,
  Code2,
  ExternalLink,
  RotateCcw,
  Copy,
  Check
} from 'lucide-react';
import { Project, CodeHighlight } from '../types';
import { PROJECTS_DATA } from '../data/projectsData';

interface ProjectDetailPageProps {
  project: Project;
  onBack: () => void;
  onSelectProject: (project: Project) => void;
  onLaunchInteractiveDemo: (project: Project) => void;
}

function ContributionMedia({
  video,
  image,
  alt,
}: {
  video?: string;
  image?: string;
  alt: string;
}) {
  const [videoError, setVideoError] = useState(false);

  return (
    <div className="rounded-xl overflow-hidden border border-[#335C67] bg-[#142327] shadow-md group relative">
      {video && !videoError ? (
        <div className="relative aspect-video w-full bg-black">
          <video
            src={video}
            poster={image}
            autoPlay
            loop
            muted
            playsInline
            controls
            onError={() => setVideoError(true)}
            className="w-full h-full object-cover"
          >
            Your browser does not support HTML5 video playback.
          </video>
          <div className="absolute top-2.5 right-2.5 pointer-events-none z-10 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/80 backdrop-blur-md text-[#FFF3B0] text-[10px] font-mono border border-[#E09F3E]/40 shadow-md">
            <RotateCcw className="w-3 h-3 text-[#E09F3E] animate-spin-slow" />
            <span>Continuous Loop</span>
          </div>
        </div>
      ) : image ? (
        <img
          src={image}
          alt={alt}
          className="w-full aspect-video object-cover group-hover:scale-105 transition-transform duration-300"
          referrerPolicy="no-referrer"
        />
      ) : null}
    </div>
  );
}

function ContributionCodeSection({ 
  snippet, 
  snippets 
}: { 
  snippet?: CodeHighlight; 
  snippets?: CodeHighlight[]; 
}) {
  const allSnippets = snippets && snippets.length > 0 ? snippets : snippet ? [snippet] : [];
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);

  if (allSnippets.length === 0) return null;

  const handleCopy = (code: string, idx: number) => {
    navigator.clipboard.writeText(code);
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 2000);
  };

  const activeSnippet = allSnippets[selectedIdx] || allSnippets[0];

  return (
    <div className="pt-4 border-t border-[#335C67]/70 space-y-3">
      {allSnippets.length > 1 && (
        <div className="flex flex-wrap items-center gap-2 pb-1">
          {allSnippets.map((snip, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-all flex items-center gap-2 border ${
                selectedIdx === idx
                  ? 'bg-[#E09F3E] text-[#142327] border-[#E09F3E] font-bold shadow-sm'
                  : 'bg-[#142327] text-white/80 border-[#335C67] hover:bg-[#22383E] hover:text-white'
              }`}
            >
              <Code2 className="w-3.5 h-3.5" />
              <span>{snip.title}</span>
            </button>
          ))}
        </div>
      )}

      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2 text-xs font-mono">
          <div className="flex items-center gap-2 text-[#FFF3B0] font-semibold">
            <Code2 className="w-4 h-4 text-[#E09F3E]" />
            <span>{activeSnippet.title}</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleCopy(activeSnippet.codeOrGraph, selectedIdx)}
              className="flex items-center gap-1 text-[11px] px-2.5 py-0.5 rounded bg-[#142327] hover:bg-[#335C67] text-white/90 transition-colors border border-[#335C67]"
            >
              {copiedIdx === selectedIdx ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
              <span>{copiedIdx === selectedIdx ? 'Copied!' : 'Copy'}</span>
            </button>
            <span className="text-white/70 uppercase text-[11px] px-2 py-0.5 rounded bg-[#142327] border border-[#335C67]">
              {activeSnippet.language}
            </span>
          </div>
        </div>
        {activeSnippet.description && (
          <p className="text-xs text-white/80 leading-relaxed">
            {activeSnippet.description}
          </p>
        )}
        <div className="rounded-xl bg-[#142327] border border-[#335C67] overflow-hidden">
          <div className="p-4 overflow-x-auto text-xs sm:text-sm font-mono text-slate-200 leading-relaxed max-h-[420px]">
            <pre className="text-slate-100">
              <code>{activeSnippet.codeOrGraph}</code>
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProjectDetailPage({ 
  project, 
  onBack, 
  onSelectProject, 
  onLaunchInteractiveDemo 
}: ProjectDetailPageProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  // Scroll to top upon opening
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [project.id]);

  const currentIndex = PROJECTS_DATA.findIndex((p) => p.id === project.id);
  const prevProject = currentIndex > 0 ? PROJECTS_DATA[currentIndex - 1] : null;
  const nextProject = currentIndex < PROJECTS_DATA.length - 1 ? PROJECTS_DATA[currentIndex + 1] : null;

  return (
    <article className="min-h-screen bg-white text-[#22383E] pt-14 pb-28 relative font-sans">
      
      {/* Sticky Top Bar with Back Link */}
      <div className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 py-3.5 px-4 sm:px-6 lg:px-8 shadow-sm">
        <div className="max-w-5xl mx-auto flex items-center justify-between gap-4">
          
          {/* Back link as clean text without box or arrows */}
          <button
            id="back-to-projects-btn"
            onClick={onBack}
            className="text-xs sm:text-sm font-mono font-semibold text-[#335C67] hover:text-[#22383E] transition-colors hover:underline"
          >
            Back to all projects
          </button>

          {/* Action link if available */}
          <div className="flex items-center gap-2">
            {project.externalLink && (
              <a
                href={project.externalLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#9E2A2B] hover:bg-[#7e2223] text-white text-xs font-mono font-semibold transition-colors shadow-sm"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Play on itch.io</span>
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Main Container */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 space-y-12">
        
        {/* Project Header Banner */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-slate-100 text-[#22383E] border border-slate-200">
              {project.engine.toLowerCase().includes('unreal') ? 'Unreal' : 'Unity'}
            </span>
            <span className="px-3 py-1 rounded-full text-xs font-mono bg-white text-[#22383E] border border-slate-200">
              {project.genre}
            </span>
            <span className="px-3 py-1 rounded-full text-xs font-mono bg-white text-[#335C67] border border-slate-200 flex items-center gap-1.5 font-semibold">
              <span className="w-2 h-2 rounded-full bg-[#335C67]" />
              <span>{project.role}</span>
            </span>
          </div>

          <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-[#22383E] tracking-tight">
            {project.title}
          </h1>
          <p className="text-lg sm:text-xl font-mono text-[#335C67] font-medium">
            {project.subtitle}
          </p>

          <p className="text-[#22383E]/85 text-base sm:text-lg leading-relaxed pt-1">
            {project.shortDescription}
          </p>

          {/* Project duration & team size as clean plain text */}
          <div className="text-sm font-mono text-[#22383E]/80 pt-1 space-y-1">
            <p>
              Project duration: <span className="font-semibold text-[#22383E]">{project.duration}</span>
            </p>
            <p>
              Team: <span className="font-semibold text-[#22383E]">{project.teamSize}</span>
            </p>
          </div>

          {/* itch.io Callout Card */}
          {project.externalLink && (
            <div className="p-4 sm:p-5 rounded-2xl bg-[#22383E] border border-[#335C67] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-white shadow-md">
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-[#9E2A2B] flex items-center justify-center shrink-0 shadow-md">
                  <ExternalLink className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-base sm:text-lg text-white">
                    Available on itch.io
                  </h4>
                  <p className="text-xs text-white/80 font-mono">
                    Official game page with Windows/PC build download, feedback, and dev updates
                  </p>
                </div>
              </div>
              <a
                href={project.externalLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#9E2A2B] hover:bg-[#7e2223] text-white font-mono font-bold text-xs uppercase tracking-wider transition-all shadow-md hover:scale-[1.02] shrink-0"
              >
                <span>Visit on itch.io</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          )}
        </div>

        {/* ========================================================================= */}
        {/* 1. MEDIA PRINCIPALE (Video se presente, altrimenti Solo Foto) */}
        {/* ========================================================================= */}
        <section id="media-section" className="rounded-3xl overflow-hidden border-2 border-[#335C67] bg-[#22383E] shadow-xl">
          {project.videoEmbedUrl ? (
            <div className="relative aspect-video w-full bg-black group">
              {project.videoEmbedUrl.endsWith('.mp4') ||
              project.videoEmbedUrl.endsWith('.webm') ||
              project.videoEmbedUrl.endsWith('.ogg') ||
              project.videoEmbedUrl.includes('/videos/') ||
              project.videoEmbedUrl.includes('.mp4') ? (
                <video
                  ref={videoRef}
                  src={project.videoEmbedUrl}
                  poster={project.coverImage}
                  controls
                  playsInline
                  className="w-full h-full object-contain"
                >
                  Your browser does not support HTML5 video playback.
                </video>
              ) : (
                <iframe
                  src={project.videoEmbedUrl}
                  title={`${project.title} Video`}
                  className="w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              )}
            </div>
          ) : (
            <div className="relative aspect-video w-full bg-[#1A2C31] overflow-hidden">
              <img
                src={project.coverImage}
                alt={project.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          )}
        </section>

        {/* ========================================================================= */}
        {/* 2. PROJECT OVERVIEW */}
        {/* ========================================================================= */}
        <section className="space-y-4 p-6 sm:p-8 rounded-3xl bg-[#22383E] border border-[#335C67] text-white shadow-lg">
          <h2 className="font-display font-bold text-2xl text-white">
            Project Overview
          </h2>
          <p className="text-sm sm:text-base text-white/85 leading-relaxed whitespace-pre-line">
            {project.fullDescription}
          </p>

          {/* Tags list */}
          <div className="pt-4 border-t border-[#335C67] flex flex-wrap gap-2 items-center">
            <span className="text-xs font-mono text-[#FFF3B0]">Skills & topics:</span>
            {project.tags.map((tag, idx) => (
              <span
                key={idx}
                className="px-2.5 py-1 rounded-lg bg-[#1A2C31] text-white text-xs font-mono border border-[#335C67]"
              >
                {tag}
              </span>
            ))}
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 3. COSA HO FATTO NEL PROGETTO (Elenchi con foto o gif) */}
        {/* ========================================================================= */}
        <section id="cosa-ho-fatto" className="rounded-3xl bg-[#22383E] border-2 border-[#335C67] p-6 sm:p-8 md:p-10 space-y-8 shadow-lg relative overflow-hidden text-white">
          
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#335C67]/15 blur-[90px] rounded-full pointer-events-none" />

          {/* Section Banner */}
          <div className="border-b border-[#335C67] pb-4">
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-white">
              My Contributions
            </h2>
          </div>

          {/* Elenchi delle cose fatte con foto o gif */}
          <div className="space-y-8">
            {project.contributions && project.contributions.length > 0 ? (
              project.contributions.map((contrib, idx) => (
                <div 
                  key={idx}
                  className="p-6 rounded-2xl bg-[#1A2C31] border border-[#335C67] space-y-5"
                >
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#E09F3E]" />
                    <h3 className="font-display font-bold text-white text-lg sm:text-xl">
                      {contrib.category}
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                    {/* Elenco dei compiti svolti */}
                    <div className={(contrib.video || contrib.image) ? "lg:col-span-7 space-y-3" : "lg:col-span-12 space-y-3"}>
                      <div className="space-y-3 text-sm sm:text-base text-white/90">
                        {contrib.items.map((item, itemIdx) => (
                          <p key={itemIdx} className="leading-relaxed">
                            {contrib.items.length > 1 && (
                              <span className="text-[#E09F3E] font-bold mr-2">•</span>
                            )}
                            {item}
                          </p>
                        ))}
                      </div>
                    </div>

                    {/* Foto o gif/video illustrativa */}
                    {(contrib.video || contrib.image) && (
                      <div className="lg:col-span-5">
                        <ContributionMedia
                          video={contrib.video}
                          image={contrib.image}
                          alt={contrib.imageCaption || contrib.category}
                        />
                      </div>
                    )}
                  </div>

                  {/* Snippet di codice relativo alla sezione, se presente */}
                  {(contrib.codeSnippet || (contrib.codeSnippets && contrib.codeSnippets.length > 0)) && (
                    <ContributionCodeSection 
                      snippet={contrib.codeSnippet} 
                      snippets={contrib.codeSnippets} 
                    />
                  )}
                </div>
              ))
            ) : (
              <div className="grid grid-cols-1 gap-4">
                {project.codeHighlights.map((highlight, idx) => (
                  <div 
                    key={idx}
                    className="p-5 rounded-2xl bg-[#1A2C31] border border-[#335C67] space-y-2"
                  >
                    <span className="font-display font-bold text-white text-base sm:text-lg flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#E09F3E]" />
                      {highlight.title}
                    </span>
                    <p className="text-sm text-white/85 leading-relaxed pl-4 border-l-2 border-[#E09F3E]">
                      {highlight.description}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

        </section>

        {/* Challenges & Solutions or Key Takeaways */}
        {project.challengesAndSolutions && project.challengesAndSolutions.length > 0 ? (
          <section className="space-y-5 p-6 sm:p-8 rounded-3xl bg-[#22383E] border border-[#335C67] text-white shadow-lg">
            <h2 className="font-display font-bold text-2xl text-white">
              Challenges & Solutions
            </h2>
            <div className="space-y-4 pt-1">
              {project.challengesAndSolutions.map((item, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-2xl bg-[#1A2C31] border border-[#335C67] space-y-2.5"
                >
                  <h3 className="font-display font-bold text-base sm:text-lg text-[#FFF3B0]">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-base text-white/90 leading-relaxed">
                    <span className="font-mono font-semibold text-[#E09F3E]">Challenge: </span>
                    {item.challenge}
                  </p>
                  <p className="text-sm sm:text-base text-white/90 leading-relaxed">
                    <span className="font-mono font-semibold text-emerald-300">Solution: </span>
                    {item.solution}
                  </p>
                </div>
              ))}
            </div>
          </section>
        ) : project.learnings && project.learnings.length > 0 ? (
          <section className="space-y-4 p-6 sm:p-8 rounded-3xl bg-[#22383E] border border-[#335C67] text-white shadow-lg">
            <h2 className="font-display font-bold text-2xl text-white">
              Key Takeaways
            </h2>
            <ul className="space-y-3 pt-2 text-white/90 text-sm sm:text-base">
              {project.learnings.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 leading-relaxed">
                  <span className="text-[#E09F3E] font-bold text-lg leading-none mt-1 shrink-0">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {/* Bottom Pagination to Next / Prev Project */}
        <div className="pt-8 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
          {prevProject ? (
            <button
              onClick={() => onSelectProject(prevProject)}
              className="w-full sm:w-auto flex items-center gap-2 px-4 py-3 rounded-xl bg-[#22383E] hover:bg-[#1A2C31] border border-[#335C67] text-white text-xs font-mono transition-colors"
            >
              <ChevronLeft className="w-4 h-4 text-[#E09F3E]" />
              <span>Previous Project: {prevProject.title}</span>
            </button>
          ) : <div />}

          <button
            onClick={onBack}
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#335C67] hover:bg-[#22383E] text-white text-xs sm:text-sm font-semibold transition-all shadow-sm"
          >
            Back to All Projects
          </button>

          {nextProject ? (
            <button
              onClick={() => onSelectProject(nextProject)}
              className="w-full sm:w-auto flex items-center gap-2 px-4 py-3 rounded-xl bg-[#22383E] hover:bg-[#1A2C31] border border-[#335C67] text-white text-xs font-mono transition-colors"
            >
              <span>Next Project: {nextProject.title}</span>
              <ChevronRight className="w-4 h-4 text-[#E09F3E]" />
            </button>
          ) : <div />}
        </div>

      </div>
    </article>
  );
}
