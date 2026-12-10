import { useState, useEffect } from 'react';
import { 
  X, 
  Play, 
  Pause, 
  Download, 
  Code, 
  Cpu, 
  CheckCircle2, 
  Layers, 
  Clock, 
  Users, 
  BookOpen, 
  ExternalLink, 
  Terminal, 
  Maximize2,
  Volume2,
  VolumeX,
  Sparkles,
  ChevronRight
} from 'lucide-react';
import { Project } from '../types';

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
  onLaunchInteractiveDemo: (project: Project) => void;
}

export function ProjectDetailModal({ project, onClose, onLaunchInteractiveDemo }: ProjectDetailModalProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'code' | 'architecture' | 'learnings' | 'demo'>('overview');
  const [activeCodeIndex, setActiveCodeIndex] = useState(0);
  
  // Video player simulation state
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(15);
  const [isMuted, setIsMuted] = useState(false);
  const [activeTimestampIndex, setActiveTimestampIndex] = useState(0);

  useEffect(() => {
    // Reset states when opening a new project
    if (project) {
      setActiveTab('overview');
      setActiveCodeIndex(0);
      setIsPlaying(false);
      setCurrentTime(10);
      setActiveTimestampIndex(0);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }

    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [project]);

  // Video playback ticker simulation
  useEffect(() => {
    let interval: any;
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentTime((prev) => {
          if (prev >= 170) return 0;
          return prev + 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  if (!project) return null;

  const formatSeconds = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const remainder = sec % 60;
    return `${mins.toString().padStart(2, '0')}:${remainder.toString().padStart(2, '0')}`;
  };

  const handleTimestampClick = (index: number, timeStr: string) => {
    const parts = timeStr.split(':');
    const seconds = parseInt(parts[0], 10) * 60 + parseInt(parts[1], 10);
    setCurrentTime(seconds);
    setActiveTimestampIndex(index);
    setIsPlaying(true);
  };

  const currentCode = project.codeHighlights[activeCodeIndex] || project.codeHighlights[0];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 bg-black/80 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200">
      <div 
        id="project-detail-modal"
        className="relative w-full max-w-5xl bg-neutral-900 border border-neutral-800 rounded-2xl md:rounded-3xl shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Header */}
        <div className="sticky top-0 z-20 flex items-center justify-between px-6 py-4 bg-neutral-900/95 backdrop-blur-md border-b border-neutral-800">
          <div className="flex items-center gap-3 truncate">
            <span className={`px-2.5 py-1 rounded-md text-xs font-mono font-semibold ${
              project.engine === 'Unity' ? 'bg-neutral-800 text-neutral-200' : 'bg-indigo-950 text-indigo-300 border border-indigo-800/60'
            }`}>
              {project.engine}
            </span>
            <h2 className="font-display font-bold text-xl sm:text-2xl text-white truncate">
              {project.title}
            </h2>
            <span className="text-xs text-neutral-400 font-mono hidden md:inline truncate">
              — {project.subtitle}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              id="modal-quick-play-btn"
              onClick={() => onLaunchInteractiveDemo(project)}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-medium transition-colors shadow-sm"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>Launch Prototype</span>
            </button>
            <button
              id="modal-close-btn"
              onClick={onClose}
              className="p-2 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-neutral-400 hover:text-white transition-colors"
              aria-label="Close window"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Container */}
        <div className="flex-1 overflow-y-auto p-6 space-y-8">
          
          {/* Top Video & Gallery Showcase Section */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            
            {/* Interactive Gameplay Video / Player Simulator */}
            <div className="lg:col-span-8 space-y-3">
              <div className="relative aspect-video rounded-2xl overflow-hidden bg-black border border-neutral-800 shadow-xl group">
                {project.videoEmbedUrl ? (
                  project.videoEmbedUrl.endsWith('.mp4') ||
                  project.videoEmbedUrl.endsWith('.webm') ||
                  project.videoEmbedUrl.includes('SWG_') ? (
                    <video
                      src={project.videoEmbedUrl}
                      poster={project.coverImage}
                      autoPlay={Boolean(project.videoIsGif || project.videoLoop || isPlaying)}
                      loop={Boolean(project.videoIsGif || project.videoLoop)}
                      muted={isMuted || Boolean(project.videoIsGif)}
                      playsInline
                      controls
                      className="w-full h-full object-contain"
                    />
                  ) : (
                    <iframe
                      src={project.videoEmbedUrl}
                      title={project.title}
                      className="w-full h-full border-0"
                      allowFullScreen
                    />
                  )
                ) : (
                  <img
                    src={project.coverImage}
                    alt={project.title}
                    className={`w-full h-full object-cover transition-opacity duration-300 ${isPlaying ? 'brightness-105' : 'brightness-75'}`}
                    referrerPolicy="no-referrer"
                  />
                )}

                {/* Video Playback Watermark & Overlay */}
                <div className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1 rounded-full bg-black/70 backdrop-blur-md text-xs font-mono text-white border border-white/10">
                  <span className={`w-2 h-2 rounded-full ${isPlaying ? 'bg-red-500 animate-pulse' : 'bg-neutral-400'}`}></span>
                  <span>{isPlaying ? 'PLAYING GAMEPLAY REPLAY' : 'GAMEPLAY PREVIEW'}</span>
                </div>

                {/* Center Play/Pause button */}
                <button
                  id="modal-video-toggle"
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="absolute inset-0 m-auto w-16 h-16 rounded-full bg-indigo-600/90 hover:bg-indigo-500 text-white flex items-center justify-center backdrop-blur-sm transition-transform hover:scale-110 active:scale-95 shadow-2xl z-10"
                  aria-label={isPlaying ? "Pause gameplay" : "Play gameplay"}
                >
                  {isPlaying ? <Pause className="w-7 h-7 fill-white" /> : <Play className="w-7 h-7 fill-white ml-1" />}
                </button>

                {/* Current timestamp info banner */}
                {project.gameplayVideo.timestamps && project.gameplayVideo.timestamps.length > 0 && (
                  <div className="absolute bottom-12 left-4 right-4 p-3 rounded-xl bg-neutral-950/85 backdrop-blur-md border border-neutral-800 text-xs text-neutral-200 font-mono flex items-center justify-between">
                    <div className="flex items-center gap-2 truncate">
                      <Sparkles className="w-4 h-4 text-indigo-400 shrink-0" />
                      <span className="font-semibold text-white">
                        {project.gameplayVideo.timestamps[activeTimestampIndex]?.label || 'Gameplay in azione'}:
                      </span>
                      <span className="text-neutral-400 truncate hidden sm:inline">
                        {project.gameplayVideo.timestamps[activeTimestampIndex]?.description}
                      </span>
                    </div>
                    <span className="text-indigo-400 font-mono shrink-0 ml-2">
                      {formatSeconds(currentTime)} / {project.gameplayVideo.duration}
                    </span>
                  </div>
                )}

                {/* Video Control Bar */}
                <div className="absolute bottom-0 left-0 right-0 h-10 bg-gradient-to-t from-black/90 via-black/60 to-transparent px-4 flex items-center gap-3">
                  <button
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="text-white hover:text-indigo-400 transition-colors"
                  >
                    {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  </button>
                  <div className="flex-1 h-1.5 bg-neutral-800 rounded-full overflow-hidden cursor-pointer">
                    <div 
                      className="h-full bg-indigo-500 rounded-full transition-all duration-300"
                      style={{ width: `${Math.min(100, (currentTime / 180) * 100)}%` }}
                    />
                  </div>
                  <button
                    onClick={() => setIsMuted(!isMuted)}
                    className="text-neutral-400 hover:text-white transition-colors"
                  >
                    {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Timestamp Chapters */}
              {project.gameplayVideo.timestamps && project.gameplayVideo.timestamps.length > 0 && (
                <div className="space-y-1.5">
                  <div className="text-xs font-mono text-neutral-400 uppercase tracking-wider flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-indigo-400" />
                    <span>Capitoli Gameplay & Meccaniche di Codice:</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {project.gameplayVideo.timestamps.map((ts, idx) => (
                      <button
                        key={idx}
                        id={`timestamp-btn-${idx}`}
                        onClick={() => handleTimestampClick(idx, ts.time)}
                        className={`text-left p-2.5 rounded-xl border transition-all flex items-start gap-2.5 ${
                          activeTimestampIndex === idx
                            ? 'bg-indigo-950/70 border-indigo-700/80 text-white'
                            : 'bg-neutral-950/60 border-neutral-800 text-neutral-400 hover:text-neutral-200 hover:border-neutral-700'
                        }`}
                      >
                        <span className="font-mono text-xs font-bold text-indigo-400 px-1.5 py-0.5 rounded bg-indigo-950 border border-indigo-900 shrink-0">
                          {ts.time}
                        </span>
                        <div className="truncate">
                          <div className="text-xs font-semibold text-neutral-200 truncate">{ts.label}</div>
                          <div className="text-[11px] text-neutral-400 truncate">{ts.description}</div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Quick Meta Card & Play Prototype Action */}
            <div className="lg:col-span-4 space-y-4">
              <div className="p-5 rounded-2xl bg-neutral-950/80 border border-neutral-800 space-y-4">
                <h4 className="text-xs font-mono text-indigo-400 uppercase tracking-wider">Production Specs</h4>
                
                <div className="space-y-3 text-xs">
                  <div>
                    <span className="text-neutral-500 block">Role:</span>
                    <span className="font-medium text-neutral-200 font-mono">{project.role}</span>
                  </div>
                  <div>
                    <span className="text-neutral-500 block">Team:</span>
                    <span className="text-neutral-200">{project.teamSize}</span>
                  </div>
                  <div>
                    <span className="text-neutral-500 block">Timeline:</span>
                    <span className="text-neutral-200">{project.duration}</span>
                  </div>
                  <div>
                    <span className="text-neutral-500 block">Academic Context:</span>
                    <span className="text-neutral-200">{project.context}</span>
                  </div>
                  <div>
                    <span className="text-neutral-500 block">Engine & Version:</span>
                    <span className="font-mono text-indigo-300 font-semibold">{project.engineVersion}</span>
                  </div>
                </div>

                {/* Interactive Demo CTA */}
                <div className="pt-2 border-t border-neutral-800 space-y-2">
                  <button
                    id="modal-launch-demo-btn"
                    onClick={() => onLaunchInteractiveDemo(project)}
                    className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs transition-all shadow-lg shadow-emerald-600/20"
                  >
                    <Play className="w-4 h-4 fill-white" />
                    <span>Test Prototype in Browser</span>
                  </button>
                  <button
                    id="modal-download-jump-btn"
                    onClick={() => setActiveTab('demo')}
                    className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-neutral-200 text-xs font-medium border border-neutral-700 transition-colors"
                  >
                    <Download className="w-3.5 h-3.5 text-indigo-400" />
                    <span>Download Build Windows / Mac</span>
                  </button>
                </div>
              </div>
            </div>

          </div>

          {/* Navigation Tabs */}
          <div className="border-b border-neutral-800 flex flex-wrap gap-2 pt-2">
            {[
              { id: 'overview', label: 'Overview & Role', icon: BookOpen },
              { id: 'code', label: 'Code & Blueprint Highlights', icon: Code },
              { id: 'architecture', label: 'Architecture & Solutions', icon: Cpu },
              { id: 'learnings', label: 'What I Learned', icon: CheckCircle2 },
              { id: 'demo', label: 'Download Demo & Specs', icon: Download },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  id={`tab-btn-${tab.id}`}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center gap-2 px-4 py-3 rounded-t-xl text-xs sm:text-sm font-medium transition-all border-b-2 ${
                    isActive
                      ? 'border-indigo-500 text-white bg-neutral-800/60 font-semibold'
                      : 'border-transparent text-neutral-400 hover:text-neutral-200 hover:bg-neutral-800/30'
                  }`}
                >
                  <Icon className="w-4 h-4 text-indigo-400" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Tab 1: Overview */}
          {activeTab === 'overview' && (
            <div className="space-y-6 animate-in fade-in duration-150">
              <div className="space-y-3">
                <h3 className="font-display font-bold text-xl text-white">Full Synopsis & Description</h3>
                <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
                  {project.fullDescription}
                </p>
              </div>

              {/* Tech Stack breakdown */}
              <div className="space-y-3 pt-4 border-t border-neutral-800">
                <h4 className="text-xs font-mono text-indigo-400 uppercase tracking-wider">Detailed Tech Stack</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {project.techStack.map((group, idx) => (
                    <div key={idx} className="p-4 rounded-xl bg-neutral-950/70 border border-neutral-800 space-y-2">
                      <div className="text-xs font-semibold text-neutral-200 font-mono flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-indigo-500"></span>
                        <span>{group.category}</span>
                      </div>
                      <ul className="text-xs text-neutral-400 space-y-1 pl-3">
                        {group.items.map((item, i) => (
                          <li key={i} className="list-disc">{item}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Tab 2: Code & Blueprint Highlights */}
          {activeTab === 'code' && (
            <div className="space-y-6 animate-in fade-in duration-150">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h3 className="font-display font-bold text-xl text-white">Source Code & Logic Graphs</h3>
                  <p className="text-xs text-neutral-400 font-mono">
                    Real programming excerpts from project presentation and development.
                  </p>
                </div>

                {/* Sub-selector for code snippets */}
                <div className="flex items-center gap-2">
                  {project.codeHighlights.map((hl, idx) => (
                    <button
                      key={idx}
                      id={`code-highlight-tab-${idx}`}
                      onClick={() => setActiveCodeIndex(idx)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
                        activeCodeIndex === idx
                          ? 'bg-indigo-600 text-white font-semibold'
                          : 'bg-neutral-800 text-neutral-400 hover:text-white'
                      }`}
                    >
                      {hl.language === 'blueprint' ? 'BP Graph' : hl.language.toUpperCase()} #{idx + 1}
                    </button>
                  ))}
                </div>
              </div>

              {/* Active Code Box */}
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-neutral-950/90 border border-neutral-800 space-y-2">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-semibold text-white font-mono">{currentCode.title}</h4>
                    <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-neutral-800 text-indigo-300">
                      {currentCode.language === 'blueprint' ? 'Unreal Blueprint Graph' : currentCode.language === 'csharp' ? 'C# MonoBehaviour' : 'C++ System'}
                    </span>
                  </div>
                  <p className="text-xs text-neutral-300 leading-relaxed">
                    {currentCode.description}
                  </p>
                </div>

                {/* Code Pre Container */}
                <div className="relative rounded-2xl overflow-hidden bg-neutral-950 border border-neutral-800 shadow-inner">
                  <div className="flex items-center justify-between px-4 py-2 bg-neutral-900/90 border-b border-neutral-800 text-xs font-mono text-neutral-400">
                    <span>{currentCode.title.split('(')[1]?.replace(')', '') || currentCode.title}</span>
                    <span className="text-[11px] text-neutral-500">Original format from portfolio documentation</span>
                  </div>
                  <pre className="p-4 md:p-6 overflow-x-auto text-xs sm:text-sm font-mono text-neutral-200 leading-relaxed whitespace-pre font-normal bg-neutral-950/90">
                    <code>{currentCode.codeOrGraph}</code>
                  </pre>
                </div>

                {/* Key Concepts List */}
                <div className="p-4 rounded-xl bg-neutral-950/60 border border-neutral-800/80 space-y-2">
                  <div className="text-xs font-mono text-indigo-400 uppercase tracking-wider flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Applied Architectural Principles:</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {currentCode.keyConcepts.map((concept, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs text-neutral-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        <span>{concept}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Tab 3: Architecture Highlights */}
          {activeTab === 'architecture' && (
            <div className="space-y-6 animate-in fade-in duration-150">
              <div>
                <h3 className="font-display font-bold text-xl text-white">Software Architecture & Overcome Challenges</h3>
                <p className="text-xs text-neutral-400 font-mono mt-1">
                  Design patterns, computational optimizations, and frame rate management.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {project.architectureHighlights.map((arch, idx) => (
                  <div key={idx} className="p-5 rounded-2xl bg-neutral-950/80 border border-neutral-800 space-y-2">
                    <div className="flex items-center gap-2 text-sm font-bold text-white font-mono">
                      <Cpu className="w-4 h-4 text-indigo-400 shrink-0" />
                      <span>{arch.title}</span>
                    </div>
                    <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                      {arch.explanation}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tab 4: What I Learned */}
          {activeTab === 'learnings' && (
            <div className="space-y-6 animate-in fade-in duration-150">
              <div>
                <h3 className="font-display font-bold text-xl text-white">Key Learnings & Takeaways</h3>
                <p className="text-xs text-neutral-400 font-mono mt-1">
                  Technical milestones, team collaboration skills, and methodological growth gained during development.
                </p>
              </div>

              <div className="space-y-3">
                {project.learnings.map((learning, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-neutral-950/70 border border-neutral-800/90 flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-indigo-950 border border-indigo-800 flex items-center justify-center shrink-0 mt-0.5 text-indigo-300 text-xs font-mono font-bold">
                      {idx + 1}
                    </div>
                    <p className="text-xs sm:text-sm text-neutral-200 leading-relaxed">
                      {learning}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tab 5: Download & Requirements */}
          {activeTab === 'demo' && (
            <div className="space-y-6 animate-in fade-in duration-150">
              <div>
                <h3 className="font-display font-bold text-xl text-white">Download Playable Demos & Guide</h3>
                <p className="text-xs text-neutral-400 font-mono mt-1">
                  Download compressed standalone packages for Windows, macOS, or Linux, or launch the in-browser simulator.
                </p>
              </div>

              {/* In-Browser Demo Banner */}
              <div className="p-5 rounded-2xl bg-gradient-to-r from-emerald-950/70 via-neutral-950 to-neutral-950 border border-emerald-800/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 text-emerald-400 text-xs font-mono font-bold">
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>IN-BROWSER INTERACTIVE SIMULATOR</span>
                  </div>
                  <h4 className="font-display font-bold text-lg text-white mt-1">Test the mechanics instantly</h4>
                  <p className="text-xs text-neutral-300 mt-1 max-w-xl">
                    {project.playableDemo.demoInstructions}
                  </p>
                </div>
                <button
                  id="modal-play-interactive-tab-btn"
                  onClick={() => onLaunchInteractiveDemo(project)}
                  className="px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs transition-colors shrink-0 shadow-lg shadow-emerald-600/30 flex items-center justify-center gap-2"
                >
                  <Play className="w-4 h-4 fill-white" />
                  <span>Launch in Browser</span>
                </button>
              </div>

              {/* Downloadable Package Cards */}
              <div className="space-y-3">
                <h4 className="text-xs font-mono text-neutral-400 uppercase tracking-wider">Installation Files & Standalone Builds</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {project.playableDemo.downloadOptions.map((opt, idx) => (
                    <div key={idx} className="p-4 rounded-xl bg-neutral-950 border border-neutral-800 flex flex-col justify-between space-y-3">
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-white text-sm">{opt.platform} Build</span>
                          <span className="text-[11px] font-mono text-indigo-400 bg-indigo-950/80 px-2 py-0.5 rounded border border-indigo-900">
                            {opt.version}
                          </span>
                        </div>
                        <p className="text-xs font-mono text-neutral-400 mt-1">{opt.fileName}</p>
                        <p className="text-[11px] text-neutral-500 mt-0.5">Size: {opt.fileSize} • {opt.releaseDate}</p>
                      </div>

                      <a
                        href={opt.downloadUrl}
                        download={opt.fileName}
                        onClick={(e) => {
                          e.preventDefault();
                          const blob = new Blob([
                            `=== ${project.title} - ${opt.platform} Demo Build ===\n` +
                            `Version: ${opt.version}\n` +
                            `Developed by: Giulia Ceretto Giannone (Game Programmer)\n` +
                            `Context: ${project.context}\n\n` +
                            `LAUNCH INSTRUCTIONS:\n` +
                            `1. Extract the ZIP archive\n` +
                            `2. Launch the game executable (${project.id}.exe / .app / .x86_64)\n` +
                            `3. Controls: ${project.playableDemo.requirements.controls}\n\n` +
                            `Release notes:\n` +
                            `- Build compiled from ${project.engineVersion} sources\n` +
                            `- Includes game assets, compiled shaders, and systems by ${project.role}\n\n` +
                            `Contact: cg.giulia@gmail.com | LinkedIn: linkedin.com/in/giulia-ceretto-giannone\n`
                          ], { type: 'text/plain;charset=utf-8' });
                          const url = URL.createObjectURL(blob);
                          const a = document.createElement('a');
                          a.href = url;
                          a.download = `${opt.fileName.replace('.zip', '')}_README_And_Launcher.txt`;
                          document.body.appendChild(a);
                          a.click();
                          document.body.removeChild(a);
                          URL.revokeObjectURL(url);
                        }}
                        className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium transition-colors"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Download {opt.fileSize}</span>
                      </a>
                    </div>
                  ))}
                </div>
              </div>

              {/* System Requirements Specs */}
              <div className="p-4 rounded-xl bg-neutral-950/70 border border-neutral-800 space-y-2">
                <h4 className="text-xs font-mono text-neutral-400 uppercase tracking-wider">Recommended System Requirements</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 text-xs">
                  <div>
                    <span className="text-neutral-500 block">Operating System:</span>
                    <span className="text-neutral-200 font-mono">{project.playableDemo.requirements.os}</span>
                  </div>
                  <div>
                    <span className="text-neutral-500 block">Processor (CPU):</span>
                    <span className="text-neutral-200 font-mono">{project.playableDemo.requirements.processor}</span>
                  </div>
                  <div>
                    <span className="text-neutral-500 block">RAM Memory:</span>
                    <span className="text-neutral-200 font-mono">{project.playableDemo.requirements.memory}</span>
                  </div>
                  <div>
                    <span className="text-neutral-500 block">Graphics Card (GPU):</span>
                    <span className="text-neutral-200 font-mono">{project.playableDemo.requirements.graphics}</span>
                  </div>
                  <div className="sm:col-span-2">
                    <span className="text-neutral-500 block">Input Devices:</span>
                    <span className="text-neutral-200 font-mono">{project.playableDemo.requirements.controls}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3 bg-neutral-950 border-t border-neutral-800 flex items-center justify-between text-xs text-neutral-400 font-mono">
          <span>{project.title} • {project.engineVersion}</span>
          <button
            onClick={onClose}
            className="hover:text-white transition-colors"
          >
            Press ESC or click to close
          </button>
        </div>
      </div>
    </div>
  );
}
