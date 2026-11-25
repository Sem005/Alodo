import { EnterpriseProfile } from '../types';

export interface MaturityOverview {
  globalScore: number;
  maturityLabel: string;
  maturityHeadline: string;
  maturityDescription: string;
}

/**
 * Détermine le profil de maturité global de l'entreprise en croisant le score moyen
 * avec les déséquilibres éventuels entre Finance et Dynamique commerciale.
 * 
 * @param enterprise Profil de l'entreprise (nom, secteur, etc.)
 * @param finScore Score en Finance (0-100)
 * @param comScore Score en Commercial (0-100)
 * @param digScore Score en Digitalisation (0-100)
 */
export function determineMaturityOverview(
  enterprise: EnterpriseProfile,
  finScore: number,
  comScore: number,
  digScore: number
): MaturityOverview {
  // Score global pondéré à parts égales sur les 3 piliers opérationnels
  const globalScore = Math.round((finScore + comScore + digScore) / 3);

  let maturityLabel = '';
  let maturityHeadline = '';
  let maturityDescription = '';

  if (globalScore >= 80) {
    maturityLabel = 'Maturité Avancée · Prêt à l’Accélération';
    maturityHeadline = 'Excellente maturité opérationnelle et digitale';
    maturityDescription = `${enterprise.name} dispose d'une assise solide avec des processus formalisés. Votre entreprise possède les prérequis idéaux pour solliciter des financements structurés ou des partenariats d'envergure.`;
  } else if (globalScore >= 60) {
    maturityLabel = 'Opérationnel & En Structuration';
    if (comScore > finScore) {
      maturityHeadline = 'Bonne dynamique commerciale, mais rigueur financière à consolider';
    } else if (finScore > comScore) {
      maturityHeadline = 'Bonne maîtrise budgétaire, mais potentiel commercial sous-exploité';
    } else {
      maturityHeadline = 'Équilibre prometteur avec plusieurs leviers d’optimisation';
    }
    maturityDescription = `${enterprise.name} génère de l'activité réelle, mais sa dépendance aux méthodes informelles et au bouche-à-oreille limite son expansion sans risque. Le passage aux outils ALODO débloquera des gains d'efficacité immédiats.`;
  } else if (globalScore >= 40) {
    maturityLabel = 'Stade Émergent · Vulnérabilité Opérationnelle';
    maturityHeadline = 'Potentiel avéré, mais fragilités structurelles critiques';
    maturityDescription = `Votre entreprise existe et produit de la valeur, mais les flux financiers et clients sont gérés de manière trop artisanale. Une rupture de trésorerie ou une perte de données peut survenir à tout moment.`;
  } else {
    maturityLabel = 'Amorçage / Mode Survie Informel';
    maturityHeadline = 'Urgence de structuration des bases vitales';
    maturityDescription = `Les frontières entre l'entreprise et la sphère personnelle sont quasi inexistantes. Un accompagnement de proximité est indispensable pour poser les premiers rails de la rentabilité.`;
  }

  return {
    globalScore,
    maturityLabel,
    maturityHeadline,
    maturityDescription,
  };
}
