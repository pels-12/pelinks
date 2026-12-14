const { jsPDF } = require('jspdf');
const fs = require('fs');

// Generates a landscape A4 PDF with both the prompt text and schematic diagrams
function generatePdf() {
  const doc = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });
  const margin = 16;
  const pageWidth = doc.internal.pageSize.getWidth();
  const maxWidth = pageWidth - margin * 2;
  let cursorY = margin;

  const addHeading = (text, size = 16, gap = 6) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(size);
    doc.text(text, margin, cursorY);
    cursorY += gap;
  };

  const addBody = (text, size = 11, gap = 6) => {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(size);
    const lines = doc.splitTextToSize(text, maxWidth);
    doc.text(lines, margin, cursorY);
    cursorY += lines.length * (size * 0.35) + gap;
  };

  const divider = (gap = 8) => {
    doc.setLineWidth(0.3);
    doc.setDrawColor(180);
    doc.line(margin, cursorY, pageWidth - margin, cursorY);
    cursorY += gap;
    doc.setDrawColor(0);
  };

  const drawRestroomIcon = (x, y) => {
    doc.setLineWidth(1.2);
    doc.circle(x + 5, y + 5, 3);
    doc.rect(x + 2, y + 10, 6, 12);
    doc.circle(x + 15, y + 5, 3);
    doc.line(x + 12, y + 10, x + 18, y + 10);
    doc.line(x + 15, y + 10, x + 15, y + 22);
  };

  const drawLiftIcon = (x, y) => {
    doc.setLineWidth(1);
    doc.rect(x, y, 20, 20);
    doc.line(x + 10, y + 4, x + 10, y + 16);
    doc.line(x + 10, y + 4, x + 7, y + 8);
    doc.line(x + 10, y + 4, x + 13, y + 8);
    doc.line(x + 10, y + 16, x + 7, y + 12);
    doc.line(x + 10, y + 16, x + 13, y + 12);
  };

  const drawStairsIcon = (x, y) => {
    doc.setLineWidth(1.2);
    doc.line(x, y + 20, x + 8, y + 20);
    doc.line(x + 8, y + 12, x + 8, y + 20);
    doc.line(x + 8, y + 12, x + 16, y + 12);
    doc.line(x + 16, y + 4, x + 16, y + 12);
    doc.line(x + 16, y + 4, x + 24, y + 4);
  };

  const drawRestaurantIcon = (x, y) => {
    doc.setLineWidth(1.2);
    doc.line(x + 5, y, x + 5, y + 22);
    doc.line(x + 1, y + 8, x + 9, y + 8);
    doc.line(x + 12, y, x + 12, y + 22);
    doc.line(x + 16, y, x + 16, y + 22);
  };

  const drawInfoIcon = (x, y) => {
    doc.setLineWidth(1.2);
    doc.circle(x + 10, y + 10, 10);
    doc.setFontSize(12);
    doc.text('i', x + 7.8, y + 14);
  };

  const drawArrow = (x, y, direction) => {
    doc.setLineWidth(1.4);
    const size = 18;
    if (direction === 'left') {
      doc.line(x + size, y, x, y);
      doc.triangle(x, y, x + 6, y - 4, x + 6, y + 4, 'F');
    } else if (direction === 'right') {
      doc.line(x, y, x + size, y);
      doc.triangle(x + size, y, x + size - 6, y - 4, x + size - 6, y + 4, 'F');
    } else if (direction === 'up') {
      doc.line(x, y + size, x, y);
      doc.triangle(x, y, x - 4, y + 6, x + 4, y + 6, 'F');
    } else if (direction === 'down') {
      doc.line(x, y, x, y + size);
      doc.triangle(x, y + size, x - 4, y + size - 6, x + 4, y + size - 6, 'F');
    } else if (direction === 'straight') {
      doc.line(x, y + size, x, y);
      doc.triangle(x, y, x - 4, y + 6, x + 4, y + 6, 'F');
      doc.triangle(x, y + size, x - 4, y + size - 6, x + 4, y + size - 6, 'F');
    }
  };

  const drawColorContrast = (x, y) => {
    doc.setLineWidth(0.6);
    doc.setFillColor(30, 35, 45);
    doc.rect(x, y, 40, 28, 'F');
    doc.setDrawColor(255);
    doc.line(x + 10, y + 14, x + 30, y + 14);
    doc.triangle(x + 30, y + 14, x + 26, y + 10, x + 26, y + 18, 'F');
    doc.setDrawColor(0);
    doc.setFillColor(245, 245, 245);
    doc.rect(x + 48, y, 40, 28, 'F');
    doc.setDrawColor(20, 20, 20);
    doc.line(x + 58, y + 14, x + 78, y + 14);
    doc.triangle(x + 78, y + 14, x + 74, y + 10, x + 74, y + 18, 'F');
    doc.setDrawColor(0);
  };

  const drawApplicationExample = (x, y) => {
    doc.setLineWidth(0.3);
    doc.setDrawColor(200);
    doc.rect(x, y, 110, 28);
    doc.line(x + 36, y, x + 36, y + 28);
    doc.line(x + 72, y, x + 72, y + 28);
    doc.setDrawColor(0);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.text('Lobby', x + 8, y + 17);
    drawArrow(x + 48, y + 14, 'right');
    drawInfoIcon(x + 82, y + 4);
  };

  addHeading('Abuja Continental Hotel');
  addHeading('Iconography & Arrows - Signage System', 18, 10);
  addBody('Design prompt for a clean, minimal, technical signage guideline page. Format: Landscape. Background: light neutral. Typography: Poppins. Visual tone: architectural, minimal, professional. No decorative elements, textures, or mockups.');
  divider();

  addHeading('Icon Style Principles', 14, 4);
  addBody('Sample icons (restroom, lift, stairs, restaurant, information). Notes: consistent stroke weight; simple geometric forms; clear silhouettes; minimal detail. Flat, monochrome only.');
  const iconStartX = margin;
  const iconY = cursorY + 4;
  drawRestroomIcon(iconStartX, iconY);
  drawLiftIcon(iconStartX + 32, iconY + 2);
  drawStairsIcon(iconStartX + 70, iconY + 2);
  drawRestaurantIcon(iconStartX + 108, iconY + 2);
  drawInfoIcon(iconStartX + 146, iconY + 2);
  cursorY = iconY + 32;
  divider();

  addHeading('Arrow System', 14, 4);
  addBody('Variations: left, right, straight, up, down. Shared stroke weight and proportions.');
  const arrowY = cursorY + 10;
  drawArrow(margin + 10, arrowY, 'left');
  drawArrow(margin + 50, arrowY, 'right');
  drawArrow(margin + 90, arrowY, 'straight');
  drawArrow(margin + 130, arrowY - 6, 'up');
  drawArrow(margin + 170, arrowY - 6, 'down');
  cursorY = arrowY + 16;
  divider();

  addHeading('Colour & Contrast', 14, 4);
  addBody('White icons on dark and dark icons on light. Maintain high contrast for legibility.');
  drawColorContrast(margin, cursorY + 2);
  cursorY += 34;
  divider();

  addHeading('Application Example (Indicative)', 14, 4);
  addBody('Aligned destination text, arrow, and icon on a grid. Diagrammatic, not marketing.');
  drawApplicationExample(margin, cursorY + 4);
  cursorY += 40;
  divider();

  addHeading('Rules to Follow', 14, 4);
  addBody('Simple, flat, monochrome icons. No illustrations, decorative icons, or material callouts. Guideline-focused, system-oriented.');

  addHeading('Overall Goal', 14, 4);
  addBody('Read as a professional hotel wayfinding standards page, defining how icons and arrows look and behave across the Abuja Continental Hotel signage system.');

  const outputPath = 'Iconography_Arrows_Signage_Guideline_Prompt.pdf';
  const pdfBuffer = Buffer.from(doc.output('arraybuffer'));
  fs.writeFileSync(outputPath, pdfBuffer);
  return outputPath;
}

const path = generatePdf();
console.log(`PDF generated: ${path}`);
