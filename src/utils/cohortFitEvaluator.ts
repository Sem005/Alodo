import { DiagnosticResult } from '../types';

export interface CohortFitEvaluation {
  status: DiagnosticResult['cohortFit']['status'];
  message: string;
}

/**
 * Évalue l'admissibilité de la MPME au programme pilote "Cohorte ALODO 20 MPME".
 * 
 * Critères :
 * - [40 à 82] : Profil cible idéal (activité économique réelle prouvée + potentiel d'accélération élevé sous 3 mois).
 * - < 40 : Vulnérabilité critique nécessitant un mentorat de base préalable sur la séparation des caisses.
 * - > 82 : Maturité avancée / autonome, prête pour la mise en relation financière directe.
 */
export function evaluateCohortFit(globalScore: number): CohortFitEvaluation {
  if (globalScore >= 40 && globalScore <= 82) {
    return {
      status: 'Éligible Cohorte ALODO 20',
      message:
        'Profil idéal pour le programme ALODO MPME ! Votre entreprise dispose d\'une activité économique réelle avérée, et les 3 mois d\'accompagnement sur mesure permettront de combler rapidement les freins identifiés pour vous ouvrir l\'accès au financement.',
    };
  }

  if (globalScore < 40) {
    return {
      status: 'Accompagnement d\'urgence requis',
      message:
        'Votre entreprise nécessite un mentorat préalable sur la séparation des comptes et les bases de la tenue de caisse avant d\'intégrer l\'accélération intensive de la cohorte.',
    };
  }

  return {
    status: 'Autonome',
    message:
      'Votre niveau de structuration est déjà très avancé. Vous êtes directement éligible aux modules de mise en relation avec nos partenaires financiers et fonds d’investissement.',
  };
}
