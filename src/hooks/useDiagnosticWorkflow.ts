import { useState, useEffect, useCallback } from 'react';
import { EnterpriseProfile, ResponsesState } from '../types';
import { INITIAL_PROFILE, QUESTIONS } from '../data/diagnosticData';
import { useDiagnosticResult } from './useDiagnosticScoring';

const STORAGE_KEYS = {
  PROFILE: 'alodo_mpme_profile',
  RESPONSES: 'alodo_mpme_responses',
  SCREEN: 'alodo_mpme_screen',
  CURRENT_INDEX: 'alodo_mpme_curr_index',
};

export type DiagnosticScreen = 'intro' | 'questions' | 'result';

/**
 * ============================================================================
 * Hook Global : useDiagnosticWorkflow
 * ============================================================================
 * Gère l'intégralité du cycle de vie du diagnostic MPME :
 * - Navigation entre écrans ('intro', 'questions', 'result')
 * - Suivi de l'index de la question en cours
 * - Persistance automatique dans localStorage
 * - Collecte des réponses et mise à jour du profil
 * - Calcul réactif et mémoïsé du résultat final via useDiagnosticResult
 */
export function useDiagnosticWorkflow() {
  // Écran actif
  const [screen, setScreen] = useState<DiagnosticScreen>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.SCREEN);
    if (saved === 'questions' || saved === 'result') return saved;
    return 'intro';
  });

  // Profil de l'entreprise
  const [profile, setProfile] = useState<EnterpriseProfile>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.PROFILE);
      return saved ? JSON.parse(saved) : INITIAL_PROFILE;
    } catch {
      return INITIAL_PROFILE;
    }
  });

  // Réponses saisies
  const [responses, setResponses] = useState<ResponsesState>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.RESPONSES);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  // Index de la question affichée (0 à QUESTIONS.length - 1)
  const [currentIndex, setCurrentIndex] = useState<number>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.CURRENT_INDEX);
      return saved ? Number(saved) : 0;
    } catch {
      return 0;
    }
  });

  // Synchronisation avec le stockage local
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

  // Actions de navigation et de saisie
  const startDiagnostic = useCallback(() => {
    setScreen('questions');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const recordAnswer = useCallback((questionId: string, value: any) => {
    setResponses((prev) => ({
      ...prev,
      [questionId]: value,
    }));
  }, []);

  const nextQuestion = useCallback(() => {
    if (currentIndex < QUESTIONS.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [currentIndex]);

  const prevQuestion = useCallback(() => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [currentIndex]);

  const submitDiagnostic = useCallback(() => {
    setScreen('result');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const resetDiagnostic = useCallback(() => {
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
  }, []);

  // Calcul automatisé via notre hook de scoring
  const diagnosticResult = useDiagnosticResult(profile, responses);

  return {
    // États
    screen,
    profile,
    responses,
    currentIndex,
    diagnosticResult,
    totalQuestions: QUESTIONS.length,

    // Mutateurs
    setProfile,
    startDiagnostic,
    recordAnswer,
    nextQuestion,
    prevQuestion,
    submitDiagnostic,
    resetDiagnostic,
  };
}
