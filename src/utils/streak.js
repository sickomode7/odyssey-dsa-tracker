export const getStartOfDay = (date = new Date()) => {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  return d.getTime();
};

export const checkAndResetStreak = (streakState) => {
  if (!streakState.lastActiveDate) return streakState;

  const lastActive = getStartOfDay(new Date(streakState.lastActiveDate));
  const today = getStartOfDay();
  const diffDays = Math.round((today - lastActive) / (1000 * 60 * 60 * 24));

  if (diffDays > 1) {
    return {
      ...streakState,
      current: 0,
      // lastActiveDate stays as is until they solve a problem
    };
  }

  return streakState;
};

export const updateStreakOnSolve = (streakState) => {
  const today = getStartOfDay();
  const lastActive = streakState.lastActiveDate ? getStartOfDay(new Date(streakState.lastActiveDate)) : null;

  if (lastActive === today) {
    // Already solved a problem today, streak doesn't change
    return streakState;
  }

  const diffDays = lastActive ? Math.round((today - lastActive) / (1000 * 60 * 60 * 24)) : Infinity;

  let newCurrent = streakState.current;
  if (diffDays > 1) {
    // Missed a day
    newCurrent = 1;
  } else {
    // Consecutive day or first solve
    newCurrent += 1;
  }

  const newLongest = Math.max(newCurrent, streakState.longest);

  return {
    current: newCurrent,
    longest: newLongest,
    lastActiveDate: new Date().toISOString(),
  };
};
