import { DIFFICULTY_TIERS, STATUS_TYPES, PLATFORMS } from '../utils/constants';

export const INITIAL_REGIONS = [
  { name: 'Kephallonia', topicTag: 'Arrays & Hashing', syncPercent: 0 },
  { name: 'Megaris', topicTag: 'Two Pointers', syncPercent: 0 },
  { name: 'Phokis', topicTag: 'Sliding Window & Stack', syncPercent: 0 },
  { name: 'Attika', topicTag: 'Trees & Graphs', syncPercent: 0 },
  { name: 'Korinthia', topicTag: 'Linked Lists', syncPercent: 0 },
  { name: 'Argolis', topicTag: 'Binary Search', syncPercent: 0 },
  { name: 'Lakonia', topicTag: 'Greedy & 1D DP', syncPercent: 0 }, // Sparta
  { name: 'Messenia', topicTag: '2D DP & Advanced Graphs', syncPercent: 0 },
  { name: 'Boeotia', topicTag: 'Backtracking & Tries', syncPercent: 0 },
  { name: 'Makedonia', topicTag: 'Bit Manipulation & Math', syncPercent: 0 },
];

export const getInitialData = () => ({
  problems: [],
  regions: [...INITIAL_REGIONS],
  xp: 0,
  level: 1,
  streak: {
    current: 0,
    longest: 0,
    lastActiveDate: null,
  },
  nemesisList: [], // { topicTag, timesFailed, rank }
});
