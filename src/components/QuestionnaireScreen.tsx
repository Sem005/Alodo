import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  HelpCircle,
  Sparkles,
  Wallet,
  TrendingUp,
  Smartphone,
} from 'lucide-react';
import { DimensionId, Question, ResponsesState } from '../types';
import { DIMENSIONS, QUESTIONS } from '../data/diagnosticData';

interface QuestionnaireScreenProps {
  currentIndex: number;
  responses: ResponsesState;
  onAnswer: (questionId: string, value: any) => void;
  onNext: () => void;
  onPrev: () => void;
  onSubmit: () => void;
}

export const QuestionnaireScreen: React.FC<QuestionnaireScreenProps> = ({
  currentIndex,
  responses,
  onAnswer,
  onNext,
  onPrev,
  onSubmit,
}) => {
  const currentQuestion = QUESTIONS[currentIndex];
  const dimension = DIMENSIONS[currentQuestion.dimensionId];
  const totalQuestions = QUESTIONS.length;
  const progressPercent = Math.round(((currentIndex + 1) / totalQuestions) * 100);

  // Dimension sub-progress (e.g. 2/3 for current dimension)
  const questionsInCurrentDim = QUESTIONS.filter(
    (q) => q.dimensionId === currentQuestion.dimensionId
  );
  const currentDimIndex = questionsInCurrentDim.findIndex(
    (q) => q.id === currentQuestion.id
  );

  const currentValue = responses[currentQuestion.id];

  // Validation: has user provided an answer for current question?
  const hasAnswer = React.useMemo(() => {
    if (currentValue === undefined || currentValue === null) return false;
    if (currentQuestion.type === 'multiple_choice') {
      return Array.isArray(currentValue) && currentValue.length > 0;
    }
    if (currentQuestion.type === 'scale_1_5') {
      return typeof currentValue === 'number' && currentValue >= 1 && currentValue <= 5;
    }
    return String(currentValue).trim().length > 0;
  }, [currentValue, currentQuestion]);

  const isLastQuestion = currentIndex === totalQuestions - 1;

  // Multiple choice toggle (handles exclusive "*_none" options cleanly)
  const toggleMultiOption = (optId: string) => {
    const existing = Array.isArray(currentValue) ? [...currentValue] : [];
    const isNoneOption = optId.endsWith('_none');

    if (existing.includes(optId)) {
      const next = existing.filter((id) => id !== optId);
      onAnswer(currentQuestion.id, next);
    } else if (isNoneOption) {
      onAnswer(currentQuestion.id, [optId]);
    } else {
      const filtered = existing.filter((id) => !id.endsWith('_none'));
      onAnswer(currentQuestion.id, [...filtered, optId]);
    }
  };

  const renderDimensionIcon = (dimId: DimensionId) => {
    switch (dimId) {
      case 'finance':
        return <Wallet className="w-4 h-4 text-emerald-600" />;
      case 'commercial':
        return <TrendingUp className="w-4 h-4 text-blue-600" />;
      case 'digitalisation':
        return <Smartphone className="w-4 h-4 text-indigo-600" />;
      default:
        return null;
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-6 sm:py-10 space-y-6">
      {/* Progress header */}
      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200 shadow-2xs space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs sm:text-sm">
          <div className="flex items-center gap-2">
            <span className="font-extrabold text-slate-900">
              Question {currentIndex + 1} sur {totalQuestions}
            </span>
            <span className="text-slate-300">|</span>
            <span className="text-slate-500 font-medium">
              {progressPercent}% complété
            </span>
          </div>

          {/* Dimension badge */}
          <div
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${dimension.color.badge}`}
          >
            {renderDimensionIcon(currentQuestion.dimensionId)}
            <span>{dimension.name}</span>
            <span className="opacity-75 font-normal">
              ({currentDimIndex + 1}/{questionsInCurrentDim.length})
            </span>
          </div>
        </div>

        {/* Visual Progress Bar */}
        <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-emerald-600 transition-all duration-300 ease-out rounded-full"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Main Question Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
        <div className="space-y-2">
          <div className="inline-block text-xs uppercase tracking-wider font-extrabold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md">
            Dimension {currentQuestion.dimensionId.toUpperCase()} · Question {currentQuestion.orderNumber}
          </div>

          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 leading-snug">
            {currentQuestion.title}
          </h1>

          <p className="text-sm text-slate-600 leading-relaxed">
            {currentQuestion.subtitle}
          </p>

          <div className="pt-1 flex items-start gap-2 text-xs text-slate-500 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
            <HelpCircle className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
            <span>{currentQuestion.contextNote}</span>
          </div>
        </div>

        {/* Input Types */}
        <div className="space-y-3 pt-2">
          {/* SINGLE CHOICE */}
          {currentQuestion.type === 'single_choice' && (
            <div className="space-y-2.5">
              {currentQuestion.options?.map((option) => {
                const isSelected = currentValue === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => onAnswer(currentQuestion.id, option.id)}
                    className={`w-full text-left p-4 sm:p-5 rounded-2xl border transition-all flex items-start gap-3.5 cursor-pointer ${
                      isSelected
                        ? 'border-emerald-600 bg-emerald-50/60 ring-2 ring-emerald-500/20 shadow-xs'
                        : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/70'
                    }`}
                  >
                    <div
                      className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                        isSelected
                          ? 'border-emerald-600 bg-emerald-600 text-white'
                          : 'border-slate-300 bg-white'
                      }`}
                    >
                      {isSelected && <Check className="w-3.5 h-3.5" />}
                    </div>

                    <div className="space-y-1 flex-1">
                      <div className="text-sm sm:text-base font-semibold text-slate-900 leading-snug">
                        {option.label}
                      </div>
                      {option.description && (
                        <p className="text-xs text-slate-500 leading-relaxed">
                          {option.description}
                        </p>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          )}

          {/* MULTIPLE CHOICE */}
          {currentQuestion.type === 'multiple_choice' && (
            <div className="space-y-2.5">
              <p className="text-xs text-slate-500 italic mb-2">
                (Vous pouvez sélectionner plusieurs réponses qui s'appliquent à votre entreprise)
              </p>
              {currentQuestion.options?.map((option) => {
                const isSelected =
                  Array.isArray(currentValue) && currentValue.includes(option.id);
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => toggleMultiOption(option.id)}
                    className={`w-full text-left p-4 sm:p-5 rounded-2xl border transition-all flex items-start gap-3.5 cursor-pointer ${
                      isSelected
                        ? 'border-emerald-600 bg-emerald-50/60 ring-2 ring-emerald-500/20 shadow-xs'
                        : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/70'
                    }`}
                  >
                    <div
                      className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                        isSelected
                          ? 'border-emerald-600 bg-emerald-600 text-white'
                          : 'border-slate-300 bg-white'
                      }`}
                    >
                      {isSelected && <Check className="w-3.5 h-3.5" />}
                    </div>

                    <div className="space-y-1 flex-1">
                      <div className="text-sm sm:text-base font-semibold text-slate-900 leading-snug">
                        {option.label}
                      </div>
                      {option.description && (
                        <p className="text-xs text-slate-500 leading-relaxed">
                          {option.description}
                        </p>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          )}

          {/* SCALE 1 TO 5 */}
          {currentQuestion.type === 'scale_1_5' && (
            <div className="py-4 space-y-6">
              <div className="grid grid-cols-5 gap-2 sm:gap-4">
                {[1, 2, 3, 4, 5].map((level) => {
                  const isSelected = currentValue === level;
                  return (
                    <button
                      key={level}
                      type="button"
                      onClick={() => onAnswer(currentQuestion.id, level)}
                      className={`py-4 sm:py-6 rounded-2xl border text-center transition-all cursor-pointer flex flex-col items-center justify-center gap-1.5 ${
                        isSelected
                          ? 'border-emerald-600 bg-emerald-600 text-white font-extrabold shadow-md scale-105 ring-2 ring-emerald-400'
                          : 'border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 font-bold'
                      }`}
                    >
                      <span className="text-xl sm:text-2xl">{level}</span>
                      <span className="text-[10px] uppercase font-semibold tracking-wider opacity-80">
                        {level === 1 ? 'Très faible' : level === 5 ? 'Excellente' : `Niveau ${level}`}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Labels for min and max */}
              <div className="flex justify-between gap-4 text-xs text-slate-500 pt-2 border-t border-slate-100">
                <span className="font-medium max-w-[45%]">
                  {currentQuestion.scaleMinLabel}
                </span>
                <span className="font-medium max-w-[45%] text-right text-emerald-700">
                  {currentQuestion.scaleMaxLabel}
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Navigation buttons */}
        <div className="pt-6 border-t border-slate-100 space-y-2">
          <div className="flex items-center justify-between gap-3">
            <button
              id="question-prev-button"
              type="button"
              onClick={onPrev}
              disabled={currentIndex === 0}
              className={`inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl border text-sm font-semibold transition-all ${
                currentIndex === 0
                  ? 'opacity-40 cursor-not-allowed border-slate-200 text-slate-400'
                  : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 cursor-pointer'
              }`}
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Précédent</span>
            </button>

            {isLastQuestion ? (
              <button
                id="question-submit-button"
                type="button"
                onClick={onSubmit}
                disabled={!hasAnswer}
                className={`inline-flex items-center gap-2 px-6 sm:px-8 py-3 rounded-xl font-bold text-sm sm:text-base text-white shadow-md transition-all ${
                  hasAnswer
                    ? 'bg-emerald-600 hover:bg-emerald-700 shadow-emerald-600/30 transform hover:-translate-y-0.5 cursor-pointer'
                    : 'bg-slate-300 cursor-not-allowed shadow-none'
                }`}
              >
                <span>Calculer mon Bilan & Score</span>
                <Sparkles className="w-4 h-4" />
              </button>
            ) : (
              <button
                id="question-next-button"
                type="button"
                onClick={onNext}
                disabled={!hasAnswer}
                className={`inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl font-bold text-sm sm:text-base text-white shadow-md transition-all ${
                  hasAnswer
                    ? 'bg-emerald-600 hover:bg-emerald-700 shadow-emerald-600/25 transform hover:-translate-y-0.5 cursor-pointer'
                    : 'bg-slate-300 cursor-not-allowed shadow-none'
                }`}
              >
                <span>Suivant</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>

          {!hasAnswer && (
            <p className="text-right text-xs text-slate-400">
              Sélectionnez une réponse ci-dessus pour continuer.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
