import React from 'react';
import { Sprout, BookOpen, Clock, Stethoscope, Sparkles } from 'lucide-react';

interface NavbarProps {
  activeTab: 'diagnose' | 'care-guide' | 'history';
  setActiveTab: (tab: 'diagnose' | 'care-guide' | 'history') => void;
  historyCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  historyCount,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-stone-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">
        {/* Brand */}
        <button
          id="nav-brand-btn"
          onClick={() => setActiveTab('diagnose')}
          className="flex items-center gap-3 text-left focus:outline-none group cursor-pointer"
        >
          <div className="w-11 h-11 rounded-2xl bg-emerald-600 flex items-center justify-center text-white shadow-md shadow-emerald-600/20 group-hover:scale-105 transition-transform duration-200">
            <Sprout className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xl font-bold text-stone-900 tracking-tight">Plant Doctor</span>
              <span className="text-xs px-2 py-0.5 rounded-full font-semibold bg-emerald-100 text-emerald-800 border border-emerald-200">
                AI 🌱
              </span>
            </div>
            <p className="text-xs text-stone-500 font-medium hidden sm:block">
              Check health, diagnose issues & care tips
            </p>
          </div>
        </button>

        {/* Navigation Tabs */}
        <nav className="flex items-center gap-1 sm:gap-2">
          <button
            id="nav-tab-diagnose"
            onClick={() => setActiveTab('diagnose')}
            className={`flex items-center gap-2 px-3 sm:px-4 py-2.5 rounded-xl font-semibold text-sm transition-all duration-200 cursor-pointer ${
              activeTab === 'diagnose'
                ? 'bg-emerald-600 text-white shadow-sm shadow-emerald-600/25'
                : 'text-stone-600 hover:text-stone-900 hover:bg-stone-100'
            }`}
          >
            <Stethoscope className="w-4 h-4" />
            <span>Diagnose</span>
          </button>

          <button
            id="nav-tab-care-guide"
            onClick={() => setActiveTab('care-guide')}
            className={`flex items-center gap-2 px-3 sm:px-4 py-2.5 rounded-xl font-semibold text-sm transition-all duration-200 cursor-pointer ${
              activeTab === 'care-guide'
                ? 'bg-emerald-600 text-white shadow-sm shadow-emerald-600/25'
                : 'text-stone-600 hover:text-stone-900 hover:bg-stone-100'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>Care Guide</span>
          </button>

          <button
            id="nav-tab-history"
            onClick={() => setActiveTab('history')}
            className={`flex items-center gap-2 px-3 sm:px-4 py-2.5 rounded-xl font-semibold text-sm transition-all duration-200 cursor-pointer ${
              activeTab === 'history'
                ? 'bg-emerald-600 text-white shadow-sm shadow-emerald-600/25'
                : 'text-stone-600 hover:text-stone-900 hover:bg-stone-100'
            }`}
          >
            <Clock className="w-4 h-4" />
            <span>History</span>
            {historyCount > 0 && (
              <span
                className={`text-xs px-1.5 py-0.5 rounded-full font-bold ${
                  activeTab === 'history'
                    ? 'bg-white text-emerald-800'
                    : 'bg-emerald-100 text-emerald-800'
                }`}
              >
                {historyCount}
              </span>
            )}
          </button>
        </nav>
      </div>
    </header>
  );
};
