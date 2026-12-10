import { useState, useEffect } from 'react';
import { Gamepad2, FileText, Mail, Download, Menu, X, Terminal, Linkedin, User } from 'lucide-react';
import { CV_DATA } from '../data/projectsData';
import { downloadCVPdf } from '../utils/generateCVPdf';

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
  activeSection: string;
  isDetailPageOpen?: boolean;
  onBackToHome?: () => void;
}

export function Navbar({ onNavigate, activeSection, isDetailPageOpen, onBackToHome }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'header-profile', label: 'Profile', icon: User },
    { id: 'about-cv', label: 'About Me', icon: FileText },
    { id: 'projects', label: 'Projects', icon: Gamepad2 },
    { id: 'contact', label: 'Contact', icon: Mail },
  ];

  const handleItemClick = (id: string) => {
    if (isDetailPageOpen && onBackToHome) {
      onBackToHome();
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      onNavigate(id);
    }
    setMobileMenuOpen(false);
  };

  return (
    <header
      id="navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-neutral-950/95 backdrop-blur-md border-b border-neutral-800 shadow-xl py-3'
          : 'bg-neutral-950/60 backdrop-blur-sm py-4 border-b border-neutral-800/40'
      }`}
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo & Identity */}
          <button
            id="brand-logo-btn"
            onClick={() => handleItemClick('header-profile')}
            className="flex items-center gap-3 group text-left focus:outline-none"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-600 to-violet-700 flex items-center justify-center text-white font-mono font-bold text-xs shadow-md shadow-indigo-500/20 group-hover:scale-105 transition-transform">
              GCG
            </div>
            <div>
              <span className="font-display font-bold text-sm sm:text-base text-white group-hover:text-indigo-400 transition-colors block">
                Giulia Ceretto Giannone
              </span>
              <span className="text-[11px] text-indigo-400 font-mono block">
                Game Programmer
              </span>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 bg-neutral-900/90 border border-neutral-800 rounded-full px-3 py-1 shadow-inner">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-link-${item.id}`}
                  onClick={() => handleItemClick(item.id)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono transition-all ${
                    isActive
                      ? 'bg-indigo-600 text-white font-semibold shadow'
                      : 'text-neutral-300 hover:text-white hover:bg-neutral-800'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Direct LinkedIn & Download CV PDF */}
          <div className="hidden sm:flex items-center gap-2">
            <a
              id="nav-linkedin-link"
              href={CV_DATA.personalInfo.linkedin}
              target="_blank"
              rel="noreferrer noopener"
              className="p-2 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-blue-400 hover:text-blue-300 transition-colors"
              title="Official LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>

            <button
              id="nav-download-cv-pdf"
              onClick={downloadCVPdf}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-mono font-semibold transition-all shadow-sm hover:scale-105"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download Resume</span>
            </button>
          </div>

          {/* Mobile menu trigger */}
          <button
            id="mobile-menu-trigger"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-xl bg-neutral-900 border border-neutral-800 text-neutral-300"
            aria-label="Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

        </div>

        {/* Mobile menu drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden pt-4 pb-3 border-t border-neutral-800 mt-3 space-y-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleItemClick(item.id)}
                className="w-full flex items-center gap-2 px-3 py-2 rounded-xl bg-neutral-900 text-neutral-200 text-xs font-mono text-left"
              >
                <item.icon className="w-4 h-4 text-indigo-400" />
                <span>{item.label}</span>
              </button>
            ))}

            <div className="pt-2 flex flex-col gap-2">
              <a
                href={CV_DATA.personalInfo.linkedin}
                target="_blank"
                rel="noreferrer noopener"
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-blue-950 text-blue-300 border border-blue-800 text-xs font-mono"
              >
                <Linkedin className="w-4 h-4 text-blue-400" />
                <span>LinkedIn Profile</span>
              </a>

              <button
                onClick={downloadCVPdf}
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-indigo-600 text-white text-xs font-mono font-semibold"
              >
                <Download className="w-4 h-4" />
                <span>Download Resume</span>
              </button>
            </div>
          </div>
        )}

      </div>
    </header>
  );
}
