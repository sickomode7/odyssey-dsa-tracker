import React from 'react';
import { 
  LayoutDashboard, 
  Map as MapIcon, 
  Skull, 
  BookOpen, 
  BarChart3 
} from 'lucide-react';
import clsx from 'clsx';

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'regions', label: 'Regions Map', icon: MapIcon },
  { id: 'cultist', label: 'Cultist Board', icon: Skull },
  { id: 'journal', label: 'Journal', icon: BookOpen },
  { id: 'stats', label: 'Stats', icon: BarChart3 },
];

const Navigation = ({ currentView, onViewChange }) => {
  return (
    <nav className="w-full md:w-64 bg-navy-800 border-b md:border-b-0 md:border-r border-navy-700 flex flex-row md:flex-col p-4 overflow-x-auto md:overflow-x-visible">
      <div className="hidden md:block mb-8 text-center">
        <h2 className="text-xl font-serif text-gold uppercase tracking-widest">Odyssey</h2>
        <p className="text-xs text-gold-dark uppercase tracking-widest">DSA Tracker</p>
      </div>

      <ul className="flex flex-row md:flex-col gap-2 w-full">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;
          return (
            <li key={item.id} className="flex-shrink-0 md:flex-shrink">
              <button
                onClick={() => onViewChange(item.id)}
                className={clsx(
                  'flex items-center gap-3 w-full px-4 py-3 rounded-md transition-colors duration-200',
                  isActive 
                    ? 'bg-navy-700 text-gold shadow-md border-l-4 border-gold' 
                    : 'text-parchment-dark hover:bg-navy-700 hover:text-parchment'
                )}
              >
                <Icon size={20} className={isActive ? 'text-gold' : 'text-current'} />
                <span className="font-medium hidden md:inline">{item.label}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

export default Navigation;
