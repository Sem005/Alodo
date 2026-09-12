import { Dimension, Question } from '../types';

export const DIMENSIONS: Record<string, Dimension> = {
  finance: {
    id: 'finance',
    name: 'Finance & Trésorerie',
    tagline: 'Rentabilité, cash-flow et traçabilité financière',
    description: 'Mesure la capacité de la MPME à suivre ses marges, piloter son cash au jour le jour et séparer patrimoine personnel et professionnel.',
    iconName: 'Wallet',
    color: {
      badge: 'bg-emerald-100 text-emerald-800 border-emerald-200',
      text: 'text-emerald-700',
      border: 'border-emerald-500',
      bg: 'bg-emerald-50',
      bar: 'bg-emerald-600',
    },
  },
  commercial: {
    id: 'commercial',
    name: 'Commercial & Ventes',
    tagline: 'Acquisition, conversion, fidélisation et créances',
    description: 'Évalue les mécanismes d\'attraction des clients, la diversification des canaux de vente et la maîtrise des crédits clients.',
    iconName: 'TrendingUp',
    color: {
      badge: 'bg-blue-100 text-blue-800 border-blue-200',
      text: 'text-blue-700',
      border: 'border-blue-500',
      bg: 'bg-blue-50',
      bar: 'bg-blue-600',
    },
  },
  digitalisation: {
    id: 'digitalisation',
    name: 'Digitalisation & Outils',
    tagline: 'Outils numériques, paiements mobiles et productivité',
    description: 'Analyse l\'intégration d\'outils modernes (WhatsApp Business, Mobile Money, tableurs, cloud) dans la gestion quotidienne de l\'activité.',
    iconName: 'Smartphone',
    color: {
      badge: 'bg-indigo-100 text-indigo-800 border-indigo-200',
      text: 'text-indigo-700',
      border: 'border-indigo-500',
      bg: 'bg-indigo-50',
      bar: 'bg-indigo-600',
    },
  },
};

