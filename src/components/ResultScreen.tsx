import React from 'react';
import {
  Sparkles,
  Printer,
  RotateCcw,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  TrendingUp,
  Wallet,
  Smartphone,
  Award,
  Calendar,
  Building,
  MapPin,
  Users,
  ChevronRight,
  ExternalLink,
  BookOpen,
} from 'lucide-react';
import { DiagnosticResult, DimensionId } from '../types';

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
  const handlePrint = () => {
    window.print();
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
    <div className="max-w-4xl mx-auto px-4 py-8 sm:py-12 space-y-8">
      {/* Action Toolbar (Hidden in print) */}
      <div className="no-print flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-xs sm:text-sm font-bold text-slate-800">
            Rapport de Diagnostic ALODO MPME finalisé
          </span>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            id="print-report-button"
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors cursor-pointer"
          >
            <Printer className="w-4 h-4 text-slate-600" />
            <span>Imprimer / PDF</span>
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

      {/* Enterprise Header Badge */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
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
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Points forts */}
        <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200 shadow-2xs space-y-4">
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
        <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200 shadow-2xs space-y-4">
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
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-5">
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
              className="p-4 sm:p-5 rounded-2xl border border-slate-200 hover:border-emerald-300 bg-white transition-all space-y-2.5"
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

      {/* Cohort fit & ALODO TECH Programme Next Steps */}
      <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white rounded-3xl p-6 sm:p-8 shadow-md space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-semibold border border-emerald-400/30">
              <Award className="w-3.5 h-3.5" />
              <span>Cohorte ALODO 20 MPME</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight">
              Admissibilité au Programme d'Accompagnement
            </h2>
          </div>

          <div className="bg-white/10 px-4 py-2 rounded-xl text-center backdrop-blur-xs border border-white/10">
            <span className="text-xs text-slate-300 block">Statut calculé :</span>
            <span className="text-sm font-extrabold text-emerald-400">
              {result.cohortFit.status}
            </span>
          </div>
        </div>

        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
          {result.cohortFit.message}
        </p>

        <div className="no-print pt-2 flex flex-col sm:flex-row items-center gap-3">
          <button
            id="apply-cohort-button"
            type="button"
            onClick={() =>
              alert(
                `Félicitations ! Le dossier de candidature pour « ${result.enterprise.name} » avec un score de ${result.globalScore}/100 a été pré-enregistré pour la sélection de la Cohorte ALODO MPME.`
              )
            }
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold text-sm transition-all shadow-md cursor-pointer"
          >
            <span>Confirmer ma candidature à la Cohorte (20 places)</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            id="methodology-button"
            type="button"
            onClick={onOpenReadme}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-white/10 hover:bg-white/15 text-white font-medium text-xs sm:text-sm border border-white/10 transition-colors cursor-pointer"
          >
            <BookOpen className="w-4 h-4 text-emerald-400" />
            <span>Lire la note de méthode & Choix techniques</span>
          </button>
        </div>
      </div>
    </div>
  );
};
