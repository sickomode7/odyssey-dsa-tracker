import React, { useState } from 'react';
import { X, Upload, Download, Skull } from 'lucide-react';
import { exportData, importData } from '../data/storage';

const SettingsModal = ({ isOpen, onClose, setData }) => {
  const [confirmReset, setConfirmReset] = useState(false);

  if (!isOpen) return null;

  const handleExport = () => {
    exportData();
  };

  const handleImport = (e) => {
    const file = e.target.files[0];
    if (file) {
      importData(
        file,
        (newData) => {
          setData(newData);
          alert('Memory successfully synchronized.');
          onClose();
        },
        (error) => {
          alert('Failed to load memory segment.');
        }
      );
    }
  };

  const handleReset = () => {
    if (confirmReset) {
      localStorage.removeItem('odyssey-save');
      window.location.reload();
    } else {
      setConfirmReset(true);
    }
  };

  return (
    <div className="fixed inset-0 bg-navy-900/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
      <div className="bg-navy-800 border-2 border-gold rounded-lg max-w-md w-full shadow-2xl relative overflow-hidden">
        
        {/* Header */}
        <div className="border-b border-navy-700 p-4 flex justify-between items-center bg-navy-900">
          <h2 className="text-xl font-serif text-gold">Animus Configuration</h2>
          <button 
            onClick={onClose} 
            className="text-parchment-dark hover:text-white transition-colors p-1"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          
          <div>
            <h3 className="text-sm uppercase tracking-widest text-parchment-dark mb-3 font-bold">Memory Management</h3>
            <div className="grid grid-cols-2 gap-3">
              <button 
                onClick={handleExport}
                className="flex flex-col items-center justify-center gap-2 bg-navy-900 border border-navy-600 rounded p-4 text-parchment hover:border-gold hover:text-gold transition-colors"
              >
                <Download size={24} />
                <span className="text-sm font-bold">Export JSON</span>
              </button>
              
              <label className="flex flex-col items-center justify-center gap-2 bg-navy-900 border border-navy-600 rounded p-4 text-parchment hover:border-gold hover:text-gold transition-colors cursor-pointer">
                <Upload size={24} />
                <span className="text-sm font-bold">Import JSON</span>
                <input type="file" accept=".json" onChange={handleImport} className="hidden" />
              </label>
            </div>
          </div>

          <div className="border-t border-navy-700 pt-6">
            <h3 className="text-sm uppercase tracking-widest text-spartan-red mb-3 font-bold">Danger Zone</h3>
            
            <div className="bg-navy-900 border border-spartan-red/30 rounded p-4">
              <p className="text-xs text-parchment-dark mb-4">
                This will permanently delete your local memory segment. All regions, problems, and xp will be lost forever.
              </p>
              
              <button 
                onClick={handleReset}
                className={`w-full py-2 px-4 rounded flex items-center justify-center gap-2 font-bold transition-all ${
                  confirmReset 
                    ? "bg-spartan-red text-white animate-pulse" 
                    : "bg-transparent border border-spartan-red text-spartan-red hover:bg-spartan-red/10"
                }`}
              >
                <Skull size={18} />
                {confirmReset ? "CONFIRM ERASURE" : "Erase Memory Segment"}
              </button>
              
              {confirmReset && (
                <button 
                  onClick={() => setConfirmReset(false)}
                  className="w-full mt-2 py-2 text-xs text-parchment-dark hover:text-white transition-colors"
                >
                  Cancel
                </button>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default SettingsModal;
