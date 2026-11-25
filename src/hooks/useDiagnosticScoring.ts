import { useMemo } from 'react';
import { QUESTIONS } from '../data/diagnosticData';
import {
  DiagnosticResult,
  DimensionId,
  DimensionScoreResult,
  EnterpriseProfile,
  ResponsesState,
} from '../types';
import { evaluateAllQuestions } from '../utils/questionEvaluator';
import { calculateDimensionScores } from '../utils/dimensionScorer';
import { determineMaturityOverview, MaturityOverview } from '../utils/maturityClassifier';
import { generateQualitativeAnalysis, QualitativeAnalysis } from '../utils/recommendationEngine';
import { evaluateCohortFit, CohortFitEvaluation } from '../utils/cohortFitEvaluator';

/**
 * ============================================================================
 * Hook 1 : useQuestionScoring
 * ============================================================================
 * Ce hook prend en paramètre les réponses brutes de l'utilisateur et calcule
 * de manière mémoïsée le score normalisé (0 à 100) pour chaque question.
 * 
 * @param responses Les réponses actuelles saisies par l'utilisateur
 * @returns Objet dictionnaire contenant les scores : { [questionId]: score }
 */
export function useQuestionScoring(
  responses: ResponsesState
): Record<string, number> {
  return useMemo(() => {
    return evaluateAllQuestions(QUESTIONS, responses);
  }, [responses]);
}

/**
 * ============================================================================
 * Hook 2 : useDimensionScores
 * ============================================================================
 * Ce hook regroupe les questions par dimension (Finance, Commercial, Digitalisation)
 * et calcule la moyenne, le pourcentage et le niveau d'autonomie (Robuste, etc.).
 * 
 * @param questionScores Dictionnaire des scores par question
 * @returns Résultats détaillés par dimension
 */
export function useDimensionScores(
  questionScores: Record<string, number>
): Record<DimensionId, DimensionScoreResult> {
  return useMemo(() => {
    return calculateDimensionScores(QUESTIONS, questionScores);
  }, [questionScores]);
}

/**
 * ============================================================================
 * Hook 3 : useMaturityClassification
 * ============================================================================
 * Ce hook calcule le score global moyen et qualifie la maturité globale
 * de la MPME en tenant compte des équilibres ou faiblesses clés.
 * 
 * @param enterprise Profil de l'entreprise
 * @param dimensionScores Scores calculés pour les trois dimensions
 */
export function useMaturityClassification(
  enterprise: EnterpriseProfile,
  dimensionScores: Record<DimensionId, DimensionScoreResult>
): MaturityOverview {
  return useMemo(() => {
    return determineMaturityOverview(
      enterprise,
      dimensionScores.finance?.score ?? 0,
      dimensionScores.commercial?.score ?? 0,
      dimensionScores.digitalisation?.score ?? 0
    );
  }, [
    enterprise,
    dimensionScores.finance?.score,
    dimensionScores.commercial?.score,
    dimensionScores.digitalisation?.score,
  ]);
}

/**
 * ============================================================================
 * Hook 4 : useQualitativeAnalysis
 * ============================================================================
 * Ce hook déduit les forces, faiblesses prioritaires et recommandations d'action
 * concrètes à partir des réponses fournies.
 * 
 * @param questionScores Dictionnaire des scores par question
 */
export function useQualitativeAnalysis(
  questionScores: Record<string, number>
): QualitativeAnalysis {
  return useMemo(() => {
    return generateQualitativeAnalysis(questionScores);
  }, [questionScores]);
}

/**
 * ============================================================================
 * Hook 5 : useCohortFit
 * ============================================================================
 * Ce hook évalue la compatibilité avec la cohorte pilote des 20 MPME ALODO TECH.
 * 
 * @param globalScore Score global sur 100
 */
export function useCohortFit(globalScore: number): CohortFitEvaluation {
  return useMemo(() => {
    return evaluateCohortFit(globalScore);
  }, [globalScore]);
}

/**
 * ============================================================================
 * Hook Principal : useDiagnosticResult
 * ============================================================================
 * Hook complet et réutilisable qui orchestre l'ensemble des sous-hooks de scoring
 * pour fournir le résultat complet prêt à l'affichage.
 * 
 * @param enterprise Profil de l'entreprise
 * @param responses Réponses au questionnaire
 * @returns DiagnosticResult complet et mémoïsé
 */
export function useDiagnosticResult(
  enterprise: EnterpriseProfile,
  responses: ResponsesState
): DiagnosticResult {
  // 1. Évaluation mémoïsée des questions
  const questionScores = useQuestionScoring(responses);

  // 2. Agrégation par dimension (Finance, Commercial, Digitalisation)
  const dimensionScores = useDimensionScores(questionScores);

  // 3. Classification globale de maturité
  const maturityOverview = useMaturityClassification(enterprise, dimensionScores);

  // 4. Analyse qualitative (forces, faiblesses, recommandations)
  const qualitativeAnalysis = useQualitativeAnalysis(questionScores);

  // 5. Éligibilité cohorte
  const cohortFit = useCohortFit(maturityOverview.globalScore);

  // 6. Assemblage final
  return useMemo(() => {
    const completedAt = new Date().toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });

    return {
      enterprise,
      completedAt,
      globalScore: maturityOverview.globalScore,
      maturityLabel: maturityOverview.maturityLabel,
      maturityHeadline: maturityOverview.maturityHeadline,
      maturityDescription: maturityOverview.maturityDescription,
      dimensionScores,
      strengths: qualitativeAnalysis.strengths,
      weaknesses: qualitativeAnalysis.weaknesses,
      recommendations: qualitativeAnalysis.recommendations,
      cohortFit,
    };
  }, [
    enterprise,
    maturityOverview,
    dimensionScores,
    qualitativeAnalysis,
    cohortFit,
  ]);
}
