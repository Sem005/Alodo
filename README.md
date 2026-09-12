# ALODO MPME — Prototype du Système de Diagnostic de Maturité

> **Exercice de sélection ALODO TECH · Profil Développeur**  
> Candidature : Prototype fonctionnel de l'interface de diagnostic pour MPME  
> Organisation : **ALODO TECH (Bénin / Afrique de l'Ouest)** · [alodotech.com](https://alodotech.com)

---

## 1. Présentation — Qu’avez-vous construit ?

Dans le cadre du programme **ALODO MPME** (destiné à identifier, diagnostiquer et accompagner une première cohorte de 20 MPME à fort potentiel au Bénin et en Afrique de l'Ouest), nous avons conçu et développé un **prototype interactif de diagnostic de maturité opérationnelle et digitale**.

Plutôt qu'un formulaire passif ou générique, ce système simule le cœur du parcours ALODO MPME :
1. **Écran d'Accueil / Onboarding contextualisé** : Présentation du programme, durée (~4 min), promesse de valeur bienveillante et saisie de l'identité de l'entreprise (Nom, secteur d'activité, localisation ex: Cotonou, Porto-Novo, Parakou, effectifs).
2. **Parcours de Diagnostic Interactif (9 questions ciblées)** : Progression visuelle continue ("Question X/9 · Dimension Y"), typologies de questions variées et ergonomiques (cartes de choix uniques, échelles de maturité, choix multiples des pratiques réelles).
3. **Restitution & Bilan de Maturité ALODO** :
   - Score global d'entreprise normalisé sur 100 (ex: 64/100).
   - Décomposition par dimension (Finance, Commercial, Digitalisation).
   - Synthèse exécutive diagnostique (*ex: "Bonne maturité commerciale, mais rigueur financière à consolider"*).
   - Identification automatique des **Points forts** et des **Freins critiques**.
   - **Recommandations concrètes et priorisées**, formulées dans le langage de l'économie réelle (Mobile Money marchand, séparation des comptes pro/perso, WhatsApp Business).
   - Évaluation de l'adéquation avec la **Cohorte des 20 MPME ALODO**.
   - Export / Impression de la fiche de synthèse diagnostique.

---

## 2. Choix Produit — Pourquoi ces dimensions et ces questions ?

Le cahier des charges d'ALODO TECH précise 8 dimensions d'analyse et exige de restreindre le prototype à un **périmètre volontairement ciblé de 6 à 12 questions**.

### Le choix des 3 dimensions :
Nous avons sélectionné le triptyque fondamental de la survie et du passage à l'échelle d'une MPME africaine :
1. **Finance & Trésorerie** (3 questions) : C'est le talon d'Achille n°1 des entrepreneurs locaux. Sans séparation stricte de la caisse personnelle et professionnelle, et sans pointage de caisse régulier, l'entreprise meurt souvent de crise de liquidité malgré un carnet de commandes plein.
2. **Commercial & Ventes** (3 questions) : Le moteur de croissance. Nous évaluons la dépendance au bouche-à-oreille passif, la diversification multicanale et surtout **la gestion des ventes à crédit (les ardoises clients)**, fléau majeur de la trésorerie des MPME au Bénin.
3. **Digitalisation & Outils** (3 questions) : Le levier d'efficacité et de transparence. Nous mesurons la transition du carnet papier vers des outils d'enregistrement mobiles, l'intégration des solutions de Mobile Money (MTN MoMo, Moov Money, Wave) et la résilience face à la perte des données.

### Pertinence du panel de 9 questions :
- **Pas de jargon académique** : Les intitulés emploient les termes réels du quotidien ("mélange des poches", "cahier papier", "Mobile Money marchand").
- **Diversité cognitive** : Combinaison de questions à choix unique, choix multiples pondérés et curseurs d'évaluation 1 à 5.
- **Résultat immédiat et explicable** : Chaque réponse possède une pondération transparente permettant de justifier instantanément la note obtenue.

---

## 3. Choix Techniques — Pourquoi cette stack ?

| Technologie | Rôle | Justification |
| :--- | :--- | :--- |
| **React 19 + TypeScript** | Framework & Typage | Robustesse, structure orientée composants réutilisables, sécurité de typage sur le modèle de données des questions et des scores. |
| **Vite 6** | Build & Bundler | Démarrage instantané, compilation ultra-rapide, bundle de production optimisé et léger. |
| **Tailwind CSS v4** | Design System Utility-First | Design fluide, accessible, parfaitement adapté au mobile-first (indispensable au Bénin où >80% du trafic s'effectue sur smartphone). |
| **Lucide React** | Iconographie vectorielle | Symboles explicites pour chaque dimension sans alourdir le poids de la page. |
| **Moteur de Scoring Déterministe Client-Side** | Logique métier | Aucun délai d'attente serveur : calcul instantané des indices et synthèse dynamique dès la dernière question validée. |
| **LocalStorage Web API** | Persistance fluide | L'entrepreneur ne perd pas ses réponses s'il recharge son navigateur ou reçoit un appel téléphonique sur son mobile. |

---

## 4. Installation — Comment lancer le projet ?

### Prérequis
- **Node.js** version 18 ou supérieure
- **npm** (ou yarn / pnpm)

### Étapes de lancement

```bash
# 1. Cloner le projet
git clone https://github.com/votre-compte/ALODO-MPME-CHALLENGE-[PRENOM-NOM].git
cd ALODO-MPME-CHALLENGE-[PRENOM-NOM]

# 2. Installer les dépendances
npm install

# 3. Lancer le serveur de développement local
npm run dev
```

L'application sera accessible instantanément à l'adresse :  
👉 **`http://localhost:3000`**

### Build de production
```bash
npm run build
```
Les fichiers statiques optimisés seront générés dans le dossier `/dist`.

---

## 5. Fonctionnalités — Qu’est-ce qui fonctionne ?

- ✅ **Écran d'onboarding complet** avec sélection/saisie du profil de l'entreprise (nom, secteur, ville, ancienneté, effectif) et profils pré-remplis pour test rapide en 1 clic.
- ✅ **Parcours immersif à 9 questions** avec indicateur de progression dynamique en temps réel (`Question X/9 · Finance (3/3)`).
- ✅ **Navigation aller-retour** : Possibilité de reculer pour modifier une réponse sans perdre les sélections antérieures.
- ✅ **Persistance automatique dans le navigateur** : Sauvegarde en temps réel de l'état du diagnostic.
- ✅ **Moteur de calcul algorithmique** :
  - Score global normalisé sur 100.
  - Scores segmentés par dimension avec badges d'état (Critique, Fragile, En consolidation, Robuste).
  - Diagnostic textuel contextualisé en fonction des réponses dominantes.
- ✅ **Détection intelligente des forces et vulnérabilités** avec mise en exergue des points de blocage.
- ✅ **Génération de recommandations d'actions concrètes**, classées par niveau d'urgence opérationnelle.
- ✅ **Adéquation Cohorte ALODO** : Avis d'éligibilité pour le programme des 20 MPME.
- ✅ **Module d'impression & export** optimisé en CSS print (feuille de synthèse épurée pour archivage ou rendez-vous d'accompagnement).
- ✅ **Mode Documentation / README intégré directement dans l'UI** pour permettre aux évaluateurs d'examiner le travail sans quitter l'application.

---

## 6. Limites — Qu’avez-vous volontairement laissé de côté ?

Conformément à la consigne de **périmètre volontairement limité (Section 6 & 9 du brief)** :
- ❌ **Pas de backend complexe ni base de données SQL/NoSQL** : Une persistance locale par état réactif et localStorage suffit amplement pour valider l'UX et la cohérence du diagnostic.
- ❌ **Pas d'authentification utilisateur lourde** : Inutile pour une phase de prototype de diagnostic rapide ; cela aurait créé une friction d'accès injustifiée pour l'entrepreneur.
- ❌ **Pas de couverture des 8 dimensions complètes** : Couvrir les 8 dimensions aurait engendré un questionnaire de plus de 30 questions, en violation directe de la contrainte des 6 à 12 questions et fatiguant l'utilisateur sur mobile.
- ❌ **Pas d'automatisation IA non maîtrisée** : Le moteur de scoring repose sur des règles de gestion déterministes, transparentes et auditables, ce qui garantit l'absence d'hallucination sur les scores financiers.

---

## 7. Améliorations — Qu’auriez-vous ajouté avec plus de temps ?

Avec des itérations futures, voici les axes prioritaires pour ALODO TECH :
1. **Intégration WhatsApp native (Webhooks / WhatsApp Business Cloud API)** :
   Permettre à l'entrepreneur d'effectuer ce même diagnostic en mode conversationnel directement sur WhatsApp avec des boutons interactifs, puis de recevoir son PDF de synthèse dans la discussion.
2. **Agrégation de données Open Banking & Mobile Money** :
   Permettre à la MPME de synchroniser son relevé de compte MTN MoMo / Moov Money pour calculer automatiquement son chiffre d'affaires et ses flux de trésorerie réels, sans déclaration manuelle.
3. **Espace Conseiller / Diagnostic terrain ALODO** :
   Interface tablette pour les agents terrain d'ALODO TECH qui visitent les ateliers et boutiques, permettant un audit contradictoire (notes du dirigeant vs observations du conseiller).
4. **Benchmark sectoriel anonymisé** :
   Permettre à la MPME de comparer son score à celui des autres entreprises de son secteur à Cotonou ou Parakou ("Vous vous situez dans le top 30% en matière de digitalisation dans votre secteur").

---

## 7.12 Bonus — Réflexion Produit : Diagnostic Adaptatif & Écosystème ALODO

### Le Problème du Questionnaire Unique
Une entreprise individuelle d'artisanat (ex: atelier de couture de 2 personnes à Dantokpa) n'a pas les mêmes besoins opérationnels qu'une PME agro-alimentaire de 15 salariés qui exporte du jus d'ananas vers le Nigeria.
Leur poser exactement les mêmes questions génère du désengagement ou des réponses faussées.

### La Solution : Le Moteur de Diagnostic Adaptatif ALODO (Branching Logic)
1. **Étape 0 (Filtre de profilage en 2 questions)** :
   - Secteur dominant : *Commerce/Boutique* vs *Prestation de service* vs *Production/Agro-transformation*.
   - Taille & Organisation : *Auto-entrepreneur solo* vs *Équipe salariée (≥ 3 personnes)*.
2. **Arbre de décision dynamique** :
   - Si **Production / Agro-alimentaire** → Activation automatique de la dimension **Opérations** (gestion des stocks périssables, chaîne d'approvisionnement, chaîne de froid).
   - Si **Équipe ≥ 5 salariés** → Déclenchement de la dimension **Ressources Humaines** (contrats formels, dépendance au dirigeant, fiches de paie déclarées).
   - Si **Entreprise solo** → Remplacement de la dimension RH par un focus renforcé sur la **Séparation pro/perso** et la **Gestion du temps du gérant**.
3. **Le Score d'Accompagnement ALODO** :
   Plutôt qu'un simple score d'élimination, ce diagnostic doit servir de **baromètre de coaching** :
   - Il met immédiatement en évidence les 2 modules prioritaires à délivrer à la MPME lors de la première semaine de cohorte (ex: "Semaine 1 : Paramétrage du compte Marchand MoMo et tableur de caisse").

---
*Projet réalisé pour le test de sélection Développeur — ALODO TECH 2026.*
