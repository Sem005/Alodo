import React, { useState } from 'react';
import {
  Sparkles,
  Printer,
  RotateCcw,
  CheckCircle2,
  AlertTriangle,
  TrendingUp,
  Wallet,
  Smartphone,
  Calendar,
  Building,
  MapPin,
  Users,
  BookOpen,
  FileDown,
} from 'lucide-react';
import { DiagnosticResult, DimensionId } from '../types';
import { exportDiagnosticToPdf } from '../utils/pdfExporter';

interface ResultScreenProps {
  result: DiagnosticResult;
  onReset: () => void;
  onOpenReadme: () => void;
}

export const ResultScreen: React.FC<ResultScreenProps> = ({
  result,
  onReset,
  onOpenReadme,
}) => {
  const [isPrinting, setIsPrinting] = useState(false);
  const [exportNotice, setExportNotice] = useState<string | null>(null);

  const handleDownloadPdf = () => {
    try {
      setIsPrinting(true);
      const fileName = exportDiagnosticToPdf(result);
      setExportNotice(`Rapport PDF téléchargé : ${fileName}`);
      setTimeout(() => setExportNotice(null), 5000);
    } finally {
      setIsPrinting(false);
    }
  };

  const handlePrint = () => {
    const previousTitle = document.title;
    const safeEnterpriseName = (result.enterprise.name || 'Entreprise')
      .trim()
      .replace(/[^a-zA-Z0-9À-ÿ\s-_]/g, '')
      .replace(/\s+/g, '-') || 'Entreprise';

    document.title = `Diagnostic-ALODO-MPME-${safeEnterpriseName}`;
    setIsPrinting(true);
    setExportNotice(null);

    let printStarted = false;

    const onBeforePrint = () => {
      printStarted = true;
    };

    const cleanup = () => {
      document.title = previousTitle;
      setIsPrinting(false);
      window.removeEventListener('beforeprint', onBeforePrint);
      window.removeEventListener('afterprint', cleanup);
    };

    window.addEventListener('beforeprint', onBeforePrint);
    window.addEventListener('afterprint', cleanup);

    requestAnimationFrame(() => {
      try {
        window.print();
      } catch {
        // Fallback géré ci-dessous si window.print() échoue
      }

      // Si l'iframe bloque window.print() (beforeprint jamais déclenché),
      // on génère et télécharge directement le PDF avec jsPDF.
      setTimeout(() => {
        if (!printStarted) {
          const fileName = exportDiagnosticToPdf(result);
          setExportNotice(
            `Impression directe restreinte par l'aperçu : le rapport PDF (${fileName}) a été téléchargé automatiquement.`
          );
          setTimeout(() => setExportNotice(null), 6000);
        }
        cleanup();
      }, 300);
    });
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-emerald-700 bg-emerald-50 border-emerald-200';
    if (score >= 60) return 'text-blue-700 bg-blue-50 border-blue-200';
    if (score >= 40) return 'text-amber-700 bg-amber-50 border-amber-200';
    return 'text-rose-700 bg-rose-50 border-rose-200';
  };

  const getProgressBarColor = (score: number) => {
    if (score >= 80) return 'bg-emerald-600';
    if (score >= 60) return 'bg-blue-600';
    if (score >= 40) return 'bg-amber-500';
    return 'bg-rose-500';
  };

  const renderDimensionIcon = (dimId: DimensionId) => {
    switch (dimId) {
      case 'finance':
        return <Wallet className="w-5 h-5 text-emerald-600" />;
      case 'commercial':
        return <TrendingUp className="w-5 h-5 text-blue-600" />;
      case 'digitalisation':
        return <Smartphone className="w-5 h-5 text-indigo-600" />;
      default:
        return null;
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 sm:py-12 print:py-0 print:px-0 space-y-8 print:space-y-5">
      {/* En-tête officiel visible uniquement à l'impression PDF */}
      <div className="print-only pb-4 mb-4 border-b-2 border-emerald-600 flex items-center justify-between">
        <div>
          <div className="text-lg font-extrabold text-slate-900 tracking-tight">
            ALODO <span className="text-emerald-600">MPME</span>
          </div>
          <div className="text-[11px] text-slate-500 font-medium">
            Rapport Officiel de Diagnostic Opérationnel & Digital · ALODO TECH
          </div>
        </div>
        <div className="text-right text-[11px] text-slate-500">
          <div className="font-semibold text-slate-700">Document d’archive</div>
          <div>Généré le {result.completedAt}</div>
        </div>
      </div>

      {/* Action Toolbar (Hidden in print) */}
      <div className="no-print space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs sm:text-sm font-bold text-slate-800">
              Rapport de Diagnostic ALODO MPME finalisé
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              id="download-pdf-button"
              type="button"
              onClick={handleDownloadPdf}
              disabled={isPrinting}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white transition-colors shadow-xs cursor-pointer"
              title="Télécharger directement le rapport au format PDF"
            >
              <FileDown className="w-4 h-4" />
              <span>Télécharger PDF</span>
            </button>

            <button
              id="print-report-button"
              type="button"
              onClick={handlePrint}
              disabled={isPrinting}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold bg-slate-900 hover:bg-slate-800 disabled:opacity-60 text-white transition-colors shadow-xs cursor-pointer"
              title="Ouvrir l'aperçu d'impression pour imprimer ou enregistrer en PDF"
            >
              <Printer className="w-4 h-4 text-emerald-400" />
              <span>{isPrinting ? 'Préparation...' : 'Imprimer'}</span>
            </button>

            <button
              id="open-readme-from-results"
              type="button"
              onClick={onOpenReadme}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 transition-colors cursor-pointer"
            >
              <BookOpen className="w-4 h-4 text-emerald-600" />
              <span>Note Produit & Choix</span>
            </button>

            <button
              id="retake-diagnostic-button"
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span className="hidden sm:inline">Refaire</span>
            </button>
          </div>
        </div>

        {exportNotice && (
          <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs sm:text-sm font-medium">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{exportNotice}</span>
          </div>
        )}
      </div>

      {/* Enterprise Header Badge */}
      <div className="print-avoid-break bg-white rounded-3xl p-6 sm:p-8 print:p-5 border border-slate-200 shadow-sm print:shadow-none space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-100">
          <div>
            <div className="text-xs uppercase font-extrabold tracking-wider text-emerald-700 mb-1">
              Bilan de Maturité Opérationnelle
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              {result.enterprise.name}
            </h1>
            <div className="flex flex-wrap items-center gap-y-1 gap-x-3 text-xs sm:text-sm text-slate-500 mt-2">
              <span className="flex items-center gap-1">
                <Building className="w-3.5 h-3.5 text-slate-400" />
                {result.enterprise.sector}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-slate-400" />
                {result.enterprise.location}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Users className="w-3.5 h-3.5 text-slate-400" />
                {result.enterprise.employeeCount}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-slate-400" />
                Évalué le {result.completedAt}
              </span>
            </div>
          </div>

          {/* Global Score Display */}
          <div className="flex items-center gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-200 self-start md:self-auto shrink-0">
            <div className="text-center">
              <div className="text-[11px] uppercase font-bold tracking-wider text-slate-500">
                Score ALODO MPME
              </div>
              <div className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
                {result.globalScore}
                <span className="text-xl sm:text-2xl text-slate-400 font-semibold">
                  /100
                </span>
              </div>
            </div>

            <div className="w-px h-12 bg-slate-200" />

            <div className="space-y-1">
              <span
                className={`inline-block px-2.5 py-1 rounded-full text-xs font-bold border ${getScoreColor(
                  result.globalScore
                )}`}
              >
                {result.maturityLabel}
              </span>
              <p className="text-[11px] text-slate-500 font-medium">
                Indice de préparation au financement
              </p>
            </div>
          </div>
        </div>

        {/* Executive Headline */}
        <div className="bg-emerald-50/70 border border-emerald-200 rounded-2xl p-5 space-y-2">
          <div className="flex items-center gap-2 text-emerald-800 font-bold text-sm sm:text-base">
            <Sparkles className="w-4 h-4 text-emerald-600" />
            <span>Synthèse du diagnostic</span>
          </div>
          <p className="text-base sm:text-lg font-bold text-slate-900">
            « {result.maturityHeadline} »
          </p>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            {result.maturityDescription}
          </p>
        </div>

        {/* Dimension Breakdown Cards (As requested in section 7.4 of doc: Finance, Commercial, Digitalisation) */}
        <div>
          <h2 className="text-base font-bold text-slate-900 mb-3">
            Maturité par dimension explorée :
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {(Object.keys(result.dimensionScores) as DimensionId[]).map((dimId) => {
              const dimData = result.dimensionScores[dimId];
              return (
                <div
                  key={dimId}
                  className="bg-slate-50 rounded-2xl p-5 border border-slate-200 space-y-3 flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        {renderDimensionIcon(dimId)}
                        <h3 className="font-bold text-slate-900 text-sm">
                          {dimData.dimension.name}
                        </h3>
                      </div>
                      <span className="text-xl font-extrabold text-slate-900">
                        {dimData.score}
                        <span className="text-xs font-semibold text-slate-400">/100</span>
                      </span>
                    </div>

                    {/* Mini progress bar */}
                    <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${getProgressBarColor(dimData.score)}`}
                        style={{ width: `${dimData.score}%` }}
                      />
                    </div>

                    <div className="flex items-center justify-between text-xs pt-1">
                      <span className="text-slate-500 font-medium">Niveau d’autonomie :</span>
                      <span
                        className={`font-bold px-2 py-0.5 rounded-md text-[10px] uppercase border ${getScoreColor(
                          dimData.score
                        )}`}
                      >
                        {dimData.level}
                      </span>
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed border-t border-slate-200/80 pt-2.5">
                    {dimData.summary}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Points forts vs Vulnérabilités (Required by 7.4: "score, les points forts, au moins une faiblesse") */}
      <div className="print-avoid-break grid grid-cols-1 md:grid-cols-2 gap-6 print:gap-4">
        {/* Points forts */}
        <div className="bg-white rounded-3xl p-6 sm:p-7 print:p-5 border border-slate-200 shadow-2xs print:shadow-none space-y-4">
          <div className="flex items-center gap-2.5 text-emerald-800">
            <div className="w-8 h-8 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-700">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-bold text-base text-slate-900">
                Points forts identifiés
              </h2>
              <p className="text-xs text-slate-500">
                Atouts compétitifs et piliers de résilience
              </p>
            </div>
          </div>

          <ul className="space-y-3">
            {result.strengths.map((str, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 bg-emerald-50/40 p-3 rounded-xl border border-emerald-100"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 mt-2 shrink-0" />
                <span className="leading-snug">{str}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Freins & Vulnérabilités */}
        <div className="bg-white rounded-3xl p-6 sm:p-7 print:p-5 border border-slate-200 shadow-2xs print:shadow-none space-y-4">
          <div className="flex items-center gap-2.5 text-amber-800">
            <div className="w-8 h-8 rounded-xl bg-amber-100 flex items-center justify-center text-amber-700">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-bold text-base text-slate-900">
                Freins critiques & Vulnérabilités
              </h2>
              <p className="text-xs text-slate-500">
                Risques prioritaires à corriger pour se développer
              </p>
            </div>
          </div>

          <ul className="space-y-3">
            {result.weaknesses.map((weak, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 bg-amber-50/40 p-3 rounded-xl border border-amber-100"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-amber-600 mt-2 shrink-0" />
                <span className="leading-snug">{weak}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Actionable Recommendations (Required by 7.4: "et idéalement une recommandation") */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 print:p-5 border border-slate-200 shadow-sm print:shadow-none space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <div className="text-xs uppercase font-extrabold tracking-wider text-emerald-700">
              Recommandations Pratiques
            </div>
            <h2 className="text-xl font-extrabold text-slate-900">
              Plan d’action immédiat pour {result.enterprise.name}
            </h2>
          </div>
          <span className="text-xs text-slate-500 bg-slate-100 px-3 py-1 rounded-full self-start sm:self-auto font-medium">
            Priorisé par retour sur investissement
          </span>
        </div>

        <div className="space-y-3.5">
          {result.recommendations.map((rec) => (
            <div
              key={rec.id}
              className="print-avoid-break p-4 sm:p-5 rounded-2xl border border-slate-200 hover:border-emerald-300 bg-white transition-all space-y-2.5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-sm sm:text-base font-bold text-slate-900">
                  {rec.title}
                </span>
                <span
                  className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${
                    rec.priority === 'Priorité Haute'
                      ? 'bg-rose-50 text-rose-700 border-rose-200'
                      : 'bg-blue-50 text-blue-700 border-blue-200'
                  }`}
                >
                  {rec.priority}
                </span>
              </div>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {rec.action}
              </p>

              <div className="pt-2 border-t border-slate-100 flex items-center gap-2 text-xs font-medium text-emerald-800">
                <span className="font-bold text-emerald-700">Impact attendu :</span>
                <span>{rec.impact}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bloc dédié d'archivage PDF optimisé en fin de rapport (masqué à l'impression) */}
      <div className="no-print bg-white rounded-3xl p-6 sm:p-7 border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-slate-900 font-bold text-base">
            <FileDown className="w-5 h-5 text-emerald-600" />
            <span>Archiver votre rapport de diagnostic</span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500">
            Téléchargez directement votre bilan au format PDF A4 ou lancez l’impression papier pour vos dossiers bancaires, associés ou conseillers ALODO.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            id="archive-pdf-button"
            type="button"
            onClick={handleDownloadPdf}
            disabled={isPrinting}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white font-bold text-sm transition-all shadow-sm cursor-pointer"
          >
            <FileDown className="w-4 h-4" />
            <span>Télécharger le PDF</span>
          </button>

          <button
            id="archive-print-button"
            type="button"
            onClick={handlePrint}
            disabled={isPrinting}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:opacity-60 text-white font-bold text-sm transition-all shadow-sm cursor-pointer"
          >
            <Printer className="w-4 h-4 text-emerald-400" />
            <span>Imprimer</span>
          </button>
        </div>
      </div>

      {/* Pied de page officiel visible uniquement sur le PDF imprimé */}
      <div className="print-only pt-4 border-t border-slate-200 text-center text-[10px] text-slate-400">
        ALODO MPME · Rapport de diagnostic généré pour {result.enterprise.name} ({result.enterprise.location}) · alodotech.com
      </div>
    </div>
  );
};
