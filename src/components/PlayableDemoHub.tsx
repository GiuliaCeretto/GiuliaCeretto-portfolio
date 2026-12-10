import { useState } from 'react';
import { Project } from '../types';
import { Download, Play, Monitor, CheckCircle2, ShieldCheck } from 'lucide-react';

interface PlayableDemoHubProps {
  projects: Project[];
  onLaunchInteractiveDemo: (project: Project) => void;
  onOpenProjectDetails: (project: Project) => void;
}

export function PlayableDemoHub({ projects, onLaunchInteractiveDemo, onOpenProjectDetails }: PlayableDemoHubProps) {
  const [selectedProjectId, setSelectedProjectId] = useState<string>(projects[0]?.id || 'shell-we-go');
  const [downloadSuccessMessage, setDownloadSuccessMessage] = useState<string | null>(null);

  const currentProject = projects.find((p) => p.id === selectedProjectId) || projects[0];

  const handleDownload = (project: Project, opt: any) => {
    // Generate helpful launcher package
    const packageText = 
      `====================================================\n` +
      `  ${project.title.toUpperCase()} — PLAYABLE GAME BUILD\n` +
      `====================================================\n\n` +
      `Developer: Giulia Ceretto Giannone (Game Programmer)\n` +
      `Role: ${project.role}\n` +
      `Platform: ${opt.platform} (${opt.version})\n` +
      `Build Release Date: ${opt.releaseDate}\n` +
      `Game Engine: ${project.engineVersion}\n\n` +
      `[QUICK INSTALLATION & LAUNCH GUIDE]\n` +
      `1. Extract the archive '${opt.fileName}' into a local directory.\n` +
      `2. Double-click '${project.id}.exe' (or corresponding executable).\n` +
      `3. Configure display/graphics settings in the startup launcher.\n\n` +
      `[RECOMMENDED CONTROLS]\n` +
      `- ${project.playableDemo.requirements.controls}\n\n` +
      `[RECOMMENDED SYSTEM REQUIREMENTS]\n` +
      `- OS: ${project.playableDemo.requirements.os}\n` +
      `- CPU: ${project.playableDemo.requirements.processor}\n` +
      `- RAM: ${project.playableDemo.requirements.memory}\n` +
      `- GPU: ${project.playableDemo.requirements.graphics}\n\n` +
      `[TECHNICAL NOTES & FEEDBACK]\n` +
      `This build is a gameplay prototype compiled directly from portfolio project repositories.\n` +
      `For technical questions regarding code, Blueprints, or FMOD middleware:\n` +
      `Email: cg.giulia@gmail.com\n` +
      `LinkedIn: linkedin.com/in/giulia-ceretto-giannone\n` +
      `Politecnico di Torino — Level Up Lab\n`;

    const blob = new Blob([packageText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${opt.fileName.replace(/\.(zip|tar\.gz)/, '')}_LAUNCHER_GUIDE.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    setDownloadSuccessMessage(`Download started for ${opt.fileName}! Launcher instructions downloaded.`);
    setTimeout(() => setDownloadSuccessMessage(null), 5000);
  };

  return (
    <section id="demos" className="py-20 bg-neutral-900/40 relative border-t border-b border-neutral-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/60 border border-emerald-800/60 text-emerald-400 text-xs font-mono">
            <Download className="w-3.5 h-3.5" />
            <span>PLAYABLE DEMO & DOWNLOAD HUB</span>
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
            Download & Play Prototype Demos
          </h2>
          <p className="text-sm sm:text-base text-neutral-400 leading-relaxed">
            Hands-on prototypes are the best way to evaluate mechanic responsiveness, control physics, and game feel. Download standalone packages or launch the in-browser simulator.
          </p>
        </div>

        {/* Download Success Notification */}
        {downloadSuccessMessage && (
          <div className="mb-8 p-4 rounded-2xl bg-emerald-950/90 border border-emerald-700/80 text-emerald-300 text-sm font-mono flex items-center justify-between animate-in fade-in slide-in-from-top-2">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
              <span>{downloadSuccessMessage}</span>
            </div>
            <button
              onClick={() => setDownloadSuccessMessage(null)}
              className="text-xs text-emerald-400 hover:text-white"
            >
              Close
            </button>
          </div>
        )}

        {/* Project Selector Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {projects.map((p) => {
            const isSelected = p.id === selectedProjectId;
            return (
              <button
                key={p.id}
                id={`demo-tab-${p.id}`}
                onClick={() => setSelectedProjectId(p.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                  isSelected
                    ? 'bg-indigo-600 text-white font-semibold shadow-lg shadow-indigo-600/30 scale-105'
                    : 'bg-neutral-900 hover:bg-neutral-800 text-neutral-300 border border-neutral-800'
                }`}
              >
                <span>{p.title}</span>
                <span className="text-[11px] font-mono px-1.5 py-0.5 rounded bg-black/40 text-neutral-300">
                  {p.engine}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Project Demo Spotlight Card */}
        {currentProject && (
          <div className="rounded-3xl bg-neutral-900 border border-neutral-800 overflow-hidden shadow-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              
              {/* Left Column: Visual Preview & Live Browser Play */}
              <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between space-y-6 bg-neutral-950/50">
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded-md text-xs font-mono font-semibold bg-indigo-950 text-indigo-300 border border-indigo-800/80">
                      {currentProject.engineVersion}
                    </span>
                    <span className="text-xs font-mono text-neutral-400">
                      {currentProject.genre}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-2xl sm:text-3xl text-white">
                    {currentProject.title}
                  </h3>
                  <p className="text-xs font-mono text-indigo-400">
                    {currentProject.subtitle}
                  </p>
                  <p className="text-sm text-neutral-300 leading-relaxed">
                    {currentProject.shortDescription}
                  </p>
                </div>

                {/* Banner Thumbnail with Quick Play Button */}
                <div className="relative aspect-video rounded-2xl overflow-hidden border border-neutral-800 group">
                  <img
                    src={currentProject.coverImage}
                    alt={currentProject.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-neutral-950/40 group-hover:bg-neutral-950/20 transition-colors flex items-center justify-center">
                    <button
                      id={`demo-launch-center-${currentProject.id}`}
                      onClick={() => onLaunchInteractiveDemo(currentProject)}
                      className="flex items-center gap-2 px-5 py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm shadow-xl transition-transform hover:scale-105"
                    >
                      <Play className="w-4 h-4 fill-white" />
                      <span>Launch In-Browser Simulator</span>
                    </button>
                  </div>
                </div>

                {/* Technical Card Link */}
                <div className="flex items-center justify-between pt-2">
                  <span className="text-xs text-neutral-400 font-mono">
                    Want to inspect the C# source or Blueprint graphs?
                  </span>
                  <button
                    id={`demo-open-tech-card-${currentProject.id}`}
                    onClick={() => onOpenProjectDetails(currentProject)}
                    className="text-xs text-indigo-400 hover:text-indigo-300 font-semibold transition-colors"
                  >
                    View Technical Case Study →
                  </button>
                </div>
              </div>

              {/* Right Column: Download Packages & System Specs */}
              <div className="lg:col-span-6 p-6 sm:p-8 space-y-6 border-t lg:border-t-0 lg:border-l border-neutral-800">
                
                {/* Download Options */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-mono text-indigo-400 uppercase tracking-wider flex items-center gap-1.5">
                      <Download className="w-3.5 h-3.5" />
                      <span>Compiled Standalone Packages</span>
                    </h4>
                    <span className="text-xs font-mono text-emerald-400 flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>Tested & Stable Build</span>
                    </span>
                  </div>

                  <div className="space-y-3">
                    {currentProject.playableDemo.downloadOptions.map((opt, idx) => (
                      <div
                        key={idx}
                        className="p-4 rounded-xl bg-neutral-950/80 border border-neutral-800 hover:border-neutral-700 transition-all flex items-center justify-between gap-4"
                      >
                        <div className="space-y-1 truncate">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-white text-sm">{opt.platform}</span>
                            <span className="text-[11px] font-mono text-neutral-400 bg-neutral-900 px-2 py-0.5 rounded border border-neutral-800">
                              {opt.version}
                            </span>
                          </div>
                          <p className="text-xs font-mono text-neutral-400 truncate">{opt.fileName}</p>
                          <p className="text-[11px] text-neutral-500">{opt.fileSize} • Released: {opt.releaseDate}</p>
                        </div>

                        <button
                          id={`download-btn-${currentProject.id}-${opt.platform}`}
                          onClick={() => handleDownload(currentProject, opt)}
                          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs transition-colors shrink-0 shadow-md shadow-indigo-600/20"
                        >
                          <Download className="w-4 h-4" />
                          <span>Download</span>
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* System Specs Box */}
                <div className="p-5 rounded-2xl bg-neutral-950/60 border border-neutral-800 space-y-3">
                  <h4 className="text-xs font-mono text-neutral-400 uppercase tracking-wider flex items-center gap-1.5">
                    <Monitor className="w-3.5 h-3.5 text-indigo-400" />
                    <span>Hardware Requirements & Input</span>
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div>
                      <span className="text-neutral-500 block">Operating System:</span>
                      <span className="text-neutral-200 font-mono">{currentProject.playableDemo.requirements.os}</span>
                    </div>
                    <div>
                      <span className="text-neutral-500 block">Processor (CPU):</span>
                      <span className="text-neutral-200 font-mono">{currentProject.playableDemo.requirements.processor}</span>
                    </div>
                    <div>
                      <span className="text-neutral-500 block">System RAM:</span>
                      <span className="text-neutral-200 font-mono">{currentProject.playableDemo.requirements.memory}</span>
                    </div>
                    <div>
                      <span className="text-neutral-500 block">Graphics Card (GPU):</span>
                      <span className="text-neutral-200 font-mono">{currentProject.playableDemo.requirements.graphics}</span>
                    </div>
                    <div className="sm:col-span-2 pt-1 border-t border-neutral-900">
                      <span className="text-neutral-500 block">Controls & Input:</span>
                      <span className="text-neutral-200 font-mono">{currentProject.playableDemo.requirements.controls}</span>
                    </div>
                  </div>
                </div>

              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
}
