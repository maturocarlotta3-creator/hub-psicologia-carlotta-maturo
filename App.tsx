
import React, { useState, useMemo } from 'react';
import { CategoryType } from './types';
import { JOURNALS_DATA, METRIC_DEFINITIONS } from './constants';
import { JournalCard } from './components/JournalCard';
import { MetricsDashboard } from './components/MetricsDashboard';

type ViewMode = 'directory' | 'search';

const App: React.FC = () => {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState<CategoryType | 'all'>('all');
  const [viewMode, setViewMode] = useState<ViewMode>('directory');

  const filteredJournals = useMemo(() => {
    return JOURNALS_DATA.filter(j => {
      const matchesSearch = j.title.toLowerCase().includes(search.toLowerCase()) || 
                            j.publisher.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = activeCategory === 'all' || j.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [search, activeCategory]);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Top Navbar Istituzionale */}
      <nav className="bg-indigo-950 text-white sticky top-0 z-50 shadow-md">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-white rounded flex items-center justify-center text-indigo-950 font-black text-xl shadow-sm">Ψ</div>
            <div className="flex flex-col">
              <span className="font-bold tracking-tight text-sm leading-none">HUB PSICOLOGIA</span>
              <span className="text-[10px] text-indigo-300 font-medium uppercase tracking-widest mt-1">Scientific Research Portal</span>
            </div>
          </div>
          <div className="hidden md:flex gap-1 text-sm font-semibold">
            <button 
              onClick={() => setViewMode('directory')}
              className={`px-4 py-2 rounded-lg transition-all ${viewMode === 'directory' ? 'bg-indigo-800 text-white' : 'text-indigo-200 hover:text-white hover:bg-indigo-900'}`}
            >
              Directory Riviste
            </button>
            <button 
              onClick={() => setViewMode('search')}
              className={`px-4 py-2 rounded-lg transition-all ${viewMode === 'search' ? 'bg-indigo-800 text-white' : 'text-indigo-200 hover:text-white hover:bg-indigo-900'}`}
            >
              Ricerca Bibliografica
            </button>
          </div>
          <div className="flex items-center gap-4">
             <span className="text-[10px] text-indigo-300 hidden sm:block border border-indigo-700 px-2 py-1 rounded">ID: 51af74d3</span>
          </div>
        </div>
      </nav>

      {/* Header pulito stile "History of Education" */}
      <header className="bg-white border-b border-slate-200 py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight leading-tight">
            Portale Scientifico per la <br/>
            <span className="text-indigo-600">Ricerca Psicologica</span>
          </h1>
          <div className="w-20 h-1 bg-indigo-600 mx-auto mb-8 rounded-full"></div>
          <p className="text-slate-500 text-lg md:text-xl font-medium max-w-2xl mx-auto leading-relaxed">
            Strumenti avanzati per l'analisi bibliometrica e directory delle testate internazionali peer-reviewed.
          </p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        
        {/* View Switcher Bar */}
        <div className="flex flex-col md:flex-row gap-6 mb-12 items-center justify-between bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
           <div className="flex gap-2 p-1 bg-slate-100 rounded-xl w-full md:w-auto">
              <button 
                onClick={() => setViewMode('directory')}
                className={`flex-1 md:flex-none px-8 py-3 rounded-lg text-sm font-bold transition-all ${viewMode === 'directory' ? 'bg-white text-indigo-700 shadow-md' : 'text-slate-500 hover:text-slate-700'}`}
              >
                Directory
              </button>
              <button 
                onClick={() => setViewMode('search')}
                className={`flex-1 md:flex-none px-8 py-3 rounded-lg text-sm font-bold transition-all ${viewMode === 'search' ? 'bg-white text-indigo-700 shadow-md' : 'text-slate-500 hover:text-slate-700'}`}
              >
                Ricerca Web
              </button>
           </div>
           
           {viewMode === 'directory' && (
             <div className="flex flex-wrap gap-2 justify-center">
                {(['all', ...Object.values(CategoryType)] as const).map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-4 py-2 rounded-lg text-xs font-bold transition-all border ${
                      activeCategory === cat 
                        ? 'bg-indigo-600 border-indigo-600 text-white shadow-lg shadow-indigo-200' 
                        : 'bg-white border-slate-200 text-slate-600 hover:border-indigo-300'
                    }`}
                  >
                    {cat === 'all' ? 'Tutte le Aree' : cat}
                  </button>
                ))}
             </div>
           )}
        </div>

        {/* Search View (Google CSE) */}
        <div className={viewMode === 'search' ? 'block' : 'hidden'}>
          <div className="max-w-5xl mx-auto">
            <div className="bg-white p-10 rounded-3xl border border-slate-200 shadow-2xl mb-12">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 bg-indigo-100 rounded-2xl flex items-center justify-center">
                   <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                   </svg>
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900">Motore di Ricerca Bibliografica</h2>
                  <p className="text-slate-500 text-sm">Ricerca mirata su archivi scientifici, repository open access e siti accademici.</p>
                </div>
              </div>
              
              <div className="min-h-[200px] border-t border-slate-100 pt-8">
                <div className="gcse-search"></div>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="p-8 bg-indigo-50/50 rounded-2xl border border-indigo-100">
                <h4 className="font-bold text-xs uppercase tracking-widest text-indigo-700 mb-4">Focus Accademico</h4>
                <p className="text-xs text-slate-600 leading-relaxed">Algoritmo tarato per dare priorità a paper peer-reviewed e documentazione universitaria certificata.</p>
              </div>
              <div className="p-8 bg-emerald-50/50 rounded-2xl border border-emerald-100">
                <h4 className="font-bold text-xs uppercase tracking-widest text-emerald-700 mb-4">Open Access</h4>
                <p className="text-xs text-slate-600 leading-relaxed">Incentiva la scoperta di risorse liberamente accessibili per promuovere la scienza aperta.</p>
              </div>
              <div className="p-8 bg-blue-50/50 rounded-2xl border border-blue-100">
                <h4 className="font-bold text-xs uppercase tracking-widest text-blue-700 mb-4">Multi-Sorgente</h4>
                <p className="text-xs text-slate-600 leading-relaxed">Integra indici di diverse piattaforme per una panoramica completa della letteratura esistente.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Directory View */}
        <div className={viewMode === 'directory' ? 'block animate-fadeIn' : 'hidden'}>
          {/* Dashboard Comparativa */}
          {activeCategory === 'all' && search === '' && (
            <div className="mb-20">
              <MetricsDashboard />
            </div>
          )}

          {/* Search Bar for Journals */}
          <div className="relative max-w-2xl mx-auto mb-16 group">
             <div className="absolute inset-0 bg-indigo-600 blur-[30px] opacity-10 group-focus-within:opacity-20 transition-opacity"></div>
             <input 
                type="text" 
                placeholder="Cerca nella directory per titolo, editore o area..." 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="relative w-full pl-14 pr-6 py-5 bg-white border border-slate-200 rounded-3xl shadow-lg focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all outline-none text-slate-800 text-lg font-medium"
              />
              <svg className="absolute left-5 top-1/2 -translate-y-1/2 w-6 h-6 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredJournals.length > 0 ? (
              filteredJournals.map((journal) => (
                <JournalCard key={journal.id} journal={journal} />
              ))
            ) : (
              <div className="col-span-full py-24 text-center bg-white rounded-3xl border border-slate-200 border-dashed">
                <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
                   <svg className="w-8 h-8 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                   </svg>
                </div>
                <h3 className="text-xl font-bold text-slate-400">Nessuna rivista corrispondente</h3>
                <p className="text-slate-400 text-sm mt-2">Prova a reimpostare i filtri o cercarne una diversa.</p>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Footer Istituzionale */}
      <footer className="bg-slate-950 text-white pt-24 pb-12 px-6 mt-32">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 bg-indigo-600 rounded flex items-center justify-center text-white font-bold italic text-xl">Ψ</div>
                <span className="font-bold tracking-tight uppercase text-lg">Hub Psicologia Scientifica</span>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed max-w-md">
                Un'iniziativa indipendente volta a fornire strumenti di navigazione critica nel panorama delle pubblicazioni psicologiche internazionali, basata su dati bibliometrici oggettivi e tecnologie di ricerca avanzate.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-xs uppercase tracking-widest mb-8 text-indigo-400">Navigazione</h4>
              <ul className="space-y-4 text-sm text-slate-400">
                <li><button onClick={() => setViewMode('directory')} className="hover:text-white transition-colors">Directory Riviste</button></li>
                <li><button onClick={() => setViewMode('search')} className="hover:text-white transition-colors">Ricerca Web</button></li>
                <li><a href="#" className="hover:text-white transition-colors">Indicatori Bibliometrici</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-xs uppercase tracking-widest mb-8 text-indigo-400">Info Progetto</h4>
              <p className="text-sm text-slate-400 mb-6 leading-relaxed">
                Motore di ricerca basato su Google Custom Search Engine <br/>
                <strong>ID: 51af74d34ea074875</strong>
              </p>
              <div className="flex gap-4">
                 <div className="w-10 h-10 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-500 hover:text-white hover:border-indigo-500 cursor-pointer transition-all text-sm font-bold">GS</div>
                 <div className="w-10 h-10 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-500 hover:text-white hover:border-indigo-500 cursor-pointer transition-all text-sm font-bold">PM</div>
              </div>
            </div>
          </div>
          <div className="pt-10 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-xs text-slate-500">© 2025 Hub Scientifico di Psicologia. Progetto ad uso accademico e informativo.</p>
            <div className="flex gap-8 text-[10px] uppercase tracking-widest text-slate-600 font-bold">
              <a href="#" className="hover:text-white">Privacy</a>
              <a href="#" className="hover:text-white">Cookies</a>
              <a href="#" className="hover:text-white">Crediti</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
