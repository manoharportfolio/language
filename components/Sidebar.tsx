import React from 'react';
import { JapaneseLevel } from '../types';

interface SidebarProps {
  currentView: string;
  onNavigate: (view: 'dashboard' | 'chat') => void;
  level: JapaneseLevel;
  setLevel: (level: JapaneseLevel) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentView, onNavigate, level, setLevel }) => {
  return (
    <div className="w-64 bg-stone-900 text-stone-300 flex flex-col h-full border-r border-stone-800">
      <div className="p-6 border-b border-stone-800">
        <h1 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
          <span className="text-emerald-500">先生</span> AI
        </h1>
        <p className="text-xs text-stone-500 mt-1">NihongoFlow Tutor</p>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        <button
          onClick={() => onNavigate('dashboard')}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
            currentView === 'dashboard' ? 'bg-emerald-900/30 text-emerald-400' : 'hover:bg-stone-800'
          }`}
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
          Learning Path
        </button>
        <button
          onClick={() => onNavigate('chat')}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
            currentView === 'chat' ? 'bg-emerald-900/30 text-emerald-400' : 'hover:bg-stone-800'
          }`}
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" /></svg>
          Conversation Practice
        </button>
      </nav>

      <div className="p-4 border-t border-stone-800">
        <label className="block text-xs uppercase text-stone-500 font-semibold mb-2">Proficiency Level</label>
        <select
          value={level}
          onChange={(e) => setLevel(e.target.value as JapaneseLevel)}
          className="w-full bg-stone-800 border border-stone-700 text-sm text-white rounded-md p-2 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
        >
          {Object.values(JapaneseLevel).map((lvl) => (
            <option key={lvl} value={lvl}>{lvl}</option>
          ))}
        </select>
      </div>
    </div>
  );
};
