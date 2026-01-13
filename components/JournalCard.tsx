
import React from 'react';
import { Journal } from '../types';

interface JournalCardProps {
  journal: Journal;
}

export const JournalCard: React.FC<JournalCardProps> = ({ journal }) => {
  const getBadgeClass = () => {
    switch (journal.badgeType) {
      case 'success': return 'bg-emerald-50 text-emerald-700 border-emerald-100';
      case 'warning': return 'bg-amber-50 text-amber-700 border-amber-100';
      case 'info': return 'bg-blue-50 text-blue-700 border-blue-100';
      default: return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  return (
    <div className="group bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col h-full">
      <div className="p-6 flex-grow">
        <div className="flex justify-between items-start mb-4">
          <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-600 px-2 py-0.5 bg-indigo-50 rounded-full">
            {journal.publisher}
          </span>
          {journal.badge && (
            <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-md border ${getBadgeClass()}`}>
              {journal.badge}
            </span>
          )}
        </div>
        
        <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-indigo-600 transition-colors">
          {journal.title}
        </h3>
        
        <p className="text-slate-600 text-sm leading-relaxed mb-6 line-clamp-3">
          {journal.description}
        </p>

        <div className="grid grid-cols-2 gap-4 mt-auto">
          <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
            <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-tighter mb-1">JIF 2024</span>
            <span className="text-lg font-bold text-slate-800">{journal.jif}</span>
          </div>
          <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
            <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-tighter mb-1">
              {journal.sjr ? 'SJR' : 'H-INDEX'}
            </span>
            <span className="text-lg font-bold text-slate-800">
              {journal.sjr || journal.hIndex}
            </span>
          </div>
        </div>
      </div>

      <a 
        href={journal.url} 
        target="_blank" 
        rel="noopener noreferrer"
        className="w-full py-4 px-6 bg-slate-50 text-indigo-700 font-bold text-sm text-center border-t border-slate-100 hover:bg-indigo-600 hover:text-white transition-all duration-300 flex items-center justify-center gap-2"
      >
        Accedi alla Rivista
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
        </svg>
      </a>
    </div>
  );
};
