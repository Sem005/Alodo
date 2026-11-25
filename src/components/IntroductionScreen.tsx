import React from 'react';
import {
  Clock,
  Compass,
  Building,
  MapPin,
  Users,
  CheckCircle2,
  ArrowRight,
  TrendingUp,
  ShieldCheck,
  Zap,
  Sparkles,
} from 'lucide-react';
import { EnterpriseProfile } from '../types';
import { SAMPLE_PROFILES } from '../data/diagnosticData';

interface IntroductionScreenProps {
  profile: EnterpriseProfile;
  onChangeProfile: (profile: EnterpriseProfile) => void;
  onStart: () => void;
}

export const IntroductionScreen: React.FC<IntroductionScreenProps> = ({
  profile,
  onChangeProfile,
  onStart,
}) => {
  const [nameError, setNameError] = React.useState(false);
  const nameInputRef = React.useRef<HTMLInputElement>(null);

  const handleSelectSample = (sample: typeof SAMPLE_PROFILES[0]) => {
    setNameError(false);
    onChangeProfile({
      ...profile,
      name: sample.name,
      sector: sample.sector,
      location: sample.location,
      employeeCount: sample.employeeCount,
      yearsOfOperation: sample.yearsOfOperation,
    });
  };

  const handleStartClick = () => {
    if (!profile.name.trim()) {
      setNameError(true);
      nameInputRef.current?.focus();
      return;
    }
    setNameError(false);
    onStart();
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 sm:py-12 space-y-10">
      {/* Hero section */}
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100/70 border border-emerald-200 text-emerald-800 text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
          <span>Programme ALODO MPME · Cohorte Pilote (20 Entreprises)</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
          Évaluez la maturité réelle de votre entreprise
        </h1>

        <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
          Un diagnostic pragmatique, sans jargon, conçu pour identifier vos
          forces, repérer vos freins opérationnels et préparer votre accès aux
          opportunités financières.
        </p>

        {/* Quick badges (durée, principe, périmètre) */}
        <div className="pt-2 flex flex-wrap items-center justify-center gap-3 sm:gap-6 text-xs sm:text-sm text-slate-600">
          <div className="flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-lg border border-slate-200 shadow-2xs">
            <Clock className="w-4 h-4 text-emerald-600" />
            <span>Durée : <strong>~4 minutes</strong></span>
          </div>
          <div className="flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-lg border border-slate-200 shadow-2xs">
            <Compass className="w-4 h-4 text-emerald-600" />
            <span>Format : <strong>9 questions ciblées</strong></span>
          </div>
          <div className="flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-lg border border-slate-200 shadow-2xs">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Principe : <strong>Confidentialité & Bienveillance</strong></span>
          </div>
        </div>
      </div>

      {/* 3 Core Dimensions Preview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs hover:border-emerald-300 transition-colors">
          <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-700 font-bold mb-3">
            01
          </div>
          <h2 className="font-bold text-slate-900 text-base mb-1">
            Finance & Trésorerie
          </h2>
          <p className="text-xs text-slate-600 leading-relaxed">
            Séparation caisse pro/perso, régularité du pointage, visibilité du cash-flow à 90 jours.
          </p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs hover:border-blue-300 transition-colors">
          <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center text-blue-700 font-bold mb-3">
            02
          </div>
          <h2 className="font-bold text-slate-900 text-base mb-1">
            Commercial & Ventes
          </h2>
          <p className="text-xs text-slate-600 leading-relaxed">
            Canaux d’acquisition, fidélisation, maîtrise stricte des créances et ardoises clients.
          </p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs hover:border-indigo-300 transition-colors">
          <div className="w-10 h-10 rounded-xl bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold mb-3">
            03
          </div>
          <h2 className="font-bold text-slate-900 text-base mb-1">
            Digitalisation & Outils
          </h2>
          <p className="text-xs text-slate-600 leading-relaxed">
            Paiements Mobile Money marchands (MTN/Moov), outils de caisse et sauvegarde Cloud.
          </p>
        </div>
      </div>

      {/* Enterprise Information Card */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Profil de votre entreprise
            </h2>
            <p className="text-xs sm:text-sm text-slate-500">
              Ces informations permettent de personnaliser l'analyse et vos recommandations.
            </p>
          </div>

          {/* Quick preset profile buttons */}
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-xs text-slate-400 font-medium">Exemples rapides :</span>
            {SAMPLE_PROFILES.map((sample, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleSelectSample(sample)}
                className="text-xs px-2.5 py-1 rounded-md bg-slate-100 hover:bg-emerald-50 hover:text-emerald-700 text-slate-700 border border-slate-200 transition-colors cursor-pointer"
                title={`Charger le profil : ${sample.name}`}
              >
                {sample.name.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
          <div className="space-y-1.5">
            <label htmlFor="ent-name" className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
              <Building className="w-3.5 h-3.5 text-slate-500" />
              Nom de l’entreprise / marque
            </label>
            <input
              ref={nameInputRef}
              id="ent-name"
              type="text"
              value={profile.name}
              onChange={(e) => {
                if (nameError && e.target.value.trim()) setNameError(false);
                onChangeProfile({ ...profile, name: e.target.value });
              }}
              placeholder="Ex: Bénin Agro Distribution"
              className={`w-full px-3.5 py-2.5 rounded-xl border outline-none text-sm transition-all ${
                nameError
                  ? 'border-rose-500 focus:border-rose-500 focus:ring-2 focus:ring-rose-200'
                  : 'border-slate-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200'
              }`}
            />
            {nameError && (
              <p className="text-xs text-rose-600 font-medium">
                Veuillez renseigner le nom de votre entreprise pour continuer.
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <label htmlFor="ent-sector" className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
              <TrendingUp className="w-3.5 h-3.5 text-slate-500" />
              Secteur d’activité principal
            </label>
            <select
              id="ent-sector"
              value={profile.sector}
              onChange={(e) => onChangeProfile({ ...profile, sector: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none text-sm bg-white transition-all"
            >
              <option value="Commerce & Distribution">Commerce & Vente de détail</option>
              <option value="Artisanat & Mode">Artisanat, Couture & Mode</option>
              <option value="Agro-alimentaire & Transformation">Agro-alimentaire & Transformation locale</option>
              <option value="Services Informatiques & B2B">Prestation de services & Informatique</option>
              <option value="Restauration & Hôtellerie">Restauration & Alimentation</option>
              <option value="BTP & Transport">BTP, Énergie & Transport</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="ent-location" className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-slate-500" />
              Ville d’exploitation
            </label>
            <input
              id="ent-location"
              type="text"
              value={profile.location}
              onChange={(e) => onChangeProfile({ ...profile, location: e.target.value })}
              placeholder="Ex: Cotonou, Porto-Novo, Parakou, Calavi..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none text-sm transition-all"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="ent-team" className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5 text-slate-500" />
              Taille de l’équipe
            </label>
            <select
              id="ent-team"
              value={profile.employeeCount}
              onChange={(e) => onChangeProfile({ ...profile, employeeCount: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none text-sm bg-white transition-all"
            >
              <option value="1 personne (Entrepreneur individuel)">1 personne (Entrepreneur individuel)</option>
              <option value="2 à 5 employés">2 à 5 personnes</option>
              <option value="6 à 15 employés">6 à 15 personnes</option>
              <option value="Plus de 15 employés">Plus de 15 personnes</option>
            </select>
          </div>
        </div>

        {/* Start button */}
        <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-500 flex items-center gap-1.5 text-center sm:text-left">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            Réponses 100% enregistrées localement sans démarche intrusive.
          </p>

          <button
            id="start-diagnostic-button"
            type="button"
            onClick={handleStartClick}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm sm:text-base shadow-md shadow-emerald-600/25 transition-all transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
          >
            <span>Commencer le diagnostic</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Program journey explanation */}
      <div className="bg-slate-100/80 rounded-2xl p-5 border border-slate-200 text-xs sm:text-sm text-slate-600 space-y-2">
        <div className="font-semibold text-slate-800">
          Parcours complet du programme ALODO MPME :
        </div>
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
          <span className="bg-white px-2.5 py-1 rounded-md text-slate-600 border border-slate-200">1. Candidature</span>
          <span className="text-slate-400">→</span>
          <span className="bg-white px-2.5 py-1 rounded-md text-slate-600 border border-slate-200">2. Sélection</span>
          <span className="text-slate-400">→</span>
          <span className="bg-emerald-600 text-white px-2.5 py-1 rounded-md font-bold shadow-2xs">3. Diagnostic (Étape actuelle)</span>
          <span className="text-slate-400">→</span>
          <span className="bg-white px-2.5 py-1 rounded-md text-slate-600 border border-slate-200">4. Analyse</span>
          <span className="text-slate-400">→</span>
          <span className="bg-white px-2.5 py-1 rounded-md text-slate-600 border border-slate-200">5. Rapport</span>
          <span className="text-slate-400">→</span>
          <span className="bg-white px-2.5 py-1 rounded-md text-slate-600 border border-slate-200">6. Recommandations</span>
          <span className="text-slate-400">→</span>
          <span className="bg-white px-2.5 py-1 rounded-md text-slate-600 border border-slate-200">7. Accompagnement</span>
        </div>
      </div>
    </div>
  );
};
