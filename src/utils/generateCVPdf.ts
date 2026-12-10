import { jsPDF } from 'jspdf';
import { CV_DATA } from '../data/projectsData';

export function downloadCVPdf() {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4'
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  let y = 18;

  // Header Banner: Dark Slate Gray #335C67
  doc.setFillColor(51, 92, 103);
  doc.rect(0, 0, pageWidth, 38, 'F');

  // Name & Title
  doc.setTextColor(255, 255, 255); // Pure White
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(20);
  doc.text('GIULIA CERETTO GIANNONE', 15, y);

  y += 7;
  doc.setFontSize(11);
  doc.setTextColor(224, 159, 62); // #E09F3E (Hunyadi Yellow)
  doc.setFont('helvetica', 'bold');
  doc.text('GAME PROGRAMMER  |  GAMEPLAY & SYSTEMS', 15, y);

  y += 6;
  doc.setFontSize(8.5);
  doc.setTextColor(240, 244, 248); // Clean Slate White
  doc.setFont('helvetica', 'normal');
  doc.text(`Email: ${CV_DATA.personalInfo.email}  |  LinkedIn: ${CV_DATA.personalInfo.linkedin}  |  ${CV_DATA.personalInfo.location}`, 15, y);

  y = 46;

  // Section Helper
  const printSectionHeader = (title: string) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(51, 92, 103); // #335C67 (Dark Slate Gray)
    doc.text(title.toUpperCase(), 15, y);
    doc.setDrawColor(203, 213, 225); // #CBD5E1 (Clean Slate border)
    doc.setLineWidth(0.4);
    doc.line(15, y + 2, pageWidth - 15, y + 2);
    y += 7;
  };

  // 1. Profilo / Chi Sono
  printSectionHeader('Profile & Summary');
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(34, 56, 62); // #22383E (Dark Slate deep)
  const profileLines = doc.splitTextToSize(CV_DATA.personalInfo.summary, pageWidth - 30);
  doc.text(profileLines, 15, y);
  y += profileLines.length * 4.2 + 4;

  // 2. Istruzione & Formazione (PoliTo)
  printSectionHeader('Education — Politecnico di Torino');
  CV_DATA.education.forEach((edu) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(34, 56, 62);
    doc.text(edu.degree, 15, y);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(158, 42, 43); // #9E2A2B (Auburn)
    doc.text(`${edu.institution}  |  ${edu.period}`, 15, y + 4.2);

    y += 8.5;
    doc.setFontSize(8.5);
    doc.setTextColor(45, 65, 70);
    edu.details.forEach((det) => {
      const wrapped = doc.splitTextToSize(`• ${det}`, pageWidth - 35);
      doc.text(wrapped, 18, y);
      y += wrapped.length * 3.8;
    });
    y += 2;
  });

  // Check if we need page 2
  if (y > 230) {
    doc.addPage();
    y = 20;
  }

  // 3. Esperienze Rilevanti (Level Up Lab & Tesi)
  printSectionHeader('Game Development & Key Projects');
  CV_DATA.experiences.slice(0, 2).forEach((exp) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(34, 56, 62);
    doc.text(exp.role, 15, y);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(158, 42, 43); // #9E2A2B (Auburn)
    doc.text(`${exp.organization}  (${exp.period})`, 15, y + 4.2);

    y += 8.5;
    doc.setFontSize(8.5);
    doc.setTextColor(45, 65, 70);
    exp.description.forEach((d) => {
      const wrapped = doc.splitTextToSize(`• ${d}`, pageWidth - 35);
      doc.text(wrapped, 18, y);
      y += wrapped.length * 3.8;
    });
    y += 2.5;
  });

  if (y > 240) {
    doc.addPage();
    y = 20;
  }

  // 4. Competenze Tecniche
  printSectionHeader('Technical Skills & Tools');
  CV_DATA.skills.forEach((cat) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(34, 56, 62);
    doc.text(`${cat.category}: `, 15, y);
    
    const skillList = cat.skills.map((s) => `${s.name} (${s.level})`).join(' • ');
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(51, 92, 103);
    const wrappedSkills = doc.splitTextToSize(skillList, pageWidth - 35);
    doc.text(wrappedSkills, 15, y + 4);
    y += wrappedSkills.length * 4 + 4;
  });

  // 5. Lingue
  y += 2;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(34, 56, 62);
  doc.text('Languages: ', 15, y);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(51, 92, 103);
  doc.text('Italian (Native)  •  English (B2 First — Fluent spoken and written)', 35, y);

  // Footer note on all pages
  const totalPages = doc.internal.pages.length - 1;
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    doc.setFontSize(7.5);
    doc.setTextColor(140, 150, 145);
    doc.text(
      `Giulia Ceretto Giannone — Resume | Game Programmer | Page ${i} of ${totalPages}`,
      15,
      doc.internal.pageSize.getHeight() - 10
    );
  }

  // Trigger browser download
  doc.save('Giulia_Ceretto_Giannone_CV.pdf');
}
