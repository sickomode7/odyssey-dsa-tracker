import { STATUS_TYPES, XP_REWARDS } from './constants';

export const getSyncPerRegion = (regions) => {
  return regions.map(r => ({
    name: r.name,
    syncPercent: r.syncPercent,
  })).sort((a, b) => b.syncPercent - a.syncPercent); // Sort by highest sync
};

export const getCumulativeXpData = (problems) => {
  const solved = problems.filter(p => p.status === STATUS_TYPES.SOLVED && p.dateSolved);
  
  // Group by date (YYYY-MM-DD)
  const grouped = solved.reduce((acc, p) => {
    const dateStr = p.dateSolved.split('T')[0];
    if (!acc[dateStr]) {
      acc[dateStr] = 0;
    }
    acc[dateStr] += XP_REWARDS[p.difficulty] || 0;
    return acc;
  }, {});

  // Sort by date chronologically
  const sortedDates = Object.keys(grouped).sort();
  
  let cumulative = 0;
  return sortedDates.map(date => {
    cumulative += grouped[date];
    return {
      date,
      xp: cumulative,
      dailyXp: grouped[date]
    };
  });
};

export const getDifficultyBreakdown = (problems) => {
  const solved = problems.filter(p => p.status === STATUS_TYPES.SOLVED);
  
  const counts = solved.reduce((acc, p) => {
    if (!acc[p.difficulty]) acc[p.difficulty] = 0;
    acc[p.difficulty] += 1;
    return acc;
  }, {});

  return Object.keys(counts).map(tier => ({
    name: tier,
    value: counts[tier],
  }));
};

export const getRadarData = (problems, regions) => {
  // We want to show solved vs total per region, or just solved count. 
  // Radar chart works best with numeric scales. Let's use 'Solved' vs 'Identified'.
  return regions.map(r => {
    const regionProblems = problems.filter(p => p.region === r.name);
    const solved = regionProblems.filter(p => p.status === STATUS_TYPES.SOLVED).length;
    return {
      subject: r.name,
      Solved: solved,
      Identified: regionProblems.length,
      fullMark: Math.max(10, regionProblems.length + 2) // scale dynamically
    };
  });
};

export const getHeatmapData = (problems) => {
  const solved = problems.filter(p => p.status === STATUS_TYPES.SOLVED && p.dateSolved);
  
  const counts = solved.reduce((acc, p) => {
    const dateStr = p.dateSolved.split('T')[0];
    acc[dateStr] = (acc[dateStr] || 0) + 1;
    return acc;
  }, {});

  const data = Object.keys(counts).map(date => ({
    date,
    count: counts[date],
    level: Math.min(4, counts[date]) // level 1-4 for heatmap coloring
  }));

  // react-activity-calendar needs at least one entry, if empty, provide today with 0
  if (data.length === 0) {
    const today = new Date().toISOString().split('T')[0];
    return [{ date: today, count: 0, level: 0 }];
  }

  // To make the calendar look good, we should probably ensure it spans back to the earliest solve date 
  // or a few months, but react-activity-calendar handles date ranges automatically based on the data provided if not explicitly set.
  return data;
};

export const getCultistProgress = (problems) => {
  const cultists = problems.filter(p => p.isCultist);
  const cracked = cultists.filter(p => p.status === STATUS_TYPES.SOLVED).length;
  const remaining = cultists.length - cracked;
  
  return {
    total: cultists.length,
    cracked,
    remaining,
    percent: cultists.length > 0 ? Math.round((cracked / cultists.length) * 100) : 0
  };
};
