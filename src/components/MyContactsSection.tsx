import { Linkedin, Download, Mail, ExternalLink } from 'lucide-react';
import { CV_DATA } from '../data/projectsData';
import { CV_PDF_URL, CV_PDF_FILENAME } from '../utils/generateCVPdf';

export function MyContactsSection() {
  return (
    <section id="contact" className="py-16 sm:py-20 bg-white relative border-t border-slate-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header: Solo titolo I Miei Contatti */}
        <div className="mb-10 text-center sm:text-left">
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#22383E] tracking-tight">
            Contact
          </h2>
        </div>

        {/* 3 Riquadri Uniformi: LinkedIn, Scarica CV, Email */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* 1. LinkedIn (Dark Slate Gray) */}
          <a
            id="contact-linkedin"
            href={CV_DATA.personalInfo.linkedin}
            target="_blank"
            rel="noreferrer noopener"
            className="group p-6 rounded-2xl bg-[#22383E] border border-[#335C67] hover:border-[#FFF3B0] transition-all duration-300 shadow-md hover:shadow-2xl hover:shadow-[#22383E]/25 flex flex-col justify-between space-y-4 hover:-translate-y-1"
          >
            <div className="flex items-center justify-between">
              <div className="w-12 h-12 rounded-xl bg-[#335C67] flex items-center justify-center text-white shadow-sm border border-[#335C67]/50">
                <Linkedin className="w-6 h-6" />
              </div>
              <ExternalLink className="w-4 h-4 text-white/50 group-hover:text-white transition-colors" />
            </div>

            <div>
              <h3 className="font-display font-bold text-xl text-white group-hover:text-[#FFF3B0] transition-colors">
                LinkedIn
              </h3>
            </div>

            <div className="pt-2 border-t border-[#335C67]/70 text-xs font-mono text-white/90 group-hover:text-white group-hover:underline truncate font-medium">
              linkedin.com/in/giulia-ceretto-giannone
            </div>
          </a>

          {/* 2. Scarica il CV (Auburn Red) */}
          <a
            id="contact-cv"
            href={CV_PDF_URL}
            download={CV_PDF_FILENAME}
            className="group cursor-pointer p-6 rounded-2xl bg-[#22383E] border border-[#335C67] hover:border-[#9E2A2B] transition-all duration-300 shadow-md hover:shadow-2xl hover:shadow-[#22383E]/25 flex flex-col justify-between space-y-4 hover:-translate-y-1"
          >
            <div className="flex items-center justify-between">
              <div className="w-12 h-12 rounded-xl bg-[#9E2A2B] flex items-center justify-center text-white shadow-sm border border-[#9E2A2B]/50">
                <Download className="w-6 h-6" />
              </div>
              <span className="text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-md bg-[#1A2C31] text-white border border-[#335C67]">
                PDF
              </span>
            </div>

            <div>
              <h3 className="font-display font-bold text-xl text-white group-hover:text-[#FFF3B0] transition-colors">
                Download Resume
              </h3>
            </div>

            <div className="pt-2 border-t border-[#335C67]/70 text-xs font-mono text-white/90 group-hover:text-white group-hover:underline flex items-center gap-1.5 font-medium">
              <Download className="w-3.5 h-3.5 text-[#E09F3E]" />
              <span>Download {CV_PDF_FILENAME}</span>
            </div>
          </a>

          {/* 3. Email diretta (Hunyadi Yellow / Amber) */}
          <a
            id="contact-email"
            href={`mailto:${CV_DATA.personalInfo.email}`}
            className="group p-6 rounded-2xl bg-[#22383E] border border-[#335C67] hover:border-[#E09F3E] transition-all duration-300 shadow-md hover:shadow-2xl hover:shadow-[#22383E]/25 flex flex-col justify-between space-y-4 hover:-translate-y-1"
          >
            <div className="flex items-center justify-between">
              <div className="w-12 h-12 rounded-xl bg-[#E09F3E] flex items-center justify-center text-[#22383E] shadow-sm">
                <Mail className="w-6 h-6 text-[#22383E]" />
              </div>
              <ExternalLink className="w-4 h-4 text-white/50 group-hover:text-white transition-colors" />
            </div>

            <div>
              <h3 className="font-display font-bold text-xl text-white group-hover:text-[#FFF3B0] transition-colors">
                Email
              </h3>
            </div>

            <div className="pt-2 border-t border-[#335C67]/70 text-xs font-mono text-white/90 group-hover:text-white group-hover:underline truncate font-medium">
              {CV_DATA.personalInfo.email}
            </div>
          </a>

        </div>

      </div>
    </section>
  );
}
