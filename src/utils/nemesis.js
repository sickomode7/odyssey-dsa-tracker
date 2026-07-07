import { STATUS_TYPES, CULTIST_RANKS } from './constants';

export const calculateNemesisTopics = (problems) => {
  const nemesisMap = {};

  const now = new Date();
  
  problems.forEach(problem => {
    if (problem.status !== STATUS_TYPES.SOLVED) {
      let score = 0;
      
      // Points from attempts
      if (problem.attempts > 0) {
        score += problem.attempts;
      }
      
      // Points from age (if older than 7 days)
      if (problem.dateAdded) {
        const addedDate = new Date(problem.dateAdded);
        const diffTime = Math.abs(now - addedDate);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)); 
        if (diffDays > 7 && problem.attempts === 0) {
           // Treat untouched old problems as at least 2 fails equivalent
           score += 2;
        }
      }

      if (score > 0) {
        if (!nemesisMap[problem.region]) {
          nemesisMap[problem.region] = 0;
        }
        nemesisMap[problem.region] += score;
      }
    }
  });

  const nemesisList = [];
  
  for (const [topicTag, score] of Object.entries(nemesisMap)) {
    if (score >= 1) {
      let rank = CULTIST_RANKS.RECRUIT;
      if (score >= 5) {
        rank = CULTIST_RANKS.CHAMPION;
      } else if (score >= 3) {
        rank = CULTIST_RANKS.VETERAN;
      }
      nemesisList.push({
        topicTag,
        score,
        rank
      });
    }
  }

  // Sort by highest score first
  return nemesisList.sort((a, b) => b.score - a.score);
};
