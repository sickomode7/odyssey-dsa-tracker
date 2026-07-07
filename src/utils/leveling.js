export const calculateLevel = (xp) => {
  return Math.floor(Math.sqrt(xp / 50)) + 1;
};

export const calculateSyncPercent = (problems, regionName) => {
  const regionProblems = problems.filter(p => p.region === regionName);
  if (regionProblems.length === 0) return 0;
  
  const solvedCount = regionProblems.filter(p => p.status === 'solved').length;
  return Math.round((solvedCount / regionProblems.length) * 100);
};
