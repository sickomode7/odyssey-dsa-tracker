import React from 'react';
import { STATUS_TYPES } from '../utils/constants';
import { BookOpen } from 'lucide-react';
import clsx from 'clsx';

const Journal = ({ data }) => {
  const solvedProblems = data.problems
    .filter(p => p.status === STATUS_TYPES.SOLVED)
    .sort((a, b) => new Date(b.dateSolved) - new Date(a.dateSolved));

  const formatDate = (dateString) => {
    if (!dateString) return 'Unknown Date';
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  };

  return (
    <div className="p-6 h-full flex flex-col overflow-y-auto">
      <div className="mb-8">
        <h2 className="text-3xl font-serif text-gold mb-2">Memory Logs</h2>
        <p className="text-parchment-dark">A record of your synchronized targets and conquered trials.</p>
      </div>

      {solvedProblems.length === 0 ? (
        <div className="bg-navy-800 p-12 rounded-lg border border-navy-700 text-center flex flex-col items-center justify-center">
          <BookOpen size={48} className="text-navy-600 mb-4" />
          <p className="text-parchment-dark font-serif text-lg">The journal is empty.</p>
          <p className="text-navy-400 text-sm mt-2">Identify and resolve targets in the Regions Map to fill your memory logs.</p>
        </div>
      ) : (
        <div className="relative border-l-2 border-gold-dark/30 ml-4 md:ml-6 space-y-12 pb-12">
          {solvedProblems.map(problem => (
            <div key={problem.id} className="relative pl-8 md:pl-12">
              {/* Timeline dot */}
              <div className="absolute w-4 h-4 rounded-full bg-gold -left-[9px] top-1.5 border-4 border-navy-900 shadow-md shadow-gold/20" />
              
              <div className="bg-navy-800 border border-navy-700 p-6 rounded-lg hover:border-gold/50 transition-colors shadow-lg">
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4">
                  <div>
                    <h3 className="text-xl font-serif text-white mb-1">{problem.title}</h3>
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="text-gold-dark uppercase tracking-widest">{problem.region}</span>
                      <span className="text-navy-500">•</span>
                      <span className="text-parchment-dark">{problem.difficulty}</span>
                      <span className="text-navy-500">•</span>
                      <span className="text-parchment-dark capitalize">{problem.platform}</span>
                    </div>
                  </div>
                  
                  <div className="text-right shrink-0">
                    <span className="text-xs font-mono text-navy-400 block">{formatDate(problem.dateSolved)}</span>
                    {problem.isCultist && (
                      <span className="inline-block mt-1 text-[10px] uppercase tracking-widest bg-spartan-red/20 text-spartan-red border border-spartan-red/50 px-2 py-0.5 rounded">Cultist Defeated</span>
                    )}
                  </div>
                </div>

                {problem.notes ? (
                  <div className="bg-navy-900/50 p-4 rounded text-sm text-parchment italic border-l-2 border-gold/50">
                    "{problem.notes}"
                  </div>
                ) : (
                  <div className="text-sm text-navy-500 italic">No additional intel recorded for this memory.</div>
                )}
                
                {problem.attempts > 0 && (
                  <div className="mt-4 text-xs text-navy-400">
                    Failed synchronizations prior to success: {problem.attempts}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Journal;
