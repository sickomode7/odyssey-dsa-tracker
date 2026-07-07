import React, { useState } from 'react';
import Navigation from './Navigation';
import RegionsMap from './RegionsMap';
import CultistBoard from './CultistBoard';
import Journal from './Journal';
import Stats from './Stats';
import SettingsModal from './SettingsModal';
import { Settings, Flame } from 'lucide-react';
import { calculateLevel, calculateSyncPercent } from '../utils/leveling';
import { STATUS_TYPES, XP_REWARDS } from '../utils/constants';
import { updateStreakOnSolve } from '../utils/streak';

const DashboardShell = ({ data, setData }) => {
  const [currentView, setCurrentView] = useState('dashboard');
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  const markProblemStatus = (problemId, newStatus) => {
    setData(prev => {
      const problem = prev.problems.find(p => p.id === problemId);
      if (!problem) return prev;
      
      let newXp = prev.xp;
      let newAttempts = problem.attempts;
      let newStreak = prev.streak;
      
      if (newStatus === STATUS_TYPES.SOLVED && problem.status !== STATUS_TYPES.SOLVED) {
        newXp += XP_REWARDS[problem.difficulty];
        newStreak = updateStreakOnSolve(prev.streak);
      } else if (newStatus !== STATUS_TYPES.SOLVED && problem.status === STATUS_TYPES.SOLVED) {
        newXp -= XP_REWARDS[problem.difficulty];
      }

      if (newStatus === STATUS_TYPES.DESYNCED && problem.status !== STATUS_TYPES.DESYNCED) {
        newAttempts += 1;
      }

      const updatedProblem = {
        ...problem,
        status: newStatus,
        attempts: newAttempts,
        dateSolved: newStatus === STATUS_TYPES.SOLVED ? new Date().toISOString() : null,
      };

      const newProblems = prev.problems.map(p => p.id === problemId ? updatedProblem : p);
      const newLevel = calculateLevel(newXp);
      
      const newSyncPercent = calculateSyncPercent(newProblems, problem.region);
      const newRegions = prev.regions.map(r => 
        r.name === problem.region ? { ...r, syncPercent: newSyncPercent } : r
      );

      return {
        ...prev,
        xp: newXp,
        level: newLevel,
        problems: newProblems,
        regions: newRegions,
        streak: newStreak
      };
    });
  };

  const renderContent = () => {
    // We wrap each view in animate-fade-in and use key={currentView} to force re-render/animation
    let content = null;
    switch (currentView) {
      case 'dashboard':
        content = (
          <div className="p-6">
            <h2 className="text-3xl font-serif text-gold mb-2">Dashboard</h2>
            <p className="text-parchment-dark mb-8">Welcome back, Misthios. Your DSA journey awaits.</p>
            
            <div className="bg-navy-800 border-2 border-gold/50 p-6 rounded-lg inline-flex flex-col items-center justify-center min-w-[250px] shadow-lg shadow-gold/10">
              <div className="flex items-center gap-3 text-gold mb-2">
                <Flame size={32} className={data.streak.current > 0 ? 'text-spartan-red' : 'text-navy-600'} />
                <h3 className="text-xl font-serif">Eagle Vision Charge</h3>
              </div>
              <div className="text-4xl font-serif text-white mb-2">{data.streak.current} Days</div>
              <p className="text-xs text-parchment-dark uppercase tracking-widest">Longest Charge: {data.streak.longest} Days</p>
            </div>
          </div>
        );
        break;
      case 'regions':
        content = <RegionsMap data={data} setData={setData} markProblemStatus={markProblemStatus} />;
        break;
      case 'cultist':
        content = <CultistBoard data={data} markProblemStatus={markProblemStatus} />;
        break;
      case 'journal':
        content = <Journal data={data} />;
        break;
      case 'stats':
        content = <Stats data={data} />;
        break;
      default:
        content = null;
    }

    return (
      <div key={currentView} className="h-full animate-fade-in">
        {content}
      </div>
    );
  };

  return (
    <div className="flex flex-col md:flex-row h-screen w-screen overflow-hidden bg-navy-900 text-parchment">
      <Navigation currentView={currentView} onViewChange={setCurrentView} />
      
      <main className="flex-1 flex flex-col h-full overflow-hidden relative">
        {/* Top Header for global actions like Save/Load */}
        <header className="h-16 border-b border-navy-700 flex items-center justify-between px-6 shrink-0 bg-navy-800">
          <div className="flex items-center gap-4">
            <span className="text-gold font-serif">Level {data.level}</span>
            <span className="text-parchment-dark text-sm">XP: {data.xp}</span>
          </div>
          
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsSettingsOpen(true)}
              className="flex items-center gap-2 text-sm text-parchment hover:text-gold transition-colors p-2"
              title="Animus Configuration"
            >
              <Settings size={20} /> <span className="hidden sm:inline">Settings</span>
            </button>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto relative">
          {renderContent()}
        </div>
      </main>

      <SettingsModal 
        isOpen={isSettingsOpen} 
        onClose={() => setIsSettingsOpen(false)} 
        setData={setData} 
      />
    </div>
  );
};

export default DashboardShell;
