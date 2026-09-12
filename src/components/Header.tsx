import React from 'react';
import { BookOpen, RotateCcw, Building2, Sparkles } from 'lucide-react';

interface HeaderProps {
  currentScreen: 'intro' | 'questions' | 'result';
  onOpenReadme: () => void;
  onReset: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentScreen,
  onOpenReadme,
  onReset,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200 transition-all">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-700 flex items-center justify-center text-white shadow-sm shadow-emerald-700/20 font-bold text-lg">
            A
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-slate-900 tracking-tight text-base sm:text-lg">
                ALODO <span className="text-emerald-600">MPME</span>
              </span>
              <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                Prototype Diagnostic
              </span>
            </div>
            <p className="text-xs text-slate-500 hidden sm:block">
              Par ALODO TECH · Structuration & Inclusion des MPME
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          {currentScreen !== 'intro' && (
            <button
              id="header-reset-button"
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors"
              title="Recommencer depuis l'introduction"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Réinitialiser</span>
            </button>
          )}

          <button
            id="header-readme-button"
            type="button"
            onClick={onOpenReadme}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-lg transition-colors shadow-2xs"
          >
            <BookOpen className="w-3.5 h-3.5 text-emerald-600" />
            <span>README & Choix Produit</span>
          </button>
        </div>
      </div>
    </header>
  );
};
