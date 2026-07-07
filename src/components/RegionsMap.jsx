import React, { useState } from 'react';
import { DIFFICULTY_TIERS, STATUS_TYPES, PLATFORMS, XP_REWARDS } from '../utils/constants';
import { calculateLevel, calculateSyncPercent } from '../utils/leveling';
import { Check, X, ArrowLeft, Plus } from 'lucide-react';
import clsx from 'clsx';

const RegionsMap = ({ data, setData, markProblemStatus }) => {
  const [selectedRegion, setSelectedRegion] = useState(null);
  const [showLogForm, setShowLogForm] = useState(false);
  const [newProblem, setNewProblem] = useState({
    title: '',
    difficulty: DIFFICULTY_TIERS.NOVICE,
    platform: PLATFORMS.LEETCODE,
    notes: '',
    isCultist: false,
  });

  const handleRegionClick = (region) => {
    setSelectedRegion(region);
    setShowLogForm(false);
  };

  const handleFormChange = (e) => {
    const { name, value, type, checked } = e.target;
    setNewProblem(prev => ({ 
      ...prev, 
      [name]: type === 'checkbox' ? checked : value 
    }));
  };

  const submitNewProblem = (e) => {
    e.preventDefault();
    if (!newProblem.title) return;

    const problem = {
      id: crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(),
      title: newProblem.title,
      region: selectedRegion.name,
      difficulty: newProblem.difficulty,
      status: STATUS_TYPES.UNSOLVED,
      dateSolved: null,
      dateAdded: new Date().toISOString(),
      attempts: 0,
      notes: newProblem.notes,
      platform: newProblem.platform,
      isCultist: newProblem.isCultist,
    };

    const newProblems = [...data.problems, problem];
    
    // Update region sync percent
    const newSyncPercent = calculateSyncPercent(newProblems, selectedRegion.name);
    const newRegions = data.regions.map(r => 
      r.name === selectedRegion.name ? { ...r, syncPercent: newSyncPercent } : r
    );

    setData(prev => ({
      ...prev,
      problems: newProblems,
      regions: newRegions
    }));

    setNewProblem({
      title: '',
      difficulty: DIFFICULTY_TIERS.NOVICE,
      platform: PLATFORMS.LEETCODE,
      notes: '',
      isCultist: false,
    });
    setShowLogForm(false);
  };


  if (selectedRegion) {
    const regionProblems = data.problems.filter(p => p.region === selectedRegion.name);
    const syncPercent = data.regions.find(r => r.name === selectedRegion.name)?.syncPercent || 0;

    return (
      <div className="p-6">
        <button 
          onClick={() => setSelectedRegion(null)}
          className="flex items-center gap-2 text-gold hover:text-gold-light mb-6 transition-colors"
        >
          <ArrowLeft size={20} /> Back to Map
        </button>
        
        <div className="flex justify-between items-end mb-8 border-b border-navy-700 pb-4">
          <div>
            <h2 className="text-3xl font-serif text-gold">{selectedRegion.name}</h2>
            <p className="text-parchment-dark tracking-wider uppercase text-sm mt-1">{selectedRegion.topicTag}</p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-serif text-white">{syncPercent}%</div>
            <div className="text-xs text-gold-dark uppercase tracking-widest">Synced</div>
          </div>
        </div>

        <div className="mb-6 flex justify-between items-center">
          <h3 className="text-xl font-serif text-parchment">Region Targets</h3>
          <button 
            onClick={() => setShowLogForm(!showLogForm)}
            className="flex items-center gap-2 bg-navy-800 hover:bg-navy-700 border border-gold text-gold px-4 py-2 rounded transition-colors"
          >
            <Plus size={16} /> Log Target
          </button>
        </div>

        {showLogForm && (
          <form onSubmit={submitNewProblem} className="bg-navy-800 p-4 rounded-lg mb-8 border border-navy-700">
            <h4 className="text-lg text-gold mb-4 font-serif">Identify New Target</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-xs uppercase tracking-widest text-parchment-dark mb-1">Target Name (Title)</label>
                <input 
                  type="text" 
                  name="title"
                  required
                  value={newProblem.title}
                  onChange={handleFormChange}
                  className="w-full bg-navy-900 border border-navy-700 rounded p-2 text-parchment focus:border-gold outline-none"
                  placeholder="e.g. Two Sum"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-widest text-parchment-dark mb-1">Difficulty Tier</label>
                <select 
                  name="difficulty" 
                  value={newProblem.difficulty} 
                  onChange={handleFormChange}
                  className="w-full bg-navy-900 border border-navy-700 rounded p-2 text-parchment focus:border-gold outline-none"
                >
                  {Object.values(DIFFICULTY_TIERS).map(tier => (
                    <option key={tier} value={tier}>{tier}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs uppercase tracking-widest text-parchment-dark mb-1">Platform</label>
                <select 
                  name="platform" 
                  value={newProblem.platform} 
                  onChange={handleFormChange}
                  className="w-full bg-navy-900 border border-navy-700 rounded p-2 text-parchment focus:border-gold outline-none"
                >
                  {Object.values(PLATFORMS).map(plat => (
                    <option key={plat} value={plat}>{plat.charAt(0).toUpperCase() + plat.slice(1)}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs uppercase tracking-widest text-parchment-dark mb-1">Initial Intel (Notes)</label>
                <input 
                  type="text" 
                  name="notes"
                  value={newProblem.notes}
                  onChange={handleFormChange}
                  className="w-full bg-navy-900 border border-navy-700 rounded p-2 text-parchment focus:border-gold outline-none"
                  placeholder="Any initial thoughts..."
                />
              </div>
            </div>
            <div className="flex items-center gap-2 mb-4 mt-2">
              <input
                type="checkbox"
                id="isCultist"
                name="isCultist"
                checked={newProblem.isCultist}
                onChange={handleFormChange}
                className="w-4 h-4 accent-spartan-red cursor-pointer"
              />
              <label htmlFor="isCultist" className="text-sm text-spartan-red cursor-pointer uppercase tracking-widest font-bold">
                Mark as Cultist Target (Hard / Nemesis)
              </label>
            </div>
            <div className="flex justify-end gap-3">
              <button type="button" onClick={() => setShowLogForm(false)} className="px-4 py-2 text-parchment-dark hover:text-white">Cancel</button>
              <button type="submit" className="bg-gold text-navy-900 font-bold px-6 py-2 rounded hover:bg-gold-light transition-colors">Confirm Target</button>
            </div>
          </form>
        )}

        {regionProblems.length === 0 ? (
          <div className="text-center py-12 text-parchment-dark border border-dashed border-navy-700 rounded-lg">
            No targets identified in this region yet.
          </div>
        ) : (
          <div className="space-y-4">
            {regionProblems.map(problem => (
              <div key={problem.id} className={clsx(
                "p-4 rounded-lg border flex flex-col md:flex-row justify-between items-start md:items-center gap-4 transition-colors",
                problem.status === STATUS_TYPES.SOLVED ? "bg-navy-800/50 border-gold/30" : 
                problem.status === STATUS_TYPES.DESYNCED ? "bg-spartan-red/10 border-spartan-red/30" : 
                "bg-navy-800 border-navy-700"
              )}>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className={clsx(
                      "font-medium text-lg",
                      problem.status === STATUS_TYPES.SOLVED ? "text-gold-light line-through opacity-80" : "text-white"
                    )}>{problem.title}</h4>
                    <span className="text-xs px-2 py-0.5 rounded bg-navy-900 border border-navy-700 text-parchment-dark">
                      {problem.difficulty}
                    </span>
                    <span className="text-xs px-2 py-0.5 rounded bg-navy-900 border border-navy-700 text-parchment-dark capitalize">
                      {problem.platform}
                    </span>
                  </div>
                  {problem.notes && (
                    <p className="text-sm text-parchment-dark mt-2">{problem.notes}</p>
                  )}
                  <div className="text-xs text-navy-400 mt-2 flex items-center gap-4">
                    <span>Attempts: {problem.attempts}</span>
                    {problem.status === STATUS_TYPES.DESYNCED && <span className="text-spartan-red-light uppercase tracking-widest font-bold">Desynchronized</span>}
                  </div>
                </div>
                
                <div className="flex gap-2">
                  <button 
                    onClick={() => markProblemStatus(problem.id, STATUS_TYPES.DESYNCED)}
                    className="p-2 rounded bg-navy-900 border border-spartan-red/50 text-spartan-red hover:bg-spartan-red/20 transition-colors"
                    title="Mark Attempted (Desynchronized)"
                  >
                    <X size={20} />
                  </button>
                  <button 
                    onClick={() => markProblemStatus(problem.id, STATUS_TYPES.SOLVED)}
                    className="p-2 rounded bg-navy-900 border border-gold/50 text-gold hover:bg-gold/20 transition-colors"
                    title="Mark Solved (Synchronized)"
                  >
                    <Check size={20} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="p-6">
      <h2 className="text-3xl font-serif text-gold mb-2">Regions Map</h2>
      <p className="text-parchment-dark mb-8">Select a region to review its targets and synchronization status.</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {data.regions.map(region => (
          <button 
            key={region.name}
            onClick={() => handleRegionClick(region)}
            className="bg-navy-800 border border-navy-700 p-6 rounded-lg hover:border-gold transition-all text-left group relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <span className="text-6xl font-serif">{region.name.charAt(0)}</span>
            </div>
            <h3 className="text-xl font-serif text-white group-hover:text-gold transition-colors">{region.name}</h3>
            <p className="text-sm text-gold-dark uppercase tracking-widest mt-1 mb-6">{region.topicTag}</p>
            
            <div className="w-full h-1 bg-navy-900 rounded overflow-hidden">
              <div 
                className={clsx(
                  "h-full transition-all duration-500",
                  region.syncPercent === 100 ? "bg-gold" : "bg-gold-dark"
                )}
                style={{ width: `${region.syncPercent}%` }}
              />
            </div>
            <div className="mt-2 text-right text-xs font-mono text-parchment-dark">
              {region.syncPercent}% SYNC
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default RegionsMap;
