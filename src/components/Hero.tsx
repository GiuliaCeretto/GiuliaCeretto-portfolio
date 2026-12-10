import { ArrowDown, Download, Gamepad2, FileText, Sparkles, MapPin, Mail, Linkedin, ExternalLink, Terminal, Code2, Cpu, Activity } from 'lucide-react';
import { CV_DATA } from '../data/projectsData';

interface HeroProps {
  onExploreProjects: () => void;
  onOpenDemos: () => void;
  onOpenAbout: () => void;
  onOpenCV: () => void;
  onOpenContact: () => void;
}

export function Hero({ onExploreProjects, onOpenDemos, onOpenAbout, onOpenCV, onOpenContact }: HeroProps) {
  return (
    <section id="hero" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-indigo-600/10 blur-[130px] rounded-full pointer-events-none -z-10" />
      <div className="absolute top-1/3 right-10 w-[350px] h-[350px] bg-violet-600/10 blur-[110px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Content Column */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Top Status & Affiliation Badges */}
            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-950/80 border border-indigo-800/80 text-indigo-300 text-xs font-mono">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                <span>GAMEPLAY & SYSTEMS PROGRAMMER</span>
              </div>
              <span className="px-3 py-1 rounded-full bg-neutral-900 border border-neutral-800 text-neutral-300 text-xs font-mono">
                Level Up Lab • PoliTo
              </span>
            </div>

            {/* Main Headline */}
            <div className="space-y-3">
              <p className="text-base sm:text-lg font-mono text-neutral-400">
                Hi! I'm <span className="text-white font-semibold">Giulia Ceretto Giannone</span>
              </p>
              <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-tight">
                Gameplay & Systems Programmer
              </h1>
              <p className="text-lg sm:text-xl font-normal text-neutral-300 max-w-3xl leading-relaxed">
                Developing responsive gameplay, modular architectures, and physical systems (3Cs) in <span className="text-indigo-400 font-semibold font-mono">Unreal Engine 5 (C++ & Blueprints)</span> and <span className="text-violet-400 font-semibold font-mono">Unity (C#)</span>.
              </p>
            </div>

            {/* Narrative summary */}
            <p className="text-sm sm:text-base text-neutral-400 max-w-3xl leading-relaxed">
              Bachelor's degree in <strong className="text-neutral-200">Computer Engineering</strong> and Master's candidate in <strong className="text-neutral-200">Cinema and New Media Engineering</strong> at Politecnico di Torino. Gameplay programmer in the student team <strong className="text-indigo-400">Level Up Lab</strong> and conducting corporate thesis research on 3D spatial audio accessibility (binaural HRTF) for visually impaired players.
            </p>

            {/* Technical Specs Ticker Bar */}
            <div className="p-3.5 rounded-2xl bg-neutral-900/80 border border-neutral-800/90 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-mono">
              <div className="flex items-center gap-1.5 text-neutral-300">
                <span className="text-indigo-400 font-bold">[ENGINE]</span>
                <span>Unreal Engine 5 • Unity LTS</span>
              </div>
              <div className="h-3 w-px bg-neutral-800 hidden sm:block"></div>
              <div className="flex items-center gap-1.5 text-neutral-300">
                <span className="text-violet-400 font-bold">[LANGUAGES]</span>
                <span>C++ • C# • C • HLSL</span>
              </div>
              <div className="h-3 w-px bg-neutral-800 hidden sm:block"></div>
              <div className="flex items-center gap-1.5 text-neutral-300">
                <span className="text-emerald-400 font-bold">[SYSTEMS]</span>
                <span>3Cs • Physics • FMOD • Steam Audio</span>
              </div>
            </div>

            {/* Call to Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                id="hero-explore-projects-btn"
                onClick={onExploreProjects}
                className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs sm:text-sm transition-all shadow-lg shadow-indigo-600/30 hover:scale-[1.02] active:scale-[0.98]"
              >
                <Gamepad2 className="w-4 h-4" />
                <span>Explore Projects</span>
              </button>

              <button
                id="hero-download-demos-btn"
                onClick={onOpenDemos}
                className="flex items-center gap-2 px-5 py-3.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-neutral-200 hover:text-white font-medium text-xs sm:text-sm border border-neutral-800 transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <Download className="w-4 h-4 text-emerald-400" />
                <span>Playable Demos & Downloads</span>
              </button>

              <button
                id="hero-about-btn"
                onClick={onOpenAbout}
                className="flex items-center gap-2 px-5 py-3.5 rounded-xl bg-neutral-900/70 hover:bg-neutral-800 text-neutral-300 hover:text-white font-medium text-xs sm:text-sm border border-neutral-800 transition-colors"
              >
                <Cpu className="w-4 h-4 text-indigo-400" />
                <span>Skills & About</span>
              </button>

              <button
                id="hero-cv-btn"
                onClick={onOpenCV}
                className="flex items-center gap-2 px-5 py-3.5 rounded-xl bg-neutral-900/70 hover:bg-neutral-800 text-neutral-300 hover:text-white font-medium text-xs sm:text-sm border border-neutral-800 transition-colors"
              >
                <FileText className="w-4 h-4 text-neutral-400" />
                <span>Curriculum Vitae</span>
              </button>
            </div>

            {/* Quick Location & Direct links */}
            <div className="flex flex-wrap items-center gap-6 pt-2 text-xs text-neutral-400 font-mono">
              <div className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-neutral-500" />
                <span>Collegno / Turin, Italy</span>
              </div>
              <a
                href="mailto:cg.giulia@gmail.com"
                className="flex items-center gap-1.5 hover:text-indigo-400 transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-neutral-500" />
                <span>cg.giulia@gmail.com</span>
              </a>
              <a
                href={CV_DATA.personalInfo.linkedin}
                target="_blank"
                rel="noreferrer noopener"
                className="flex items-center gap-1.5 hover:text-indigo-400 transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5 text-neutral-500" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          {/* Profile & Showcase Card Column */}
          <div className="lg:col-span-4 flex flex-col items-center">
            <div className="relative w-full max-w-sm">
              {/* Subtle tech border glow */}
              <div className="absolute -inset-0.5 bg-gradient-to-br from-indigo-500/30 to-violet-600/30 rounded-3xl blur opacity-50"></div>
              
              <div className="relative rounded-3xl bg-neutral-900 border border-neutral-800 p-6 shadow-2xl space-y-5">
                
                {/* Photo & Identity Badge */}
                <div className="relative flex flex-col items-center text-center">
                  <div className="relative w-36 h-36 rounded-2xl overflow-hidden border-2 border-indigo-500/40 shadow-inner mb-3">
                    <img
                      src="/GiuliaCeretto-portfolio/images/FotoSorridente.JPG"
                      alt="Giulia Ceretto Giannone"
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/60 via-transparent to-transparent"></div>
                  </div>
                  
                  <h3 className="font-display font-bold text-lg text-white">Giulia Ceretto Giannone</h3>
                  <p className="text-xs text-indigo-400 font-mono mt-0.5">Gameplay & Systems Programmer</p>
                  <p className="text-[11px] text-neutral-400 font-mono mt-1">Politecnico di Torino • Level Up Lab</p>
                </div>

                {/* Key Programmer Specs Grid */}
                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-neutral-800 text-center">
                  <div className="bg-neutral-950/80 rounded-xl p-2.5 border border-neutral-800/80">
                    <div className="text-xl font-bold font-mono text-indigo-400">4</div>
                    <div className="text-[11px] text-neutral-400 mt-0.5">Projects & 3Cs</div>
                  </div>
                  <div className="bg-neutral-950/80 rounded-xl p-2.5 border border-neutral-800/80">
                    <div className="text-xl font-bold font-mono text-violet-400">UE5 + Unity</div>
                    <div className="text-[11px] text-neutral-400 mt-0.5">Game Engines</div>
                  </div>
                  <div className="bg-neutral-950/80 rounded-xl p-2.5 border border-neutral-800/80">
                    <div className="text-xl font-bold font-mono text-emerald-400">FMOD + Steam</div>
                    <div className="text-[11px] text-neutral-400 mt-0.5">Spatial Audio</div>
                  </div>
                  <div className="bg-neutral-950/80 rounded-xl p-2.5 border border-neutral-800/80">
                    <div className="text-xl font-bold font-mono text-amber-400">PoliTo</div>
                    <div className="text-[11px] text-neutral-400 mt-0.5">Computer & Cinema</div>
                  </div>
                </div>

                {/* Terminal Snippet Box */}
                <div className="p-3 rounded-xl bg-neutral-950 border border-neutral-800/80 text-[11px] font-mono space-y-1 text-neutral-400">
                  <div className="flex items-center gap-1.5 text-neutral-500 pb-1 border-b border-neutral-900">
                    <Terminal className="w-3 h-3 text-indigo-400" />
                    <span>giulia_profile.json</span>
                  </div>
                  <div className="text-emerald-400">{'>'} focus: ["3Cs", "Gameplay", "Physics"]</div>
                  <div className="text-neutral-400">{'>'} status: "Available for Hire / Internship"</div>
                </div>

                {/* Quick Message CTA */}
                <button
                  id="hero-quick-contact-btn"
                  onClick={onOpenContact}
                  className="w-full py-2.5 px-4 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-neutral-200 text-xs font-mono border border-neutral-700 transition-colors flex items-center justify-center gap-2"
                >
                  <Mail className="w-3.5 h-3.5 text-indigo-400" />
                  <span>Contact Giulia</span>
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
