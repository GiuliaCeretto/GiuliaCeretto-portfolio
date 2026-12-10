import { ArrowUp, Code2, Linkedin, Mail, Download } from 'lucide-react';
import { CV_DATA } from '../data/projectsData';
import { downloadCVPdf } from '../utils/generateCVPdf';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-neutral-950 border-t border-neutral-800/80 py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-bold">
              <Code2 className="w-4 h-4" />
            </div>
            <div>
              <span className="font-display font-bold text-white text-base">
                Giulia Ceretto Giannone
              </span>
              <p className="text-xs text-neutral-400 font-mono">
                Game Programmer • Level Up Lab • Politecnico di Torino
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs text-neutral-400 font-mono">
            <button
              onClick={() => onNavigate('header-profile')}
              className="hover:text-indigo-400 transition-colors"
            >
              Profile
            </button>
            <button
              onClick={() => onNavigate('about-cv')}
              className="hover:text-indigo-400 transition-colors"
            >
              About Me
            </button>
            <button
              onClick={() => onNavigate('projects')}
              className="hover:text-indigo-400 transition-colors"
            >
              Projects
            </button>
            <button
              onClick={() => onNavigate('contact')}
              className="hover:text-indigo-400 transition-colors"
            >
              Contact
            </button>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={CV_DATA.personalInfo.linkedin}
              target="_blank"
              rel="noreferrer noopener"
              className="p-2 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-blue-400 border border-neutral-800 transition-colors"
              title="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>

            <button
              onClick={downloadCVPdf}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-mono font-semibold transition-all shadow-sm"
              title="Download Resume in PDF"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download Resume</span>
            </button>

            <button
              onClick={scrollToTop}
              className="p-2 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-neutral-400 hover:text-white border border-neutral-800 transition-colors"
              title="Back to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>

        </div>

        <div className="mt-8 pt-8 border-t border-neutral-900 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-neutral-500 font-mono">
          <p>© {new Date().getFullYear()} Giulia Ceretto Giannone. Game Programmer Portfolio.</p>
          <p>Politecnico di Torino — Unity & Unreal Engine 5</p>
        </div>
      </div>
    </footer>
  );
}
