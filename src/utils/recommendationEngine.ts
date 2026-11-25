import { Recommendation } from '../types';

export interface QualitativeAnalysis {
  strengths: string[];
  weaknesses: string[];
  recommendations: Recommendation[];
}

/**
 * Analyse qualitative des pratiques de la MPME basée sur les scores des questions clés.
 * 
 * Génère :
 * - Les points forts tangibles de l'entreprise
 * - Les freins critiques (au moins une faiblesse comme requis par la section 7.4)
 * - Des recommandations d'actions concrètes, chiffrées et priorisées
 */
export function generateQualitativeAnalysis(
  questionScores: Record<string, number>
): QualitativeAnalysis {
  const strengths: string[] = [];
  const weaknesses: string[] = [];
  const recommendations: Recommendation[] = [];

  // ==========================================
  // 1. Analyse du volet Finance & Trésorerie
  // ==========================================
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

  // ==========================================
  // 2. Analyse du volet Commercial & Ventes
  // ==========================================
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

  // ==========================================
  // 3. Analyse du volet Digitalisation & Outils
  // ==========================================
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

  // Filets de sécurité pour garantir au moins des points d'appui et pistes d'amélioration
  if (strengths.length === 0) {
    strengths.push('Forte résilience du dirigeant et ancrage dans l’économie réelle.');
    strengths.push('Prise de conscience de la nécessité de structuration par la démarche ALODO.');
  }
  if (weaknesses.length === 0) {
    weaknesses.push('Nécessite une automatisation plus poussée pour préparer le passage à l’échelle.');
  }

  return {
    strengths: strengths.slice(0, 4),
    weaknesses: weaknesses.slice(0, 4),
    recommendations: recommendations.slice(0, 4),
  };
}
