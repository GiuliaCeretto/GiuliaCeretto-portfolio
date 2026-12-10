import { useState } from 'react';
import { 
  Code2, 
  Cpu, 
  Gamepad2, 
  Terminal, 
  Wrench, 
  GraduationCap, 
  ChevronRight,
  Headphones,
  Activity,
  Sparkles
} from 'lucide-react';

interface AboutAndSkillsProps {
  onExploreProjects: () => void;
  onOpenCV: () => void;
}

export function AboutAndSkills({ onOpenCV }: AboutAndSkillsProps) {
  const [activeTab, setActiveTab] = useState<'all' | 'languages' | 'engines' | 'audio' | 'competencies'>('all');

  const skillsCategories = [
    {
      id: 'languages',
      title: 'Programming Languages',
      icon: Code2,
      color: 'text-indigo-400',
      badgeBg: 'bg-indigo-950/60 border-indigo-800/60',
      skills: [
        { name: 'C++', level: 'Advanced', desc: 'Gameplay development & custom components in Unreal Engine 5, memory management, pointers, and algorithms' },
        { name: 'C#', level: 'Advanced', desc: 'Unity architectures, ScriptableObjects, Singletons, Event Bus, LINQ, and GC optimization' },
        { name: 'C', level: 'Intermediate', desc: 'Operating systems fundamentals, data structures, and low-level memory handling' },
        { name: 'Python', level: 'Advanced', desc: 'Automation scripting, mathematical prototyping, data pipelines, and tooling' },
        { name: 'HLSL / Shaders', level: 'Learning', desc: 'Graphics pipeline understanding, vertex/fragment shaders, and custom depth visual feedback' },
      ]
    },
    {
      id: 'engines',
      title: 'Game Engines & Frameworks',
      icon: Gamepad2,
      color: 'text-violet-400',
      badgeBg: 'bg-violet-950/60 border-violet-800/60',
      skills: [
        { name: 'Unreal Engine 5.3', level: 'Advanced', desc: 'Blueprints, C++ gameplay classes, Enhanced Input, Character Movement Component, Timelines, Niagara basics' },
        { name: 'Unity 2022 LTS', level: 'Advanced', desc: 'URP, Rigidbody2D/3D, Canvas UI, State Machines, Animation controllers, and Profiler' },
        { name: 'OpenXR & VR Toolkit', level: 'Intermediate', desc: '6-DoF VR physics interactions, hand grabbing mechanics, PD controllers, and substepping' },
        { name: 'Level Streaming', level: 'Intermediate', desc: 'Asynchronous game world loading and frame rate optimization' }
      ]
    },
    {
      id: 'audio',
      title: 'Audio Middleware & Accessibility',
      icon: Headphones,
      color: 'text-emerald-400',
      badgeBg: 'bg-emerald-950/60 border-emerald-800/60',
      skills: [
        { name: 'FMOD Studio', level: 'Advanced', desc: 'Dynamic events, physics-driven velocity parameters, mixer snapshots, and sound banks' },
        { name: 'Steam Audio (HRTF)', level: 'Advanced', desc: 'Binaural spatial audio, real-time acoustic convolution, and sound raycasting' },
        { name: 'Game Accessibility', level: 'Specialization', desc: 'Design and programming for visually impaired gamers, haptic feedback, and audio guidance' }
      ]
    },
    {
      id: 'competencies',
      title: 'Core Areas & Specializations',
      icon: Cpu,
      color: 'text-amber-400',
      badgeBg: 'bg-amber-950/60 border-amber-800/60',
      skills: [
        { name: '3Cs (Character, Camera, Controls)', level: 'Primary Focus', desc: 'Game feel, acceleration curves, dynamic camera lag, and responsive controls' },
        { name: 'Physical Locomotion Systems', level: 'Advanced', desc: 'Gliding mechanics, forward impulse vectors, surface friction, swimming, and gravity' },
        { name: 'Decoupled Software Architectures', level: 'Advanced', desc: 'Clean programming patterns preventing circular dependencies and memory leaks' },
        { name: 'Profiling & Performance', level: 'Intermediate', desc: 'CPU/GPU frametime analysis, garbage collection containment, and draw call batching' }
      ]
    },
    {
      id: 'tools',
      title: 'Tools & Production Pipeline',
      icon: Wrench,
      color: 'text-cyan-400',
      badgeBg: 'bg-cyan-950/60 border-cyan-800/60',
      skills: [
        { name: 'Git & GitHub', level: 'Advanced', desc: 'Branching strategies, pull requests, and conflict resolution in cross-disciplinary teams' },
        { name: 'Visual Studio & Rider', level: 'Advanced', desc: 'Primary IDEs with native C++ and C# debuggers for Unity and Unreal Engine' },
        { name: 'Blender & Media Suite', level: 'Intermediate', desc: '3D mesh inspection, collision hulls, DaVinci Resolve, Nuke, and After Effects' },
        { name: 'Jira & Agile Methodology', level: 'Advanced', desc: 'Sprint planning, production milestones, and task tracking across sprints (Level Up Lab)' }
      ]
    }
  ];

  const displayedCategories = activeTab === 'all' 
    ? skillsCategories 
    : skillsCategories.filter(c => c.id === activeTab);

  return (
    <section id="about" className="py-24 bg-neutral-950 border-t border-neutral-800/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-neutral-800">
          <div>
            <div className="flex items-center gap-2 text-indigo-400 text-xs font-mono mb-2">
              <Terminal className="w-4 h-4" />
              <span>PROFESSIONAL PROFILE & SKILLS MATRIX</span>
            </div>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
              About Me & Technical Skills
            </h2>
            <p className="text-neutral-400 text-sm sm:text-base mt-2 max-w-2xl leading-relaxed">
              My background merges the software engineering rigor of Computer Engineering with a passion for interactive storytelling and game feel from Cinema and New Media Engineering at Politecnico di Torino.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onOpenCV}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-neutral-200 text-xs font-mono transition-colors"
            >
              <span>View Full Resume</span>
              <ChevronRight className="w-3.5 h-3.5 text-indigo-400" />
            </button>
          </div>
        </div>

        {/* 2-Column Overview: Bio & Level Up Lab Affiliation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 my-12">
          
          {/* Left Bio Card */}
          <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl bg-neutral-900/60 border border-neutral-800 space-y-5">
            <div className="flex items-center gap-2.5 text-xs font-mono text-indigo-400 font-semibold">
              <GraduationCap className="w-4 h-4" />
              <span>ACADEMIC BACKGROUND & ENGINEERING PHILOSOPHY</span>
            </div>

            <h3 className="font-display font-bold text-2xl text-white">
              From Software Engineering to Gameplay Programming
            </h3>

            <p className="text-sm text-neutral-300 leading-relaxed">
              My journey began with a <strong className="text-white">Bachelor's Degree in Computer Engineering</strong> at Politecnico di Torino, providing me with rigorous foundations in software architectures, data structures, computational complexity, and C/C++ programming.
            </p>

            <p className="text-sm text-neutral-300 leading-relaxed">
              To blend software engineering with my passion for game development, technical art, and real-time graphics, I pursued a <strong className="text-white">Master's Degree in Cinema and New Media Engineering</strong>. Here, I dedicated my studies to gameplay programming in <strong className="text-indigo-400">Unity (C#)</strong> and <strong className="text-violet-400">Unreal Engine (Blueprints & C++)</strong>.
            </p>

            <p className="text-sm text-neutral-300 leading-relaxed">
              I believe a great gameplay programmer must not merely make systems work, but meticulously craft <strong className="text-white">game feel</strong>: input responsiveness, balanced inertia (3Cs), clear audiovisual feedback, and thoughtful accessibility for all players.
            </p>

            <div className="pt-2 flex flex-wrap gap-2 text-xs font-mono">
              <span className="px-3 py-1 rounded-md bg-neutral-950 border border-neutral-800 text-neutral-300">
                🎓 PoliTo Cinema & Media
              </span>
              <span className="px-3 py-1 rounded-md bg-neutral-950 border border-neutral-800 text-neutral-300">
                🎮 Level Up Lab Team
              </span>
              <span className="px-3 py-1 rounded-md bg-neutral-950 border border-neutral-800 text-indigo-300">
                ⚡ Gameplay & 3Cs Focus
              </span>
            </div>
          </div>

          {/* Right Highlight: Level Up Lab & Thesis Card */}
          <div className="lg:col-span-5 space-y-6 flex flex-col justify-between">
            
            {/* Level Up Lab Banner */}
            <div className="p-6 rounded-2xl bg-gradient-to-br from-indigo-950/40 via-neutral-900 to-neutral-900 border border-indigo-800/40 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-indigo-300 font-bold flex items-center gap-1.5">
                  <Activity className="w-3.5 h-3.5 text-indigo-400" />
                  <span>OFFICIAL STUDENT TEAM</span>
                </span>
                <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-indigo-950 text-indigo-200 border border-indigo-800">
                  Level Up Lab
                </span>
              </div>
              <h4 className="font-display font-bold text-lg text-white">
                Gameplay Programmer in Level Up Lab
              </h4>
              <p className="text-xs text-neutral-300 leading-relaxed">
                In the university game development team, I collaborated across end-to-end production pipelines for 3D Unreal Engine 5 projects (such as <strong className="text-white">RayRunaway</strong>), developing gliding movement physics, Timeline-based sprint acceleration, and FMOD Studio audio middleware integration alongside programmers, artists, and sound designers.
              </p>
            </div>

            {/* Corporate Master Thesis Banner */}
            <div className="p-6 rounded-2xl bg-gradient-to-br from-emerald-950/40 via-neutral-900 to-neutral-900 border border-emerald-800/40 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-emerald-300 font-bold flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                  <span>MASTER'S RESEARCH THESIS</span>
                </span>
                <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-emerald-950 text-emerald-200 border border-emerald-800">
                  Industry Research
                </span>
              </div>
              <h4 className="font-display font-bold text-lg text-white">
                Video Game Accessibility for Visually Impaired Players
              </h4>
              <p className="text-xs text-neutral-300 leading-relaxed">
                Developing a 3D software prototype in Unity and C# navigated entirely through spatialized acoustic echolocation (Steam Audio HRTF) and progressive haptic feedback, designed to allow visually impaired gamers to explore complex spatial environments without graphical visuals.
              </p>
            </div>

          </div>

        </div>

        {/* Skills Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-8">
          <span className="text-xs font-mono text-neutral-500 uppercase tracking-wider mr-2">Filter Skills:</span>
          {[
            { id: 'all', label: 'All Skills' },
            { id: 'languages', label: 'Languages' },
            { id: 'engines', label: 'Game Engines' },
            { id: 'audio', label: 'Audio & Accessibility' },
            { id: 'competencies', label: 'Core Areas (3Cs / Physics)' },
            { id: 'tools', label: 'Tools & Pipeline' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono transition-all ${
                activeTab === tab.id
                  ? 'bg-indigo-600 text-white font-semibold shadow-md shadow-indigo-600/30'
                  : 'bg-neutral-900 hover:bg-neutral-800 text-neutral-400 hover:text-neutral-200 border border-neutral-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Skills Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayedCategories.map((cat) => {
            const IconComponent = cat.icon;
            return (
              <div
                key={cat.id}
                className="p-6 rounded-2xl bg-neutral-900/80 border border-neutral-800 hover:border-neutral-700 transition-all flex flex-col justify-between space-y-4"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className={`p-2 rounded-xl bg-neutral-950 border border-neutral-800 ${cat.color}`}>
                        <IconComponent className="w-5 h-5" />
                      </div>
                      <h4 className="font-display font-bold text-white text-base">
                        {cat.title}
                      </h4>
                    </div>
                  </div>

                  <div className="space-y-3 pt-2">
                    {cat.skills.map((skill, sIdx) => (
                      <div key={sIdx} className="p-3 rounded-xl bg-neutral-950/70 border border-neutral-800/80 space-y-1">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-bold text-white font-mono">{skill.name}</span>
                          <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-neutral-900 text-indigo-300 border border-neutral-800">
                            {skill.level}
                          </span>
                        </div>
                        <p className="text-[11px] text-neutral-400 leading-relaxed">
                          {skill.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
