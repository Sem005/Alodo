import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { IntroductionScreen } from './components/IntroductionScreen';
import { QuestionnaireScreen } from './components/QuestionnaireScreen';
import { ResultScreen } from './components/ResultScreen';
import { ReadmeModal } from './components/ReadmeModal';
import { EnterpriseProfile, ResponsesState, DiagnosticResult } from './types';
import { INITIAL_PROFILE, QUESTIONS } from './data/diagnosticData';
import { calculateDiagnosticResult } from './utils/scoringEngine';

const STORAGE_KEYS = {
  PROFILE: 'alodo_mpme_profile',
  RESPONSES: 'alodo_mpme_responses',
  SCREEN: 'alodo_mpme_screen',
  CURRENT_INDEX: 'alodo_mpme_curr_index',
};

export default function App() {
  const [screen, setScreen] = useState<'intro' | 'questions' | 'result'>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.SCREEN);
    if (saved === 'questions' || saved === 'result') return saved;
    return 'intro';
  });

  const [profile, setProfile] = useState<EnterpriseProfile>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.PROFILE);
      return saved ? JSON.parse(saved) : INITIAL_PROFILE;
    } catch {
      return INITIAL_PROFILE;
    }
  });

  const [responses, setResponses] = useState<ResponsesState>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.RESPONSES);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const [currentIndex, setCurrentIndex] = useState<number>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.CURRENT_INDEX);
      return saved ? Number(saved) : 0;
    } catch {
      return 0;
    }
  });

  const [isReadmeOpen, setIsReadmeOpen] = useState(false);

  // Sync to local storage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.RESPONSES, JSON.stringify(responses));
  }, [responses]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.SCREEN, screen);
  }, [screen]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.CURRENT_INDEX, String(currentIndex));
  }, [currentIndex]);

  const handleStart = () => {
    setScreen('questions');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAnswer = (questionId: string, value: any) => {
    setResponses((prev) => ({
      ...prev,
      [questionId]: value,
    }));
  };

  const handleNext = () => {
    if (currentIndex < QUESTIONS.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSubmit = () => {
    setScreen('result');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReset = () => {
    if (
      window.confirm(
        'Voulez-vous réinitialiser le diagnostic ? Les réponses déjà saisies seront effacées.'
      )
    ) {
      setResponses({});
      setCurrentIndex(0);
      setScreen('intro');
      localStorage.removeItem(STORAGE_KEYS.RESPONSES);
      localStorage.removeItem(STORAGE_KEYS.CURRENT_INDEX);
      localStorage.removeItem(STORAGE_KEYS.SCREEN);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Compute results
  const diagnosticResult: DiagnosticResult = React.useMemo(() => {
    return calculateDiagnosticResult(profile, responses);
  }, [profile, responses]);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Global Header */}
      <Header
        currentScreen={screen}
        onOpenReadme={() => setIsReadmeOpen(true)}
        onReset={handleReset}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {screen === 'intro' && (
          <IntroductionScreen
            profile={profile}
            onChangeProfile={setProfile}
            onStart={handleStart}
          />
        )}

        {screen === 'questions' && (
          <QuestionnaireScreen
            currentIndex={currentIndex}
            responses={responses}
            onAnswer={handleAnswer}
            onNext={handleNext}
            onPrev={handlePrev}
            onSubmit={handleSubmit}
          />
        )}

        {screen === 'result' && (
          <ResultScreen
            result={diagnosticResult}
            onReset={handleReset}
            onOpenReadme={() => setIsReadmeOpen(true)}
          />
        )}
      </main>

      {/* Global Footer */}
      <footer className="no-print bg-white border-t border-slate-200 py-6 mt-12 text-xs text-slate-500">
        <div className="max-w-5xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <div>
            <span className="font-bold text-slate-700">ALODO MPME</span> · Exercice de sélection Développeur · alodotech.com (Cotonou, Bénin)
          </div>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setIsReadmeOpen(true)}
              className="text-emerald-700 font-semibold hover:underline cursor-pointer"
            >
              Consulter le README & Choix Produit
            </button>
            <span>•</span>
            <span>Cohorte Pilote 20 MPME</span>
          </div>
        </div>
      </footer>

      {/* Readme and Architectural Decisions Modal */}
      <ReadmeModal
        isOpen={isReadmeOpen}
        onClose={() => setIsReadmeOpen(false)}
      />
    </div>
  );
}
