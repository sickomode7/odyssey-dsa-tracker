import React, { useState } from 'react';
import { calculateNemesisTopics } from '../utils/nemesis';
import { STATUS_TYPES, CULTIST_RANKS } from '../utils/constants';
import { Check, X, Shield, Sword, Skull } from 'lucide-react';
import clsx from 'clsx';

const CultistBoard = ({ data, markProblemStatus }) => {
  const [recentlyRevealed, setRecentlyRevealed] = useState({});

  const cultistProblems = data.problems.filter(p => p.isCultist);
  const nemesisList = calculateNemesisTopics(data.problems);

  const handleSolve = (problemId) => {
    markProblemStatus(problemId, STATUS_TYPES.SOLVED);
    setRecentlyRevealed(prev => ({ ...prev, [problemId]: true }));
    // Remove the reveal animation class after 2 seconds
    setTimeout(() => {
      setRecentlyRevealed(prev => ({ ...prev, [problemId]: false }));
    }, 2000);
  };

  const renderRankBadge = (rank) => {
    switch (rank) {
      case CULTIST_RANKS.RECRUIT:
        return <span className="bg-navy-700 text-parchment-dark text-xs px-2 py-1 rounded flex items-center gap-1 border border-navy-600"><Shield size={12}/> Recruit</span>;
      case CULTIST_RANKS.VETERAN:
        return <span className="bg-gold-dark text-navy-900 font-bold text-xs px-2 py-1 rounded flex items-center gap-1 border border-gold"><Sword size={12}/> Veteran</span>;
      case CULTIST_RANKS.CHAMPION:
        return <span className="bg-spartan-red text-white font-bold text-xs px-2 py-1 rounded flex items-center gap-1 border border-spartan-red-light"><Skull size={12}/> Champion</span>;
      default:
        return null;
    }
  };

  return (
    <div className="p-6 h-full flex flex-col overflow-y-auto">
      <div className="mb-8">
        <h2 className="text-3xl font-serif text-gold mb-2">Cultist Board</h2>
        <p className="text-parchment-dark">Unmask the hardest targets and track down your Nemeses.</p>
      </div>

      {/* Nemesis Section */}
      <div className="mb-12">
        <h3 className="text-xl font-serif text-spartan-red mb-4 border-b border-navy-700 pb-2">The Nemesis Network</h3>
        {nemesisList.length === 0 ? (
          <div className="bg-navy-800 p-6 rounded-lg border border-navy-700 text-center text-parchment-dark">
            <p>You have no Nemesis topics at this time. Your skills are unmatched.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {nemesisList.map(nemesis => (
              <div key={nemesis.topicTag} className="bg-navy-800 border border-spartan-red/30 p-4 rounded-lg flex flex-col items-start gap-3">
                <div className="w-full flex justify-between items-center">
                  <h4 className="text-lg font-serif text-white">{nemesis.topicTag}</h4>
                  {renderRankBadge(nemesis.rank)}
                </div>
                <p className="text-xs text-parchment-dark uppercase tracking-widest">Threat Score: {nemesis.score}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Cultists Section */}
      <div>
        <h3 className="text-xl font-serif text-gold mb-4 border-b border-navy-700 pb-2">Cultist Targets</h3>
        {cultistProblems.length === 0 ? (
          <div className="bg-navy-800 p-6 rounded-lg border border-navy-700 text-center text-parchment-dark">
            <p>No Cultists identified yet. Mark a target as a Cultist when logging to track them here.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {cultistProblems.map(problem => {
              const isSolved = problem.status === STATUS_TYPES.SOLVED;
              const isRevealing = recentlyRevealed[problem.id];
              
              return (
                <div 
                  key={problem.id} 
                  className={clsx(
                    "relative overflow-hidden rounded-lg border p-5 min-h-[160px] flex flex-col justify-between transition-all duration-500",
                    isSolved ? "bg-navy-800 border-gold" : "bg-navy-900 border-navy-600",
                    isRevealing && "animate-cultist-reveal"
                  )}
                >
                  {/* Background overlay for unsolved state (Masked) */}
                  {!isSolved && (
                    <div className="absolute inset-0 bg-navy-800/80 backdrop-blur-sm z-0 pointer-events-none flex items-center justify-center">
                       <Skull size={64} className="text-navy-900 opacity-50" />
                    </div>
                  )}

                  <div className="relative z-10 flex-1">
                    {!isSolved ? (
                      <div className="text-center mt-2">
                        <span className="text-xs uppercase tracking-widest text-spartan-red font-bold block mb-2">Masked Target</span>
                        <p className="text-sm italic text-parchment-dark">"{problem.notes || 'No clues found yet...'}"</p>
                      </div>
                    ) : (
                      <div>
                        <div className="flex justify-between items-start mb-2">
                          <h4 className="text-lg font-bold text-gold-light">{problem.title}</h4>
                          <span className="text-xs uppercase tracking-widest text-gold font-bold">Unmasked</span>
                        </div>
                        <p className="text-xs text-parchment-dark uppercase">{problem.region}</p>
                        <p className="text-sm text-parchment mt-3">{problem.notes}</p>
                      </div>
                    )}
                  </div>
                  
                  <div className="relative z-10 mt-4 flex justify-between items-end">
                    <div>
                      <span className="text-xs px-2 py-0.5 rounded bg-navy-900 border border-navy-700 text-parchment-dark mr-2">
                        {problem.difficulty}
                      </span>
                    </div>
                    {!isSolved && (
                      <button 
                        onClick={() => handleSolve(problem.id)}
                        className="p-2 rounded bg-spartan-red/10 border border-spartan-red text-spartan-red hover:bg-spartan-red hover:text-white transition-colors"
                        title="Eliminate Target"
                      >
                        <Check size={18} />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default CultistBoard;
