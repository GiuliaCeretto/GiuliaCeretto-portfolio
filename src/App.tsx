import { useState } from 'react';
import { HeaderProfile } from './components/HeaderProfile';
import { AboutCVBox } from './components/AboutCVBox';
import { ProjectsGridSection } from './components/ProjectsGridSection';
import { ProjectDetailPage } from './components/ProjectDetailPage';
import { MyContactsSection } from './components/MyContactsSection';
import { InteractivePrototypePlayer } from './components/InteractivePrototypePlayer';
import { PROJECTS_DATA } from './data/projectsData';
import { Project } from './types';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [interactiveDemoProject, setInteractiveDemoProject] = useState<Project | null>(null);

  const handleOpenProject = (project: Project) => {
    setSelectedProject(project);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToProjects = () => {
    setSelectedProject(null);
    setTimeout(() => {
      const element = document.getElementById('projects');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 50);
  };

  const handleLaunchInteractiveDemo = (project: Project) => {
    setInteractiveDemoProject(project);
  };

  return (
    <div className="min-h-screen bg-white text-[#22383E] flex flex-col font-sans selection:bg-[#335C67] selection:text-white">
      {/* Main Content Area */}
      <main className="flex-1">
        {selectedProject ? (
          /* ========================================================================= */
          /* 4. PAGINA A PARTE DEL PROGETTO (Cosa Ho Fatto Io, Dettaglio Tecnico) */
          /* ========================================================================= */
          <ProjectDetailPage
            project={selectedProject}
            onBack={handleBackToProjects}
            onSelectProject={(proj) => setSelectedProject(proj)}
            onLaunchInteractiveDemo={handleLaunchInteractiveDemo}
          />
        ) : (
          /* ========================================================================= */
          /* HOME IN ORDINE ESATTO: 1. Foto/Nome/Titolo -> 2. Info CV -> 3. Progetti -> 5. Contatti */
          /* ========================================================================= */
          <>
            {/* 1. Foto e a fianco Nome e Cognome, sotto la scritta Game Programmer */}
            <HeaderProfile />

            {/* 2. Riquadro con testo di presentazione */}
            <AboutCVBox />

            {/* 3. Sezione I Miei Progetti con un piccolo riquadro per ogni progetto */}
            <ProjectsGridSection
              projects={PROJECTS_DATA}
              onOpenProject={handleOpenProject}
              onLaunchDemo={handleLaunchInteractiveDemo}
            />

            {/* 5. Sezione I Miei Contatti con il link diretto a LinkedIn e il PDF del CV scaricabile */}
            <MyContactsSection />
          </>
        )}
      </main>

      {/* In-Browser Interactive Prototype Simulator (if launched) */}
      {interactiveDemoProject && (
        <InteractivePrototypePlayer
          project={interactiveDemoProject}
          onClose={() => setInteractiveDemoProject(null)}
        />
      )}
    </div>
  );
}
