import { DIMENSIONS, QUESTIONS } from '../data/diagnosticData';
import {
  DiagnosticResult,
  DimensionId,
  DimensionScoreResult,
  EnterpriseProfile,
  Recommendation,
  ResponsesState,
} from '../types';

export function calculateDiagnosticResult(
  enterprise: EnterpriseProfile,
  responses: ResponsesState
): DiagnosticResult {
  const dimensionAccumulator: Record<
    DimensionId,
    { total: number; count: number }
  > = {
    finance: { total: 0, count: 0 },
    commercial: { total: 0, count: 0 },
    digitalisation: { total: 0, count: 0 },
  };

  const questionScores: Record<string, number> = {};

  QUESTIONS.forEach((q) => {
    const rawVal = responses[q.id];
    let score = 0;

    if (q.type === 'single_choice') {
      const selected = q.options?.find((o) => o.id === rawVal);
      score = selected ? selected.score : 0;
    } else if (q.type === 'scale_1_5') {
      const num = typeof rawVal === 'number' ? rawVal : Number(rawVal) || 1;
      score = Math.min(100, Math.max(20, num * 20));
    } else if (q.type === 'multiple_choice') {
      const selectedIds = Array.isArray(rawVal) ? rawVal : [];
      let sum = 0;
      selectedIds.forEach((id) => {
        const opt = q.options?.find((o) => o.id === id);
        if (opt) sum += opt.score;
      });
      score = Math.min(100, sum);
    }

    questionScores[q.id] = score;
    dimensionAccumulator[q.dimensionId].total += score;
    dimensionAccumulator[q.dimensionId].count += 1;
  });

  // Calculate per dimension score
  const dimensionScores: Record<DimensionId, DimensionScoreResult> = {} as any;

  (Object.keys(dimensionAccumulator) as DimensionId[]).forEach((dimId) => {
    const data = dimensionAccumulator[dimId];
    const avgScore = data.count > 0 ? Math.round(data.total / data.count) : 0;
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

    dimensionScores[dimId] = {
      dimension: dim,
      score: avgScore,
      percentage: avgScore,
      level,
      summary,
    };
  });

  const finScore = dimensionScores.finance.score;
  const comScore = dimensionScores.commercial.score;
  const digScore = dimensionScores.digitalisation.score;

  const globalScore = Math.round((finScore + comScore + digScore) / 3);

  // Maturity classification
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

  // Strengths & Weaknesses deduction
  const strengths: string[] = [];
  const weaknesses: string[] = [];
  const recommendations: Recommendation[] = [];

  // Finance analysis
  if (questionScores['fin_separation'] >= 80) {
    strengths.push('Séparation saine et claire entre patrimoine personnel et trésorerie de l’entreprise.');
  } else {
    weaknesses.push('Mélange dangereux entre dépenses du ménage et caisse professionnelle.');
    recommendations.push({
      id: 'rec_fin_1',
      dimensionId: 'finance',
      priority: 'Priorité Haute',
      title: 'Formaliser un compte dédié et s\'allouer une rémunération fixe',
      action: 'Ouvrir une SIM Mobile Money ou compte bancaire 100% réservé à l’entreprise et définir une allocation mensuelle fixe pour le gérant au lieu de puiser dans la caisse.',
      impact: 'Arrête l’hémorragie de trésorerie invisible et donne de la crédibilité vis-à-vis des banques et de l’écosystème ALODO.',
    });
  }

  if (questionScores['fin_cash_tracking'] >= 80) {
    strengths.push('Suivi rigoureux et fréquent des marges et du solde de caisse.');
  } else {
    weaknesses.push('Pilotage de trésorerie "à vue" sans visibilité sur le point mort et le fonds de roulement.');
    recommendations.push({
      id: 'rec_fin_2',
      dimensionId: 'finance',
      priority: 'Priorité Haute',
      title: 'Instaurer le pointage de caisse hebdomadaire obligatoire',
      action: 'Adopter une grille standardisée des entrées/sorties pour rapprocher chaque vendredi les encaissements réels et les factures fournisseurs dues.',
      impact: 'Prévention des ruptures de liquidités 30 jours à l’avance.',
    });
  }

  // Commercial analysis
  if (questionScores['com_channels'] >= 80) {
    strengths.push('Acquisition commerciale active et multicanale (présence digitale et prospection structurée).');
  } else {
    weaknesses.push('Dépendance excessive au bouche-à-oreille passif et au passage physique aléatoire.');
    recommendations.push({
      id: 'rec_com_1',
      dimensionId: 'commercial',
      priority: 'Moyen Terme',
      title: 'Activer WhatsApp Business et un catalogue produit numérique',
      action: 'Structurer vos offres avec tarifs transparents sur WhatsApp Business, créer un fichier de contacts clients qualifiés et programmer un message promotionnel bimensuel.',
      impact: 'Augmentation estimée de +25% du réachat chez les clients dormants.',
    });
  }

  if (questionScores['com_credit_mgmt'] >= 60) {
    strengths.push('Politique de crédit client encadrée avec plafonnement ou relances formalisées.');
  } else {
    weaknesses.push('Gestion trop permissive des ventes à crédit causant des impayés non maîtrisés.');
    recommendations.push({
      id: 'rec_com_2',
      dimensionId: 'commercial',
      priority: 'Priorité Haute',
      title: 'Instaurer la règle de l’acompte de 50% et le verrouillage des créances',
      action: 'Refuser toute livraison à crédit supérieur à 7 jours et consigner chaque dette avec signature/accord écrit avant validation.',
      impact: 'Réduction immédiate de 40% des créances douteuses.',
    });
  }

  // Digitalisation analysis
  if (questionScores['dig_tools'] >= 80) {
    strengths.push('Utilisation d’outils digitaux modernes pour la saisie des ventes et la gestion des stocks.');
  } else {
    weaknesses.push('Usage exclusif du cahier papier ou de la mémoire sans archivage pérenne.');
    recommendations.push({
      id: 'rec_dig_1',
      dimensionId: 'digitalisation',
      priority: 'Priorité Haute',
      title: 'Migrer du cahier de caisse vers une application mobile de gestion de caisse',
      action: 'Tester une application légère sur smartphone pour enregistrer les encaissements quotidiens et obtenir des graphiques automatiques en fin de journée.',
      impact: 'Gain de 4 heures de saisie par semaine et historique infalsifiable.',
    });
  }

  if (questionScores['dig_momo_payments'] >= 50) {
    strengths.push('Acceptation fluide des paiements numériques (Mobile Money Marchand, QR Code ou virements).');
  } else {
    weaknesses.push('Manque d’infrastructures de paiement Mobile Money professionnel (comptes marchands dédiés).');
    recommendations.push({
      id: 'rec_dig_2',
      dimensionId: 'digitalisation',
      priority: 'Moyen Terme',
      title: 'Souscrire à un compte Mobile Money Marchand officiel (MTN / Moov)',
      action: 'Séparer le compte personnel du compte marchand, afficher le QR Code de paiement en point de vente et dans les échanges WhatsApp.',
      impact: 'Traçabilité des encaissements et suppression des frais de retrait personnels.',
    });
  }

  if (questionScores['dig_data_backup'] >= 80) {
    strengths.push('Résilience des données d’exploitation grâce à une sauvegarde Cloud automatisée.');
  } else {
    weaknesses.push('Vulnérabilité critique aux pertes de données (aucun backup en cas de vol/panne de téléphone).');
    recommendations.push({
      id: 'rec_dig_3',
      dimensionId: 'digitalisation',
      priority: 'Priorité Haute',
      title: 'Activer la sauvegarde Cloud automatique sur smartphone et tableur',
      action: 'Configurer la synchronisation Google Drive / Cloud pour les carnets d\'adresses clients, reçus et inventaires.',
      impact: 'Continuité d’activité garantie en cas de sinistre ou changement de terminal.',
    });
  }

  // Ensure minimum feedback items
  if (strengths.length === 0) {
    strengths.push('Forte résilience du dirigeant et ancrage dans l’économie réelle.');
    strengths.push('Prise de conscience de la nécessité de structuration par la démarche ALODO.');
  }
  if (weaknesses.length === 0) {
    weaknesses.push('Nécessite une automatisation plus poussée pour préparer le passage à l’échelle.');
  }

  // Determine cohort fit
  let cohortStatus: DiagnosticResult['cohortFit']['status'] = 'Éligible Cohorte ALODO 20';
  let cohortMessage = '';

  if (globalScore >= 40 && globalScore <= 82) {
    cohortStatus = 'Éligible Cohorte ALODO 20';
    cohortMessage = 'Profil idéal pour le programme ALODO MPME ! Votre entreprise dispose d\'une activité économique réelle avérée, et les 3 mois d\'accompagnement sur mesure permettront de combler rapidement les freins identifiés pour vous ouvrir l\'accès au financement.';
  } else if (globalScore < 40) {
    cohortStatus = 'Accompagnement d\'urgence requis';
    cohortMessage = 'Votre entreprise nécessite un mentorat préalable sur la séparation des comptes et les bases de la tenue de caisse avant d\'intégrer l\'accélération intensive de la cohorte.';
  } else {
    cohortStatus = 'Autonome';
    cohortMessage = 'Votre niveau de structuration est déjà très avancé. Vous êtes directement éligible aux modules de mise en relation avec nos partenaires financiers et fonds d’investissement.';
  }

  return {
    enterprise,
    completedAt: new Date().toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }),
    globalScore,
    maturityLabel,
    maturityHeadline,
    maturityDescription,
    dimensionScores,
    strengths: strengths.slice(0, 4),
    weaknesses: weaknesses.slice(0, 4),
    recommendations: recommendations.slice(0, 4),
    cohortFit: {
      status: cohortStatus,
      message: cohortMessage,
    },
  };
}
