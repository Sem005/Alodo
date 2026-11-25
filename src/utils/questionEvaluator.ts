import { Question, QuestionOption, ResponsesState } from '../types';

/**
 * Calcule le score normalisé (0 à 100) pour une question spécifique
 * en fonction du type de réponse de l'utilisateur.
 * 
 * - 'single_choice' : Retourne le score attribué à l'option choisie.
 * - 'scale_1_5' : Convertit une échelle de 1 à 5 en pourcentage de 20% à 100%.
 * - 'multiple_choice' : Additionne les points des options cumulées avec un plafond à 100.
 */
export function calculateQuestionScore(
  question: Question,
  responseValue: string | string[] | number | undefined
): number {
  if (responseValue === undefined || responseValue === null) {
    return 0;
  }

  // 1. Choix unique
  if (question.type === 'single_choice') {
    const selected = question.options?.find((opt: QuestionOption) => opt.id === responseValue);
    return selected ? selected.score : 0;
  }

  // 2. Échelle d'auto-évaluation de 1 à 5
  if (question.type === 'scale_1_5') {
    const num = typeof responseValue === 'number' ? responseValue : Number(responseValue) || 1;
    // 1 -> 20%, 2 -> 40%, 3 -> 60%, 4 -> 80%, 5 -> 100%
    return Math.min(100, Math.max(20, num * 20));
  }

  // 3. Choix multiples cumulables (ex: canaux de vente ou outils utilisés)
  if (question.type === 'multiple_choice') {
    const selectedIds = Array.isArray(responseValue) ? responseValue : [];
    let sum = 0;
    selectedIds.forEach((id) => {
      const opt = question.options?.find((o: QuestionOption) => o.id === id);
      if (opt) sum += opt.score;
    });
    return Math.min(100, sum);
  }

  return 0;
}

/**
 * Calcule les scores individuels de toutes les questions du questionnaire
 * sous forme d'un dictionnaire { [questionId]: score (0 à 100) }.
 */
export function evaluateAllQuestions(
  questions: Question[],
  responses: ResponsesState
): Record<string, number> {
  const scores: Record<string, number> = {};

  questions.forEach((q) => {
    scores[q.id] = calculateQuestionScore(q, responses[q.id]);
  });

  return scores;
}
