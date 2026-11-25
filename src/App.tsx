import React, { useState } from 'react';
import { Header } from './components/Header';
import { IntroductionScreen } from './components/IntroductionScreen';
import { QuestionnaireScreen } from './components/QuestionnaireScreen';
import { ResultScreen } from './components/ResultScreen';
import { ReadmeModal } from './components/ReadmeModal';
import { ConfirmResetModal } from './components/ConfirmResetModal';
import { useDiagnosticWorkflow } from './hooks/useDiagnosticWorkflow';

/**
 * Composant principal de l'application ALODO MPME.
 * 
 * L'ensemble du cycle de vie (navigation, saisie, persistance et scoring)
 * est désormais délégué aux Custom Hooks React :
 * - useDiagnosticWorkflow : gère les transitions d'écrans et l'état
 * - useDiagnosticScoring : décompose et mémoïse les calculs mathématiques et qualitatifs
 */
export default function App() {
  const {
    screen,
    profile,
    responses,
    currentIndex,
    diagnosticResult,
    isResetModalOpen,
    setProfile,
    startDiagnostic,
    recordAnswer,
    nextQuestion,
    prevQuestion,
    submitDiagnostic,
    resetDiagnostic,
    cancelReset,
    confirmReset,
  } = useDiagnosticWorkflow();

  const [isReadmeOpen, setIsReadmeOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Global Header */}
      <Header
        currentScreen={screen}
        onReset={resetDiagnostic}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {screen === 'intro' && (
          <IntroductionScreen
            profile={profile}
            onChangeProfile={setProfile}
            onStart={startDiagnostic}
          />
        )}

        {screen === 'questions' && (
          <QuestionnaireScreen
            currentIndex={currentIndex}
            responses={responses}
            onAnswer={recordAnswer}
            onNext={nextQuestion}
            onPrev={prevQuestion}
            onSubmit={submitDiagnostic}
          />
        )}

        {screen === 'result' && (
          <ResultScreen
            result={diagnosticResult}
            onReset={resetDiagnostic}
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

      {/* In-app Reset Confirmation Modal */}
      <ConfirmResetModal
        isOpen={isResetModalOpen}
        onConfirm={confirmReset}
        onCancel={cancelReset}
      />
    </div>
  );
}
