import React from 'react';
import { CurriculumItem } from '../types';

interface LessonCardProps {
  item: CurriculumItem;
  index: number;
  onClick: () => void;
  disabled: boolean;
}

export const LessonCard: React.FC<LessonCardProps> = ({ item, index, onClick, disabled }) => {
  return (
    <div 
      onClick={disabled ? undefined : onClick}
      className={`relative group bg-white border border-stone-200 rounded-xl p-6 transition-all duration-300 ${disabled ? 'opacity-50 cursor-not-allowed' : 'hover:shadow-lg cursor-pointer hover:border-emerald-300'}`}
    >
      <div className="flex justify-between items-start mb-4">
        <span className={`inline-flex items-center justify-center w-8 h-8 rounded-full text-sm font-bold ${disabled ? 'bg-stone-100 text-stone-400' : 'bg-emerald-100 text-emerald-700'}`}>
          {index + 1}
        </span>
        <span className="text-xs font-medium px-2 py-1 bg-stone-100 text-stone-600 rounded-full">
          {item.category}
        </span>
      </div>
      <h3 className="text-lg font-bold text-stone-800 mb-2 group-hover:text-emerald-700 transition-colors">
        {item.title}
      </h3>
      <p className="text-stone-600 text-sm line-clamp-2 mb-4">
        {item.description}
      </p>
      <div className="flex items-center text-xs text-stone-400 gap-1">
        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
        {item.duration}
      </div>
    </div>
  );
};
