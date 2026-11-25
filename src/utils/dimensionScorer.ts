import { DIMENSIONS } from '../data/diagnosticData';
import { DimensionId, DimensionScoreResult, Question } from '../types';

/**
 * Interface intermédiaire pour l'accumulation des scores par dimension.
 */
export interface DimensionAccumulator {
  totalScore: number;
  questionCount: number;
}

/**
 * Calcule la moyenne pondérée et le niveau d'autonomie pour chaque dimension (Finance, Commercial, Digitalisation).
 * 
 * Niveaux attribués :
 * - >= 80 : 'Robuste'
 * - >= 60 : 'En consolidation'
 * - >= 40 : 'Fragile'
 * - < 40  : 'Critique'
 */
export function calculateDimensionScores(
  questions: Question[],
  questionScores: Record<string, number>
): Record<DimensionId, DimensionScoreResult> {
  const accumulators: Record<DimensionId, DimensionAccumulator> = {
    finance: { totalScore: 0, questionCount: 0 },
    commercial: { totalScore: 0, questionCount: 0 },
    digitalisation: { totalScore: 0, questionCount: 0 },
  };

  // 1. Agréger les scores obtenus par dimension
  questions.forEach((q) => {
    const score = questionScores[q.id] ?? 0;
    accumulators[q.dimensionId].totalScore += score;
    accumulators[q.dimensionId].questionCount += 1;
  });

  // 2. Produire le rapport détaillé pour chaque dimension
  const results: Partial<Record<DimensionId, DimensionScoreResult>> = {};

  (Object.keys(accumulators) as DimensionId[]).forEach((dimId) => {
    const data = accumulators[dimId];
    const avgScore = data.questionCount > 0 ? Math.round(data.totalScore / data.questionCount) : 0;
    const dim = DIMENSIONS[dimId];

    let level: DimensionScoreResult['level'] = 'Fragile';
    let summary = '';

    if (avgScore >= 80) {
      level = 'Robuste';
      summary = `Excellente maîtrise des fondamentaux ${dim.name.toLowerCase()}. Votre système est reproductible et prêt à accueillir plus de volume.`;
    } else if (avgScore >= 60) {
      level = 'En consolidation';
      summary = `Bonne base établie en ${dim.name.toLowerCase()}, mais des failles subsistent lors des pics d'activité ou en cas d'imprévu.`;
    } else if (avgScore >= 40) {
      level = 'Fragile';
      summary = `Pratiques informelles encore dominantes. Des risques de perte financière ou d'opportunités commerciales non exploitées.`;
    } else {
      level = 'Critique';
      summary = `Niveau de risque élevé. L'absence de formalisation dans ce volet met directement en péril la pérennité de l'entreprise.`;
    }

    results[dimId] = {
      dimension: dim,
      score: avgScore,
      percentage: avgScore,
      level,
      summary,
    };
  });

  return results as Record<DimensionId, DimensionScoreResult>;
}
