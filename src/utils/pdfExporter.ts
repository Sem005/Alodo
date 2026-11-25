import { jsPDF } from 'jspdf';
import { DiagnosticResult, DimensionId } from '../types';

/**
 * Normalise les caractères spéciaux Unicode (apostrophes typographiques, puces, etc.)
 * pour garantir un rendu parfait avec la police standard Helvetica de jsPDF.
 */
function normalizePdfText(text: string): string {
  return text
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/\u2013|\u2014/g, '-')
    .replace(/\u00B7/g, '-')
    .replace(/\u00AB\s?/g, '"')
    .replace(/\s?\u00BB/g, '"')
    .replace(/\u2026/g, '...');
}

/**
 * Génère et télécharge un rapport de diagnostic ALODO MPME au format A4 PDF.
 */
export function exportDiagnosticToPdf(result: DiagnosticResult): string {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 15;
  const contentWidth = pageWidth - margin * 2;
  let y = 18;

  const ensureSpace = (neededHeight: number) => {
    if (y + neededHeight > pageHeight - 18) {
      doc.addPage();
      y = 18;
    }
  };

  // --- En-tête officiel ALODO MPME ---
  doc.setFillColor(15, 23, 42); // slate-900
  doc.rect(0, 0, pageWidth, 28, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.text('ALODO MPME', margin, 13);

  doc.setTextColor(52, 211, 153); // emerald-400
  doc.setFontSize(9);
  doc.text('RAPPORT DE DIAGNOSTIC OPERATIONNEL & DIGITAL', margin, 19);

  doc.setTextColor(203, 213, 225);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.text(normalizePdfText(`Evalue le ${result.completedAt}`), pageWidth - margin, 13, {
    align: 'right',
  });
  doc.text('alodotech.com', pageWidth - margin, 19, { align: 'right' });

  y = 38;

  // --- Identification Entreprise + Score Global ---
  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(226, 232, 240);
  doc.roundedRect(margin, y, contentWidth, 30, 3, 3, 'FD');

  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.text(normalizePdfText(result.enterprise.name || 'Entreprise'), margin + 5, y + 10);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(71, 85, 105);
  const metaLine = normalizePdfText(
    `${result.enterprise.sector}  |  ${result.enterprise.location}  |  ${result.enterprise.employeeCount}`
  );
  doc.text(metaLine, margin + 5, y + 17);

  doc.setTextColor(5, 150, 105);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.text(normalizePdfText(result.maturityLabel), margin + 5, y + 24);

  // Bloc score à droite
  doc.setFillColor(255, 255, 255);
  doc.roundedRect(pageWidth - margin - 38, y + 4, 34, 22, 2, 2, 'FD');
  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  doc.text(`${result.globalScore}`, pageWidth - margin - 21, y + 15, { align: 'center' });
  doc.setFontSize(8);
  doc.setTextColor(100, 116, 139);
  doc.text('/ 100', pageWidth - margin - 21, y + 21, { align: 'center' });

  y += 37;

  // --- Synthèse du diagnostic ---
  doc.setFillColor(236, 253, 245);
  doc.setDrawColor(167, 243, 208);
  const headlineLines = doc.splitTextToSize(
    normalizePdfText(`"${result.maturityHeadline}"`),
    contentWidth - 10
  );
  const descLines = doc.splitTextToSize(
    normalizePdfText(result.maturityDescription),
    contentWidth - 10
  );
  const synthHeight = 12 + headlineLines.length * 5 + descLines.length * 4.5 + 4;
  ensureSpace(synthHeight);

  doc.roundedRect(margin, y, contentWidth, synthHeight, 3, 3, 'FD');
  doc.setTextColor(6, 95, 70);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.text('SYNTHESE DU DIAGNOSTIC', margin + 5, y + 7);

  doc.setTextColor(15, 23, 42);
  doc.setFontSize(10.5);
  doc.text(headlineLines, margin + 5, y + 13);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(51, 65, 85);
  doc.text(descLines, margin + 5, y + 14 + headlineLines.length * 5);

  y += synthHeight + 8;

  // --- Maturité par dimension ---
  ensureSpace(45);
  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text('MATURITE PAR DIMENSION EXPLOREE', margin, y);
  y += 5;

  (Object.keys(result.dimensionScores) as DimensionId[]).forEach((dimId) => {
    const dimData = result.dimensionScores[dimId];
    const summaryLines = doc.splitTextToSize(
      normalizePdfText(dimData.summary),
      contentWidth - 10
    );
    const boxHeight = 16 + summaryLines.length * 4.2;
    ensureSpace(boxHeight + 4);

    doc.setFillColor(248, 250, 252);
    doc.setDrawColor(226, 232, 240);
    doc.roundedRect(margin, y, contentWidth, boxHeight, 2.5, 2.5, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(15, 23, 42);
    doc.text(normalizePdfText(dimData.dimension.name), margin + 5, y + 7);

    doc.setTextColor(5, 150, 105);
    doc.text(
      normalizePdfText(`${dimData.score}/100 - ${dimData.level}`),
      pageWidth - margin - 5,
      y + 7,
      { align: 'right' }
    );

    // Barre de progression
    doc.setFillColor(226, 232, 240);
    doc.rect(margin + 5, y + 10, contentWidth - 10, 2, 'F');
    doc.setFillColor(16, 185, 129);
    doc.rect(
      margin + 5,
      y + 10,
      ((contentWidth - 10) * Math.max(0, Math.min(100, dimData.score))) / 100,
      2,
      'F'
    );

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(71, 85, 105);
    doc.text(summaryLines, margin + 5, y + 16);

    y += boxHeight + 4;
  });

  y += 4;

  // --- Points forts & Freins critiques ---
  const renderBulletSection = (title: string, items: string[], rgb: [number, number, number]) => {
    ensureSpace(22);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(rgb[0], rgb[1], rgb[2]);
    doc.text(title, margin, y);
    y += 5;

    items.forEach((item) => {
      const lines = doc.splitTextToSize(normalizePdfText(`- ${item}`), contentWidth - 6);
      ensureSpace(lines.length * 4.5 + 3);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9);
      doc.setTextColor(30, 41, 59);
      doc.text(lines, margin + 3, y);
      y += lines.length * 4.5 + 2;
    });

    y += 4;
  };

  renderBulletSection('POINTS FORTS IDENTIFIES', result.strengths, [5, 150, 105]);
  renderBulletSection('FREINS CRITIQUES & VULNERABILITES', result.weaknesses, [180, 83, 9]);

  // --- Recommandations / Plan d'action ---
  ensureSpace(24);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(15, 23, 42);
  doc.text("PLAN D'ACTION IMMEDIAT & RECOMMANDATIONS", margin, y);
  y += 6;

  result.recommendations.forEach((rec, index) => {
    const titleLines = doc.splitTextToSize(
      normalizePdfText(`${index + 1}. ${rec.title} (${rec.priority})`),
      contentWidth - 10
    );
    const actionLines = doc.splitTextToSize(
      normalizePdfText(rec.action),
      contentWidth - 10
    );
    const impactLines = doc.splitTextToSize(
      normalizePdfText(`Impact attendu : ${rec.impact}`),
      contentWidth - 10
    );
    const recHeight =
      7 + titleLines.length * 4.5 + actionLines.length * 4.2 + impactLines.length * 4.2 + 5;

    ensureSpace(recHeight + 4);

    doc.setFillColor(255, 255, 255);
    doc.setDrawColor(203, 213, 225);
    doc.roundedRect(margin, y, contentWidth, recHeight, 2.5, 2.5, 'FD');

    let curY = y + 6;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(15, 23, 42);
    doc.text(titleLines, margin + 5, curY);
    curY += titleLines.length * 4.5 + 1;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(71, 85, 105);
    doc.text(actionLines, margin + 5, curY);
    curY += actionLines.length * 4.2 + 1.5;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(5, 150, 105);
    doc.text(impactLines, margin + 5, curY);

    y += recHeight + 4;
  });

  // --- Pied de page sur toutes les pages ---
  const totalPages = doc.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(148, 163, 184);
    doc.text(
      normalizePdfText(
        `ALODO MPME - Rapport genere pour ${result.enterprise.name || 'Entreprise'} | Page ${i}/${totalPages}`
      ),
      pageWidth / 2,
      pageHeight - 8,
      { align: 'center' }
    );
  }

  const safeEnterpriseName = (result.enterprise.name || 'Entreprise')
    .trim()
    .replace(/[^a-zA-Z0-9À-ÿ\s-_]/g, '')
    .replace(/\s+/g, '-') || 'Entreprise';

  const fileName = `Diagnostic-ALODO-MPME-${safeEnterpriseName}.pdf`;
  doc.save(fileName);
  return fileName;
}