export const QUESTIONS: Question[] = [
  // --- DIMENSION 1: FINANCE ---
  {
    id: 'fin_separation',
    dimensionId: 'finance',
    orderNumber: 1,
    title: 'Comment gérez-vous la frontière entre vos finances personnelles et celles de l’entreprise ?',
    subtitle: 'La confusion entre caisse personnelle et professionnelle est le 1er facteur d\'asphyxie de trésorerie des MPME.',
    contextNote: 'Indiquez la situation qui décrit le plus fidèlement votre pratique réelle au quotidien.',
    type: 'single_choice',
    options: [
      {
        id: 'fin_sep_mixed',
        label: 'Totale confusion : une seule poche / un seul compte pour les dépenses du foyer et de l’activité',
        description: 'Les recettes payent indifféremment les factures de la maison et les fournisseurs.',
        score: 15,
      },
      {
        id: 'fin_sep_informal',
        label: 'Comptes partiellement distincts mais prélèvements fréquents sans traçabilité',
        description: 'Un compte ou SIM Mobile Money dédié, mais des retraits réguliers non comptabilisés pour urgences persos.',
        score: 45,
      },
      {
        id: 'fin_sep_tracked',
        label: 'Comptes bien distincts avec salaire fixe ou prélèvements formellement notés',
        description: 'L’argent de l’entreprise ne sert qu’à l’entreprise, et le gérant perçoit une rémunération définie.',
        score: 85,
      },
      {
        id: 'fin_sep_rigorous',
        label: 'Comptes bancaires/MoMo marchands 100% séparés et validés par un suivi comptable régulier',
        description: 'Politique stricte de gestion, pièces justificatives systématiques et seuil de sécurité en trésorerie.',
        score: 100,
        isHighlight: true,
      },
    ],
  },
  {
    id: 'fin_cash_tracking',
    dimensionId: 'finance',
    orderNumber: 2,
    title: 'À quelle fréquence effectuez-vous le pointage et le calcul de vos marges et de votre trésorerie ?',
    subtitle: 'Connaître son solde disponible réel permet d\'éviter les ruptures de stock inattendues et les défauts de paiement.',
    contextNote: 'Le pointage inclut le rapprochement entre entrées d\'argent, sorties et stock restant.',
    type: 'single_choice',
    options: [
      {
        id: 'fin_track_rare',
        label: 'Rarement ou uniquement en cas d’urgence / fin d’année',
        description: 'Vous pilotez "à vue", selon l’argent liquide restant en caisse le soir.',
        score: 20,
      },
      {
        id: 'fin_track_monthly',
        label: 'Une fois par mois ou par quinzaine',
        description: 'Bilan mensuel des dépenses et des recettes globales sans calcul précis des marges nettes par produit.',
        score: 55,
      },
      {
        id: 'fin_track_weekly',
        label: 'Chaque semaine avec un relevé clair des marges et du fonds de roulement',
        description: 'Point hebdomadaire sur le cash disponible, les dettes fournisseurs et les échéances.',
        score: 85,
      },
      {
        id: 'fin_track_daily',
        label: 'Quotidiennement avec solde de clôture et suivi automatisé ou semi-automatisé',
        description: 'Pointage rigoureux en fin de journée (ventes, charges, encaissements MoMo/cash).',
        score: 100,
        isHighlight: true,
      },
    ],
  },
  {
    id: 'fin_forecast_scale',
    dimensionId: 'finance',
    orderNumber: 3,
    title: 'Quel est votre niveau de visibilité financière prévisionnelle pour les 3 prochains mois ?',
    subtitle: 'Pouvez-vous anticiper vos besoins en cash pour réapprovisionner ou honorer vos charges fixes ?',
    contextNote: 'Évaluez de 1 (navigation à vue totale) à 5 (prévisions écrites et scénarios de trésorerie maîtrisés).',
    type: 'scale_1_5',
    scaleMinLabel: '1 : Aucune visibilité, on improvise au jour le jour',
    scaleMaxLabel: '5 : Prévisionnel clair sur 90 jours avec marge de sécurité',
  },

  // --- DIMENSION 2: COMMERCIAL ---
  {
    id: 'com_channels',
    dimensionId: 'commercial',
    orderNumber: 4,
    title: 'Quels sont vos canaux prépondérants d’acquisition de nouveaux clients ?',
    subtitle: 'Une entreprise dépendante d’un seul canal ou du bouche-à-oreille passif est particulièrement vulnérable.',
    contextNote: 'Sélectionnez le mode opératoire dominant pour vos ventes.',
    type: 'single_choice',
    options: [
      {
        id: 'com_passif',
        label: 'Bouche-à-oreille passif ou passage devant la boutique sans démarche active',
        description: 'Les clients viennent par hasard ou par recommandation sans plan de prospection.',
        score: 25,
      },
      {
        id: 'com_intermittent',
        label: 'Démarchage direct ponctuel ou publications occasionnelles sur réseaux sociaux',
        description: 'Des efforts quand l’activité baisse, mais pas de prospection continue.',
        score: 60,
      },
      {
        id: 'com_structured',
        label: 'Stratégie omnicanale active (WhatsApp Business, catalogue digital, parrainage structuré)',
        description: 'Relances régulières de base de données clients, promotions ciblées et présence active.',
        score: 90,
      },
      {
        id: 'com_diversified',
        label: 'Canaux diversifiés (physique + digital + partenariats B2B) avec suivi du taux de conversion',
        description: 'Offres formalisées, acquisition prévisible et suivi rigoureux de chaque opportunité commerciale.',
        score: 100,
        isHighlight: true,
      },
    ],
  },
  {
    id: 'com_credit_mgmt',
    dimensionId: 'commercial',
    orderNumber: 5,
    title: 'Comment maîtrisez-vous les ventes à crédit et les créances clients ?',
    subtitle: 'Dans le contexte ouest-africain, le crédit informel non cadré est l’un des plus grands freins à la trésorerie.',
    contextNote: 'Cochez toutes les pratiques et sécurités que vous appliquez réellement (choix multiple).',
    type: 'multiple_choice',
    options: [
      {
        id: 'opt_strict_limit',
        label: 'Plafond strict de crédit accordé par client ou acompte obligatoire minimum de 50%',
        description: 'Refus de livrer sans garantie ou seuil d\'encours maximal fixé.',
        score: 30,
      },
      {
        id: 'opt_written_records',
        label: 'Registre écrit (numérique ou papier) horodaté avec dates d’échéances précises',
        description: 'Pas d\'accords oraux : chaque montant est consigné avec accusé de réception.',
        score: 25,
      },
      {
        id: 'opt_automated_reminders',
        label: 'Relances systématiques et pré-échéances (par SMS, appel ou WhatsApp programmé)',
        description: 'Rappels bienveillants mais stricts avant ou dès le premier jour de retard.',
        score: 25,
      },
      {
        id: 'opt_zero_tolerance',
        label: 'Blocage immédiat des nouvelles commandes tant que l’ancienne ardoise n’est pas soldée',
        description: 'Discipline stricte empêchant l’accumulation des dettes insolvables.',
        score: 20,
      },
    ],
  },
  {
    id: 'com_retention_scale',
    dimensionId: 'commercial',
    orderNumber: 6,
    title: 'Quelle est la récurrence de vos clients existants et votre capacité de fidélisation ?',
    subtitle: 'Conserver un client existant coûte 5 fois moins cher que d’en acquérir un nouveau.',
    contextNote: 'Évaluez de 1 (clients "one-shot" jamais revus) à 5 (base fidèle générant >60% du chiffre d’affaires récurrent).',
    type: 'scale_1_5',
    scaleMinLabel: '1 : Chaque mois est une remise à zéro complète',
    scaleMaxLabel: '5 : Forte fidélité avec portefeuille récurrent solide et suivi',
  },

  // --- DIMENSION 3: DIGITALISATION ---
  {
    id: 'dig_tools',
    dimensionId: 'digitalisation',
    orderNumber: 7,
    title: 'Quel est le support principal de gestion de vos opérations (ventes, stocks, commandes) ?',
    subtitle: 'La transition du cahier papier vers des outils numériques fiables permet de scaler et de préparer le financement.',
    contextNote: 'Identifiez votre outil de référence utilisé au quotidien.',
    type: 'single_choice',
    options: [
      {
        id: 'dig_paper_memory',
        label: 'Cahier papier basique, bloc-notes ou gestion de mémoire',
        description: 'Risque élevé de perte d\'informations, de ratures ou de falsification involontaire.',
        score: 20,
      },
      {
        id: 'dig_basic_sheet',
        label: 'Tableur classique (Excel / Google Sheets) ou notes sur smartphone',
        description: 'Quelques fichiers de synthèse tenus de temps en temps par le gérant.',
        score: 55,
      },
      {
        id: 'dig_specialized_app',
        label: 'Application mobile de gestion / caisse dédiée (ex: micro-ERP, appli de facturation, point de vente)',
        description: 'Enregistrement direct au moment de la vente avec édition de reçus/factures.',
        score: 90,
      },
      {
        id: 'dig_integrated_system',
        label: 'Solution connectée avec synchronisation cloud et gestion multi-utilisateurs',
        description: 'Accès en temps réel aux données de vente, stock et trésorerie depuis n\'importe où.',
        score: 100,
        isHighlight: true,
      },
    ],
  },
  {
    id: 'dig_momo_payments',
    dimensionId: 'digitalisation',
    orderNumber: 8,
    title: 'Quelles solutions de paiement digitalisées proposez-vous à vos clients ?',
    subtitle: 'L\'encaissement sans friction par Mobile Money accélère les transactions et sécurise les flux contre le vol.',
    contextNote: 'Sélectionnez tous les moyens de paiement que votre entreprise utilise activement.',
    type: 'multiple_choice',
    options: [
      {
        id: 'pay_momo_merchant',
        label: 'Compte Marchand officiel Mobile Money (MTN MoMo Pro, Moov Money Pro, Wave Business)',
        description: 'Séparation du compte personnel et taux de rejet quasi nul.',
        score: 35,
      },
      {
        id: 'pay_qr_code',
        label: 'Paiement instantané par QR Code ou lien de paiement sécurisé à distance',
        description: 'Permet à vos clients distants de régler leurs achats avant expédition.',
        score: 25,
      },
      {
        id: 'pay_bank_transfer',
        label: 'Virement bancaire / carte bancaire pour commandes de volume ou clients B2B',
        description: 'Traçabilité bancaire facilitant l’accès futur aux crédits d’investissement.',
        score: 25,
      },
      {
        id: 'pay_pos_terminal',
        label: 'Terminal TPE ou intégration API de paiement sur boutique/catalogue',
        description: 'Solution professionnelle d\'encaissement instantané sur place ou en ligne.',
        score: 15,
      },
    ],
  },
  {
    id: 'dig_data_backup',
    dimensionId: 'digitalisation',
    orderNumber: 9,
    title: 'Comment assurez-vous la sauvegarde et la pérennité des données de votre entreprise ?',
    subtitle: 'En cas de perte ou de vol de votre téléphone ou destruction du cahier, votre activité peut-elle survivre ?',
    contextNote: 'Le niveau de résilience digitale protège la valeur de l’entreprise.',
    type: 'single_choice',
    options: [
      {
        id: 'bak_none',
        label: 'Aucune sauvegarde : tout est sur un seul carnet physique ou un unique téléphone',
        description: 'Risque critique : la perte de l’appareil ou du carnet anéantit l’historique des clients et dettes.',
        score: 10,
      },
      {
        id: 'bak_manual',
        label: 'Sauvegarde manuelle ponctuelle (photos des carnets ou copie sur clé USB de temps en temps)',
        description: 'Faible régularité, données souvent obsolètes de plusieurs semaines.',
        score: 50,
      },
      {
        id: 'bak_cloud_auto',
        label: 'Sauvegarde automatique dans le Cloud (Google Drive, WhatsApp Cloud, sauvegarde appli)',
        description: 'Restauration possible en moins d\'une heure sur un nouvel appareil sans perte d\'activité.',
        score: 95,
        isHighlight: true,
      },
      {
        id: 'bak_enterprise',
        label: 'Sauvegarde Cloud sécurisée avec droits d’accès contrôlés pour l’équipe',
        description: 'Procédure formelle de continuité d\'activité et protection des données clients.',
        score: 100,
      },
    ],
  },
];

export const INITIAL_PROFILE = {
  name: 'Bénin Agro & Retail',
  sector: 'Commerce & Distribution',
  location: 'Cotonou, Bénin',
  yearsOfOperation: '2 - 5 ans',
  employeeCount: '3 à 10 employés',
};

export const SAMPLE_PROFILES = [
  {
    name: 'Atelier Kêdji Couture',
    sector: 'Artisanat & Mode',
    location: 'Cotonou (Cadjehoun)',
    yearsOfOperation: '3 ans',
    employeeCount: '4 employés',
  },
  {
    name: 'Dahomey Fruits & Jus',
    sector: 'Agro-alimentaire & Transformation',
    location: 'Abomey-Calavi',
    yearsOfOperation: '2 ans',
    employeeCount: '6 employés',
  },
  {
    name: 'ProximTech Services',
    sector: 'Services Informatiques & B2B',
    location: 'Porto-Novo',
    yearsOfOperation: '1 an',
    employeeCount: '2 employés',
  },
];
