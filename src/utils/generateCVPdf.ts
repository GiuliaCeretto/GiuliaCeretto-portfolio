export const CV_PDF_URL = '/GiuliaCeretto-portfolio/CV_Ceretto_Giannone_Giulia.pdf';
export const CV_PDF_FILENAME = 'CV_Ceretto_Giannone_Giulia.pdf';

export function downloadCVPdf() {
  const link = document.createElement('a');
  link.href = CV_PDF_URL;
  link.download = CV_PDF_FILENAME;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
