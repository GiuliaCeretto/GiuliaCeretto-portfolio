import { useState } from 'react';
import { Project } from '../types';
import { ProjectCard } from './ProjectCard';
import { Sparkles, Filter, LayoutList, LayoutGrid } from 'lucide-react';

interface ProjectsOverviewProps {
  projects: Project[];
  onOpenProjectDetails: (project: Project) => void;
  onPlayDemo: (project: Project) => void;
}

export function ProjectsOverview({ projects, onOpenProjectDetails, onPlayDemo }: ProjectsOverviewProps) {
  const [selectedFilter, setSelectedFilter] = useState<string>('all');
  const [viewMode, setViewMode] = useState<'caseStudy' | 'grid'>('caseStudy');

  const filterTabs = [
    { id: 'all', label: 'All Projects (4)' },
    { id: 'unreal', label: 'Unreal Engine 5 (2)' },
    { id: 'unity', label: 'Unity Engine (2)' },
    { id: 'accessibility', label: 'Accessibility & Audio' },
    { id: 'vr', label: 'VR & 3D Physics' }
  ];

  const filteredProjects = projects.filter((project) => {
    if (selectedFilter === 'all') return true;
    if (selectedFilter === 'unity') return project.engine === 'Unity';
    if (selectedFilter === 'unreal') return project.engine === 'Unreal Engine';
    if (selectedFilter === 'accessibility') return project.tags.includes('Accessibility') || project.tags.includes('FMOD Studio');
    if (selectedFilter === 'vr') return project.tags.includes('Virtual Reality') || project.tags.includes('VR Development');
    return true;
  });

  return (
    <section id="projects" className="py-24 bg-neutral-950/70 relative border-t border-neutral-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-neutral-800">
          <div>
            <div className="flex items-center gap-2 text-indigo-400 text-xs font-mono mb-2">
              <Sparkles className="w-4 h-4" />
              <span>CASE STUDIES & GAMEPLAY PROGRAMMING</span>
            </div>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
              Projects & Gameplay Systems
            </h2>
            <p className="text-neutral-400 text-sm sm:text-base mt-2 max-w-2xl leading-relaxed">
              In-depth breakdown of systems developed across Unreal Engine 5 and Unity: movement mechanics (3Cs), dynamic stamina and oxygen state management, FMOD integration, and spatial audio accessibility.
            </p>
          </div>

          {/* View Mode Toggle & Status */}
          <div className="flex items-center gap-3">
            <div className="flex items-center p-1 rounded-xl bg-neutral-900 border border-neutral-800 text-xs font-mono">
              <button
                id="view-mode-casestudy"
                onClick={() => setViewMode('caseStudy')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-colors ${
                  viewMode === 'caseStudy'
                    ? 'bg-indigo-600 text-white font-semibold shadow'
                    : 'text-neutral-400 hover:text-white'
                }`}
                title="Detailed Case Studies View"
              >
                <LayoutList className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Case Studies</span>
              </button>
              <button
                id="view-mode-grid"
                onClick={() => setViewMode('grid')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-colors ${
                  viewMode === 'grid'
                    ? 'bg-indigo-600 text-white font-semibold shadow'
                    : 'text-neutral-400 hover:text-white'
                }`}
                title="Compact Grid View"
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Grid</span>
              </button>
            </div>
          </div>
        </div>

        {/* Filter Controls */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-8">
          <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0">
            <Filter className="w-4 h-4 text-neutral-400 mr-1 shrink-0" />
            <div className="flex flex-wrap gap-2">
              {filterTabs.map((tab) => {
                const isActive = selectedFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    id={`filter-tab-${tab.id}`}
                    onClick={() => setSelectedFilter(tab.id)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-mono transition-all whitespace-nowrap ${
                      isActive
                        ? 'bg-indigo-600 text-white font-semibold shadow-md shadow-indigo-600/30'
                        : 'bg-neutral-900 hover:bg-neutral-800 text-neutral-400 hover:text-neutral-200 border border-neutral-800'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
          <span className="text-xs font-mono text-neutral-500 shrink-0">
            {filteredProjects.length} {filteredProjects.length === 1 ? 'project' : 'projects'}
          </span>
        </div>

        {/* Projects Render: Case Study Stack or Grid */}
        {viewMode === 'caseStudy' ? (
          <div className="space-y-12">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                viewMode="caseStudy"
                onOpenDetails={onOpenProjectDetails}
                onPlayDemo={onPlayDemo}
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                viewMode="grid"
                onOpenDetails={onOpenProjectDetails}
                onPlayDemo={onPlayDemo}
              />
            ))}
          </div>
        )}

        {filteredProjects.length === 0 && (
          <div className="text-center py-16 bg-neutral-900/40 rounded-2xl border border-neutral-800">
            <p className="text-neutral-400 text-sm">No projects match the selected filter.</p>
            <button
              onClick={() => setSelectedFilter('all')}
              className="mt-3 px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-medium"
            >
              Show all projects
            </button>
          </div>
        )}

      </div>
    </section>
  );
}
