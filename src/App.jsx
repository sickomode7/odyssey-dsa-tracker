import React, { useState, useEffect } from 'react';
import LoadingScreen from './components/LoadingScreen';
import DashboardShell from './components/DashboardShell';
import { loadData, saveData } from './data/storage';
import { checkAndResetStreak } from './utils/streak';

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [data, setData] = useState(null);
  const [storageError, setStorageError] = useState(null);

  useEffect(() => {
    // Load initial data
    const savedData = loadData();
    const validatedData = {
      ...savedData,
      streak: checkAndResetStreak(savedData.streak)
    };
    setData(validatedData);
  }, []);

  useEffect(() => {
    if (data) {
      try {
        saveData(data);
        setStorageError(null);
      } catch (err) {
        setStorageError(err.message);
      }
    }
  }, [data]);

  const handleLoadingComplete = () => {
    setIsLoading(false);
  };

  if (isLoading || !data) {
    return <LoadingScreen onComplete={() => setIsLoading(false)} />;
  }

  return (
    <>
      {storageError && (
        <div className="fixed top-0 left-0 right-0 z-50 bg-spartan-red text-white p-2 text-center text-sm font-bold animate-fade-in shadow-md">
          ⚠️ {storageError}
        </div>
      )}
      <DashboardShell data={data} setData={setData} />
    </>
  );
}

export default App;
