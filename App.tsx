import React, { useState } from 'react';
import { StrategyTab } from './types';
import { CacheAside } from './components/strategies/CacheAside';
import { ReadWriteThrough } from './components/strategies/ReadWriteThrough';
import { WriteAround } from './components/strategies/WriteAround';
import { WriteBack } from './components/strategies/WriteBack';
import { DecisionTree } from './components/strategies/DecisionTree';
import { Quiz } from './components/strategies/Quiz';
import { LayoutGrid, RefreshCcw, ShieldAlert, Zap, GitFork, GraduationCap } from 'lucide-react';

const tabs = [
  { id: StrategyTab.CACHE_ASIDE, label: 'Cache-Aside', icon: LayoutGrid },
  { id: StrategyTab.READ_WRITE_THROUGH, label: 'Read/Write-Through', icon: RefreshCcw },
  { id: StrategyTab.WRITE_AROUND, label: 'Write-Around', icon: ShieldAlert },
  { id: StrategyTab.WRITE_BACK, label: 'Write-Back', icon: Zap },
  { id: StrategyTab.DECISION_TREE, label: 'Selector', icon: GitFork },
  { id: StrategyTab.QUIZ, label: 'Quiz', icon: GraduationCap },
];

function App() {
  const [activeTab, setActiveTab] = useState<StrategyTab>(StrategyTab.CACHE_ASIDE);

  const renderContent = () => {
    switch (activeTab) {
      case StrategyTab.CACHE_ASIDE: return <CacheAside />;
      case StrategyTab.READ_WRITE_THROUGH: return <ReadWriteThrough />;
      case StrategyTab.WRITE_AROUND: return <WriteAround />;
      case StrategyTab.WRITE_BACK: return <WriteBack />;
      case StrategyTab.DECISION_TREE: return <DecisionTree />;
      case StrategyTab.QUIZ: return <Quiz />;
      default: return <CacheAside />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 flex flex-col font-sans selection:bg-blue-500/30">
      {/* Navbar */}
      <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-2 rounded-lg shadow-[0_0_15px_rgba(37,99,235,0.4)]">
              <Zap className="text-white" size={20} fill="currentColor" />
            </div>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-400 hidden sm:block">
              CacheMaster
            </h1>
          </div>
          <div className="text-xs text-slate-500 font-mono hidden md:block">
             v1.0.0 • Distributed Systems Interactive
          </div>
        </div>
        
        {/* Scrollable Tabs */}
        <div className="max-w-7xl mx-auto px-4 overflow-x-auto no-scrollbar">
          <div className="flex space-x-1 pb-2 min-w-max">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`
                    flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-all duration-200
                    ${isActive 
                      ? 'border-blue-500 text-blue-400 bg-slate-800/50' 
                      : 'border-transparent text-slate-500 hover:text-slate-300 hover:bg-slate-900'}
                  `}
                >
                  <Icon size={16} />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl mx-auto w-full p-4 md:p-8 flex flex-col">
        <div className="flex-1 bg-slate-900/30 border border-slate-800 rounded-2xl shadow-xl overflow-hidden backdrop-blur-sm relative">
           {/* Grid Background Effect */}
           <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none"></div>
           
           <div className="relative z-10 h-full">
              {renderContent()}
           </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-6 text-center text-slate-600 text-xs">
        <p>Interactive Educational Tool designed with React & Tailwind CSS.</p>
      </footer>
    </div>
  );
}

export default App;
