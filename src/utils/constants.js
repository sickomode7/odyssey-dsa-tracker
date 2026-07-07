export const DIFFICULTY_TIERS = {
  NOVICE: 'Novice',
  MERCENARY: 'Mercenary',
  MASTER_ASSASSIN: 'Master Assassin',
  LEGENDARY: 'Legendary',
};

export const STATUS_TYPES = {
  UNSOLVED: 'unsolved',
  DESYNCED: 'desynced', // Attempted but failed/gave up
  SOLVED: 'solved',
};

export const PLATFORMS = {
  LEETCODE: 'leetcode',
  CODEFORCES: 'codeforces',
  CODECHEF: 'codechef',
};

export const CULTIST_RANKS = {
  RECRUIT: 'Recruit',
  VETERAN: 'Veteran',
  CHAMPION: 'Champion',
};

export const XP_REWARDS = {
  [DIFFICULTY_TIERS.NOVICE]: 10,
  [DIFFICULTY_TIERS.MERCENARY]: 25,
  [DIFFICULTY_TIERS.MASTER_ASSASSIN]: 50,
  [DIFFICULTY_TIERS.LEGENDARY]: 100,
};
