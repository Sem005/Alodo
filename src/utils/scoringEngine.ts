/**
 * Moteur de Diagnostic & Scoring ALODO MPME
 * 
 * Ce module orchestre le pipeline complet de calcul du diagnostic :
 * 1. Évaluation individuelle des réponses (questionEvaluator)
 * 2. Agrégation et calcul des scores par dimension (dimensionScorer)
 * 3. Classification du profil de maturité global (maturityClassifier)
 * 4. Déduction qualitative des atouts, vulnérabilités et recommandations (recommendationEngine)
 * 5. Diagnostic d'éligibilité au programme Cohorte ALODO 20 (cohortFitEvaluator)
 */

import { QUESTIONS } from '../data/diagnosticData';
import {
  DiagnosticResult,
  EnterpriseProfile,
  ResponsesState,
} from '../types';
import { evaluateAllQuestions } from './questionEvaluator';
import { calculateDimensionScores } from './dimensionScorer';
import { determineMaturityOverview } from './maturityClassifier';
import { generateQualitativeAnalysis } from './recommendationEngine';
import { evaluateCohortFit } from './cohortFitEvaluator';

// Re-export des sous-modules pour faciliter leur réutilisation partout dans l'application ou les tests
export * from './questionEvaluator';
export * from './dimensionScorer';
export * from './maturityClassifier';
export * from './recommendationEngine';
export * from './cohortFitEvaluator';

/**
 * Fonction principale orchestrant le calcul global du diagnostic MPME.
 * 
 * @param enterprise Profil d'identification de l'entreprise
 * @param responses Réponses enregistrées du questionnaire
 * @returns DiagnosticResult complet avec scores, analyses qualitatives et recommandations
 */
export function calculateDiagnosticResult(
  enterprise: EnterpriseProfile,
  responses: ResponsesState
): DiagnosticResult {
  // Étape 1 : Calcul des scores normalisés (0-100) pour chaque question
  const questionScores = evaluateAllQuestions(QUESTIONS, responses);

  // Étape 2 : Calcul des scores agrégés par dimension (Finance, Commercial, Digitalisation)
  const dimensionScores = calculateDimensionScores(QUESTIONS, questionScores);

  // Étape 3 : Détermination du score global et du niveau de maturité
  const { globalScore, maturityLabel, maturityHeadline, maturityDescription } =
    determineMaturityOverview(
      enterprise,
      dimensionScores.finance.score,
      dimensionScores.commercial.score,
      dimensionScores.digitalisation.score
    );

  // Étape 4 : Analyse qualitative (Points forts, Freins critiques et Recommandations priorisées)
  const { strengths, weaknesses, recommendations } =
    generateQualitativeAnalysis(questionScores);

  // Étape 5 : Éligibilité à la Cohorte pilote ALODO 20 MPME
  const cohortFit = evaluateCohortFit(globalScore);

  // Étape 6 : Formatage de la date de passation du diagnostic
  const completedAt = new Date().toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return {
    enterprise,
    completedAt,
    globalScore,
    maturityLabel,
    maturityHeadline,
    maturityDescription,
    dimensionScores,
    strengths,
    weaknesses,
    recommendations,
    cohortFit,
  };
}
