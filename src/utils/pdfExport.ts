import { toPng } from 'html-to-image';
import { jsPDF } from 'jspdf';

function sanitizeFilename(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-zA-Z0-9_-]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 40);
}

export async function exportWorksheetToPdf(
  page1El: HTMLElement,
  page2El: HTMLElement,
  studentName: string,
  studentClass: string
): Promise<void> {
  const captureOptions = {
    backgroundColor: '#ffffff',
    pixelRatio: 2,
    width: 794,
    height: 1123,
  };

  const [img1, img2] = await Promise.all([
    toPng(page1El, captureOptions),
    toPng(page2El, captureOptions),
  ]);

  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  pdf.addImage(img1, 'PNG', 0, 0, 210, 297, undefined, 'FAST');
  pdf.addPage();
  pdf.addImage(img2, 'PNG', 0, 0, 210, 297, undefined, 'FAST');

  const safeName = sanitizeFilename(studentName) || 'Elev';
  const safeClass = sanitizeFilename(studentClass) || 'Clasa_8';
  pdf.save(`Fisa_Futur_Simple_${safeName}_${safeClass}.pdf`);
}
