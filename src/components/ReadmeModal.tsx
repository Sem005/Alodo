import React, { useState, useEffect } from 'react';
import {
  X,
  BookOpen,
  CheckCircle2,
  Cpu,
  Layers,
  Terminal,
  AlertCircle,
  Sparkles,
  Award,
  Smartphone,
  Copy,
  Check,
} from 'lucide-react';

interface ReadmeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ReadmeModal: React.FC<ReadmeModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<
    | 'presentation'
    | 'produit'
    | 'technique'
    | 'installation'
    | 'fonctionnalites'
    | 'limites'
    | 'bonus'
  >('presentation');

  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCopyInstall = async () => {
    const commandText =
      'git clone https://github.com/votre-nom/ALODO-MPME-CHALLENGE-CANDIDAT.git\ncd ALODO-MPME-CHALLENGE-CANDIDAT\nnpm install\nnpm run dev';
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(commandText);
      } else {
        throw new Error('Clipboard API unavailable');
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      try {
        const textarea = document.createElement('textarea');
        textarea.value = commandText;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch {
        setCopied(false);
      }
    }
  };

  return (
    <div
      className="no-print fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-600 text-white flex items-center justify-center font-bold">
              <BookOpen className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-bold text-slate-900 text-base">
                Dossier Développeur & README Officiel
              </h2>
              <p className="text-xs text-slate-500">
                Conforme aux sections 7.9 et 7.12 du brief de sélection ALODO TECH
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full hover:bg-slate-200 text-slate-500 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="px-6 pt-3 border-b border-slate-200 flex items-center gap-1 overflow-x-auto text-xs font-semibold">
          {[
            { id: 'presentation', label: '1. Présentation' },
            { id: 'produit', label: '2. Choix Produit' },
            { id: 'technique', label: '3. Choix Techniques' },
            { id: 'installation', label: '4. Installation' },
            { id: 'fonctionnalites', label: '5. Fonctionnalités' },
            { id: 'limites', label: '6 & 7. Limites & Améliorations' },
            { id: 'bonus', label: 'Bonus : Réflexion Produit (7.12)' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as any)}
              className={`pb-3 px-3 border-b-2 whitespace-nowrap transition-colors cursor-pointer ${
                activeTab === tab.id
                  ? 'border-emerald-600 text-emerald-700 font-bold'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="p-6 overflow-y-auto space-y-6 text-sm text-slate-700 leading-relaxed">
          {/* TAB 1: PRESENTATION */}
          {activeTab === 'presentation' && (
            <div className="space-y-4">
              <div className="inline-block px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold border border-emerald-200">
                Section 7.9.1 — Présentation
              </div>
              <h3 className="text-xl font-bold text-slate-900">
                Qu’avons-nous construit ?
              </h3>
              <p>
                Un <strong>prototype interactif du système de diagnostic ALODO MPME</strong>,
                conçu pour évaluer la maturité opérationnelle et digitale réelle des micro, petites
                et moyennes entreprises au Bénin et en Afrique de l'Ouest.
              </p>
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2">
                <div className="font-bold text-slate-900 text-xs uppercase tracking-wider">
                  Le parcours minimal entièrement fonctionnel :
                </div>
                <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm">
                  <li>
                    <strong>Écran 1 (Introduction)</strong> : Explication des objectifs, durée (~4 min), saisie de l'entreprise et profils d'exemples en 1 clic.
                  </li>
                  <li>
                    <strong>Écran 2 (Questions)</strong> : 9 questions contextualisées réparties sur 3 dimensions clés avec indicateur de progression en temps réel.
                  </li>
                  <li>
                    <strong>Écran 3 (Résultat)</strong> : Calcul instantané du Score ALODO MPME (/100), scores par dimension, synthèse textuelle, points forts, faiblesses, plan d'action priorisé et avis pour la cohorte des 20 MPME.
                  </li>
                </ul>
              </div>
            </div>
          )}

          {/* TAB 2: CHOIX PRODUIT */}
          {activeTab === 'produit' && (
            <div className="space-y-4">
              <div className="inline-block px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold border border-emerald-200">
                Section 7.9.2 — Choix Produit
              </div>
              <h3 className="text-xl font-bold text-slate-900">
                Pourquoi ces 3 dimensions et ces 9 questions ?
              </h3>
              <p>
                Le brief exigeait un choix sélectif et justifié (6 à 12 questions maximum). Nous avons retenu les 3 piliers opérationnels immédiats :
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                <div className="p-3.5 bg-emerald-50/70 border border-emerald-200 rounded-xl space-y-1">
                  <span className="font-bold text-emerald-800 text-xs uppercase">1. Finance & Trésorerie</span>
                  <p className="text-xs text-slate-600">
                    Frontière pro/perso, régularité du pointage, visibilité du cash-flow à 90 jours.
                  </p>
                </div>
                <div className="p-3.5 bg-blue-50/70 border border-blue-200 rounded-xl space-y-1">
                  <span className="font-bold text-blue-800 text-xs uppercase">2. Commercial & Ventes</span>
                  <p className="text-xs text-slate-600">
                    Canaux d’acquisition réels, gestion stricte des créances/ardoises et réachat client.
                  </p>
                </div>
                <div className="p-3.5 bg-indigo-50/70 border border-indigo-200 rounded-xl space-y-1">
                  <span className="font-bold text-indigo-800 text-xs uppercase">3. Digitalisation</span>
                  <p className="text-xs text-slate-600">
                    Comptes Marchands Mobile Money (MTN/Moov), outils de caisse et sauvegarde Cloud.
                  </p>
                </div>
              </div>
              <p className="text-xs text-slate-600 italic">
                Nous avons écarté pour ce prototype la préparation au financement lourd ou la RH avancée, car ces sujets n'ont de sens que lorsque la caisse et la relation commerciale sont stabilisées.
              </p>
            </div>
          )}

          {/* TAB 3: CHOIX TECHNIQUES */}
          {activeTab === 'technique' && (
            <div className="space-y-4">
              <div className="inline-block px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold border border-emerald-200">
                Section 7.9.3 — Choix Techniques
              </div>
              <h3 className="text-xl font-bold text-slate-900">
                Pourquoi cette stack technique ?
              </h3>
              <ul className="space-y-2.5">
                <li className="flex items-start gap-2">
                  <Cpu className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <strong>React 19 & TypeScript</strong> : Typage strict des modèles de données (dimensions, options pondérées, calculs de score) éliminant les bugs à l'exécution.
                  </div>
                </li>
                <li className="flex items-start gap-2">
                  <Layers className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <strong>Tailwind CSS v4</strong> : Design responsive « Mobile-First » irréprochable avec cibles tactiles &gt; 44px, capital pour l'écosystème mobile africain.
                  </div>
                </li>
                <li className="flex items-start gap-2">
                  <Smartphone className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <strong>Scoring Déterministe & LocalStorage</strong> : Calcul immédiat sans latence réseau, avec sauvegarde automatique pour éviter toute perte de progression.
                  </div>
                </li>
              </ul>
            </div>
          )}

          {/* TAB 4: INSTALLATION */}
          {activeTab === 'installation' && (
            <div className="space-y-4">
              <div className="inline-block px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold border border-emerald-200">
                Section 7.9.4 — Guide d’Installation
              </div>
              <h3 className="text-xl font-bold text-slate-900">
                Comment exécuter le projet localement ?
              </h3>
              <div className="relative bg-slate-900 text-slate-100 p-4 rounded-2xl font-mono text-xs space-y-1">
                <button
                  type="button"
                  onClick={handleCopyInstall}
                  className="absolute top-3 right-3 p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors flex items-center gap-1 cursor-pointer"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copié' : 'Copier'}</span>
                </button>
                <p className="text-slate-400"># 1. Cloner le projet</p>
                <p>git clone https://github.com/votre-nom/ALODO-MPME-CHALLENGE-CANDIDAT.git</p>
                <p>cd ALODO-MPME-CHALLENGE-CANDIDAT</p>
                <p className="text-slate-400 pt-2"># 2. Installer les dépendances</p>
                <p>npm install</p>
                <p className="text-slate-400 pt-2"># 3. Lancer le serveur local</p>
                <p>npm run dev</p>
                <p className="text-emerald-400 pt-2"># Disponible sur http://localhost:3000</p>
              </div>
            </div>
          )}

          {/* TAB 5: FONCTIONNALITÉS */}
          {activeTab === 'fonctionnalites' && (
            <div className="space-y-3">
              <div className="inline-block px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold border border-emerald-200">
                Section 7.9.5 — Fonctionnalités Livrées
              </div>
              <h3 className="text-xl font-bold text-slate-900">
                Qu’est-ce qui fonctionne à 100% ?
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {[
                  'Formulaire d’onboarding & sélection de profil d’entreprise',
                  'Parcours complet à 9 questions avec barres de progression dynamiques',
                  'Choix unique, échelles 1 à 5 et choix multiples avec feedbacks visuels',
                  'Navigation aller-retour sans perte des réponses saisies',
                  'Moteur de calcul de score global et scores par dimension',
                  'Déduction automatique des points forts et des vulnérabilités critiques',
                  'Plan d’action d’accompagnement priorisé (Haute, Moyen terme, Optimisation)',
                  'Avis d’admissibilité pour la Cohorte Pilote ALODO 20 MPME',
                  'Mode impression & export PDF stylisé pour rendez-vous conseiller',
                  'Documentation technique & produit intégrée à l’interface',
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs bg-slate-50 p-2.5 rounded-xl border border-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 6: LIMITES & AMELIORATIONS */}
          {activeTab === 'limites' && (
            <div className="space-y-4">
              <div className="inline-block px-3 py-1 rounded-full bg-amber-50 text-amber-800 text-xs font-bold border border-amber-200">
                Sections 7.9.6 & 7.9.7 — Limites & Perspectives
              </div>
              <div className="space-y-2">
                <h4 className="font-bold text-slate-900">Ce que nous avons volontairement exclu :</h4>
                <ul className="list-disc pl-5 text-xs sm:text-sm space-y-1">
                  <li><strong>Authentification utilisateur lourde</strong> : Inutile pour un prototype de diagnostic rapide ; aurait créé un abandon chez l'entrepreneur.</li>
                  <li><strong>Base de données complexe</strong> : L'état local et le localStorage suffisent pour valider l'UX et la cohérence algorithmique.</li>
                  <li><strong>Les 8 dimensions complètes</strong> : Pour éviter un questionnaire trop long et décourageant sur mobile.</li>
                </ul>
              </div>

              <div className="space-y-2 pt-2 border-t border-slate-100">
                <h4 className="font-bold text-slate-900">Ce que nous ajouterions avec plus de temps :</h4>
                <ul className="list-disc pl-5 text-xs sm:text-sm space-y-1">
                  <li><strong>Chatbot WhatsApp interactif</strong> : Diagnostic direct via l'API WhatsApp Business avec envoi du PDF sur le fil de discussion.</li>
                  <li><strong>Connexion Open Banking & MoMo</strong> : Rapprochement bancaire automatique avec MTN MoMo et Moov Money pour valider le CA réel.</li>
                  <li><strong>Interface Tablette pour Agents Terrain</strong> : Mode audit contradictoire pour les conseillers ALODO en visite sur place.</li>
                </ul>
              </div>
            </div>
          )}

          {/* TAB 7: BONUS REFLEXION PRODUIT */}
          {activeTab === 'bonus' && (
            <div className="space-y-4">
              <div className="inline-block px-3 py-1 rounded-full bg-indigo-50 text-indigo-800 text-xs font-bold border border-indigo-200">
                Section 7.12 (Facultatif / Bonus) — Réflexion Produit
              </div>
              <h3 className="text-xl font-bold text-slate-900">
                Proposition : Le Moteur de Diagnostic Adaptatif ALODO
              </h3>
              <p>
                <strong>Le constat :</strong> Une vendeuse de prêt-à-porter au marché Dantokpa n'a pas les mêmes contraintes qu'une unité de transformation de manioc employant 10 personnes à Calavi.
              </p>
              <div className="bg-indigo-50/50 p-4 rounded-2xl border border-indigo-100 space-y-2">
                <div className="font-bold text-indigo-900 text-xs uppercase tracking-wider">
                  Principe de branchement dynamique (Branching Logic) :
                </div>
                <div className="space-y-2 text-xs sm:text-sm text-indigo-950">
                  <p>
                    <strong>1. Questionnaire de cadrage en 2 clics</strong> : Secteur dominant (Commerce / Services / Production) + Équipe (&lt; 2 personnes vs &ge; 3 personnes).
                  </p>
                  <p>
                    <strong>2. Parcours conditionnel</strong> : Si « Production / Agro » &rarr; injection de questions sur les <em>stocks périssables et fournisseurs</em>. Si &ge; 5 employés &rarr; questions sur les <em>contrats RH et dépendance au gérant</em>.
                  </p>
                  <p>
                    <strong>3. Score d'Accompagnement ALODO</strong> : Définition immédiate du plan de travail pour la première semaine de la cohorte de 20 MPME (ex: module 1 « Séparation des caisses » prioritaire).
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
          <span>ALODO TECH · Document d'exercice Développeur</span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-xl transition-colors cursor-pointer"
          >
            Fermer
          </button>
        </div>
      </div>
    </div>
  );
};
