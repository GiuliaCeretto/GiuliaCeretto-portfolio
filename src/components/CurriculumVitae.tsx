import { useState } from 'react';
import { CV_DATA } from '../data/projectsData';
import { 
  GraduationCap, 
  Briefcase, 
  Code, 
  Languages, 
  Download, 
  ExternalLink, 
  Award, 
  CheckCircle2, 
  Sparkles, 
  Printer, 
  FileText,
  MapPin,
  Mail,
  Linkedin,
  Phone
} from 'lucide-react';

export function CurriculumVitae() {
  const [downloadNotice, setDownloadNotice] = useState(false);

  const handlePrintOrDownload = () => {
    window.print();
    setDownloadNotice(true);
    setTimeout(() => setDownloadNotice(false), 4000);
  };

  return (
    <section id="cv" className="py-20 bg-neutral-950 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-neutral-800">
          <div>
            <div className="flex items-center gap-2 text-indigo-400 text-xs font-mono mb-2">
              <FileText className="w-4 h-4" />
              <span>PROFESSIONAL RESUME</span>
            </div>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
              Curriculum Vitae & Skills
            </h2>
            <p className="text-neutral-400 text-sm sm:text-base mt-2 max-w-2xl leading-relaxed">
              Academic background at Politecnico di Torino, game development experience with Level Up Lab, Master's thesis on accessibility, and technical skill set.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              id="cv-download-btn"
              onClick={handlePrintOrDownload}
              className="flex items-center gap-2 px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs sm:text-sm transition-all shadow-lg shadow-indigo-600/30 hover:scale-[1.02]"
            >
              <Printer className="w-4 h-4" />
              <span>Print / Save as PDF</span>
            </button>
          </div>
        </div>

        {downloadNotice && (
          <div className="mt-4 p-3 rounded-xl bg-indigo-950/80 border border-indigo-700 text-indigo-300 text-xs font-mono flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-indigo-400" />
            <span>Print / PDF save dialog opened! You can choose "Save as PDF" from your browser.</span>
          </div>
        )}

        {/* Profile Summary Card */}
        <div className="mt-10 p-6 sm:p-8 rounded-3xl bg-neutral-900 border border-neutral-800 space-y-6 shadow-xl">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-white">
                  {CV_DATA.personalInfo.fullName}
                </h3>
                <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-indigo-950 text-indigo-300 border border-indigo-800">
                  {CV_DATA.personalInfo.title}
                </span>
              </div>
              <p className="text-sm font-mono text-neutral-400">
                {CV_DATA.personalInfo.tagline}
              </p>
            </div>

            {/* Quick Contact Badges */}
            <div className="flex flex-wrap md:flex-col gap-2 text-xs font-mono text-neutral-300">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-neutral-500" />
                <span>{CV_DATA.personalInfo.location}</span>
              </div>
              <a href={`mailto:${CV_DATA.personalInfo.email}`} className="flex items-center gap-2 hover:text-indigo-400 transition-colors">
                <Mail className="w-4 h-4 text-neutral-500" />
                <span>{CV_DATA.personalInfo.email}</span>
              </a>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-neutral-500" />
                <span>{CV_DATA.personalInfo.phone}</span>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-neutral-800 text-neutral-300 text-sm leading-relaxed">
            <p>{CV_DATA.personalInfo.summary}</p>
          </div>
        </div>

        {/* Main 2-Column CV Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-10">
          
          {/* Left Column: Education & Experience */}
          <div className="lg:col-span-8 space-y-10">
            
            {/* Esperienze Lavorative & Progetti */}
            <div className="space-y-6">
              <div className="flex items-center gap-2.5 text-white font-display font-bold text-xl">
                <Briefcase className="w-5 h-5 text-indigo-400" />
                <span>Work Experience & Game Development</span>
              </div>

              <div className="space-y-6">
                {CV_DATA.experiences.map((exp, idx) => (
                  <div
                    key={idx}
                    className="p-6 rounded-2xl bg-neutral-900/70 border border-neutral-800 hover:border-neutral-700 transition-all space-y-3"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                      <h4 className="text-base font-bold text-white font-display">{exp.role}</h4>
                      <span className="text-xs font-mono text-indigo-400 bg-indigo-950/60 px-2.5 py-0.5 rounded-full border border-indigo-900 w-fit">
                        {exp.period}
                      </span>
                    </div>

                    <div className="text-xs font-mono text-neutral-400 flex items-center gap-2">
                      <span>{exp.organization}</span>
                      <span>•</span>
                      <span>{exp.location}</span>
                    </div>

                    <ul className="text-xs sm:text-sm text-neutral-300 space-y-2 pt-1 pl-4 list-disc marker:text-indigo-500 leading-relaxed">
                      {exp.description.map((desc, dIdx) => (
                        <li key={dIdx}>{desc}</li>
                      ))}
                    </ul>

                    {exp.tags && (
                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {exp.tags.map((tag, tIdx) => (
                          <span
                            key={tIdx}
                            className="px-2 py-0.5 rounded bg-neutral-950 text-neutral-400 text-[11px] font-mono border border-neutral-800"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Istruzione e Formazione */}
            <div className="space-y-6">
              <div className="flex items-center gap-2.5 text-white font-display font-bold text-xl">
                <GraduationCap className="w-5 h-5 text-indigo-400" />
                <span>Education & Academic Background</span>
              </div>

              <div className="space-y-6">
                {CV_DATA.education.map((edu, idx) => (
                  <div
                    key={idx}
                    className="p-6 rounded-2xl bg-neutral-900/70 border border-neutral-800 space-y-3"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                      <h4 className="text-base font-bold text-white font-display">{edu.degree}</h4>
                      <span className="text-xs font-mono text-indigo-400 bg-indigo-950/60 px-2.5 py-0.5 rounded-full border border-indigo-900 w-fit">
                        {edu.period}
                      </span>
                    </div>

                    <div className="text-xs font-mono text-neutral-400">
                      {edu.institution} — {edu.location}
                    </div>

                    <ul className="text-xs sm:text-sm text-neutral-300 space-y-1.5 pt-1 pl-4 list-disc marker:text-indigo-500 leading-relaxed">
                      {edu.details.map((detail, dIdx) => (
                        <li key={dIdx}>{detail}</li>
                      ))}
                    </ul>

                    {edu.coursework && (
                      <div className="pt-2">
                        <span className="text-[11px] font-mono text-neutral-400 uppercase tracking-wider block mb-1.5">
                          Key Courses:
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {edu.coursework.map((course, cIdx) => (
                            <span
                              key={cIdx}
                              className="px-2 py-0.5 rounded bg-neutral-950 text-indigo-300 text-[11px] font-mono border border-indigo-950"
                            >
                              {course}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Skills, Software & Languages */}
          <div className="lg:col-span-4 space-y-8">
            
            {/* Competenze Tecniche */}
            <div className="p-6 rounded-2xl bg-neutral-900 border border-neutral-800 space-y-6">
              <div className="flex items-center gap-2 text-white font-display font-bold text-lg">
                <Code className="w-5 h-5 text-indigo-400" />
                <span>Technical Skills</span>
              </div>

              <div className="space-y-6">
                {CV_DATA.skills.map((category, idx) => (
                  <div key={idx} className="space-y-3">
                    <h5 className="text-xs font-mono text-indigo-400 uppercase tracking-wider">
                      {category.category}
                    </h5>
                    <div className="space-y-2">
                      {category.skills.map((skill, sIdx) => (
                        <div key={sIdx} className="space-y-1">
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-neutral-200 font-mono">{skill.name}</span>
                            <span className="text-neutral-400 font-mono text-[11px]">{skill.level}</span>
                          </div>
                          <div className="w-full h-1.5 bg-neutral-950 rounded-full overflow-hidden">
                            <div
                              className={`h-full rounded-full ${
                                skill.level === 'Advanced' || skill.level === 'Avanzato'
                                  ? 'w-11/12 bg-indigo-500'
                                  : skill.level === 'Intermediate' || skill.level === 'Intermedio'
                                  ? 'w-8/12 bg-violet-500'
                                  : 'w-6/12 bg-neutral-600'
                              }`}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Competenze Linguistiche */}
            <div className="p-6 rounded-2xl bg-neutral-900 border border-neutral-800 space-y-4">
              <div className="flex items-center gap-2 text-white font-display font-bold text-lg">
                <Languages className="w-5 h-5 text-indigo-400" />
                <span>Languages</span>
              </div>

              <div className="space-y-3">
                {CV_DATA.languages.map((lang, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-neutral-950 border border-neutral-800/80">
                    <div className="text-sm font-bold text-white">{lang.language}</div>
                    <div className="text-xs text-neutral-400 font-mono mt-0.5">{lang.level}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Ricerca di Tesi Highlight */}
            <div className="p-6 rounded-2xl bg-gradient-to-br from-indigo-950/50 to-neutral-900 border border-indigo-800/50 space-y-3">
              <div className="flex items-center gap-2 text-indigo-300 font-mono text-xs font-bold">
                <Sparkles className="w-4 h-4 text-indigo-400" />
                <span>ONGOING MASTER'S THESIS</span>
              </div>
              <h5 className="font-display font-bold text-base text-white">
                Video Game Accessibility for the Blind
              </h5>
              <p className="text-xs text-neutral-300 leading-relaxed">
                Applied research and prototype engineering in partnership with an industry partner, combining spatial HRTF audio, acoustic convolution, and custom haptics.
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
