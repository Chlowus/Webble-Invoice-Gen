import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

/**
 * Captures the invoice preview element and downloads it as a PDF.
 * Renders at 2× scale for crisp output on retina displays.
 * Handles invoices taller than one A4 page with automatic pagination.
 */
export async function downloadInvoicePDF(elementId, invoiceNumber) {
  const element = document.getElementById(elementId);
  if (!element) throw new Error(`Element #${elementId} not found`);

  const canvas = await html2canvas(element, {
    scale: 2,
    useCORS: true,        // needed for base64 logo images
    logging: false,
    backgroundColor: '#ffffff',
  });

  const imgData = canvas.toDataURL('image/png');
  const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });

  const pageW = pdf.internal.pageSize.getWidth();   // 210 mm
  const pageH = pdf.internal.pageSize.getHeight();  // 297 mm
  const ratio = pageW / canvas.width;
  const imgH = canvas.height * ratio;

  // Add image, adding a new page whenever content overflows
  let positionY = 0;
  while (positionY < imgH) {
    if (positionY > 0) pdf.addPage();
    pdf.addImage(imgData, 'PNG', 0, -positionY, pageW, imgH);
    positionY += pageH;
  }

  // Sanitise filename: strip characters that aren't alphanumeric, dash, or underscore
  const safe = (invoiceNumber || 'download').replace(/[^a-z0-9_-]/gi, '-');
  pdf.save(`invoice-${safe}.pdf`);
}
