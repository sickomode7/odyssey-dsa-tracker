import { getInitialData } from './initialData';

const STORAGE_KEY = 'odyssey-save';

export const loadData = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      return JSON.parse(saved);
    }
  } catch (e) {
    console.error('Failed to load data:', e);
  }
  return getInitialData();
};

export const saveData = (data) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.error('Storage quota exceeded or unavailable:', error);
    throw new Error('Failed to save memory. Storage may be full or disabled.');
  }
};

export const exportData = () => {
  const data = loadData();
  const dataStr = JSON.stringify(data, null, 2);
  const blob = new Blob([dataStr], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `odyssey-save-${new Date().toISOString().split('T')[0]}.json`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

export const importData = (file, onSuccess, onError) => {
  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const data = JSON.parse(e.target.result);
      // Basic validation
      if (data && data.problems && data.regions) {
        saveData(data);
        if (onSuccess) onSuccess(data);
      } else {
        throw new Error('Invalid save file format.');
      }
    } catch (error) {
      if (onError) onError(error);
    }
  };
  reader.readAsText(file);
};
