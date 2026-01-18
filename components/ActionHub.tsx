
import React, { useState, useEffect } from 'react';
import { Library } from '../types';

interface ActionHubProps {
  libraries: Library[];
  onRollAction: (action: string) => void;
  onEditLibraries: () => void;
}

const ActionHub: React.FC<ActionHubProps> = ({ libraries, onRollAction, onEditLibraries }) => {
  const [activeTab, setActiveTab] = useState(libraries[0]?.id || '');
  const [rolling, setRolling] = useState(false);
  const [selectedAction, setSelectedAction] = useState<string | null>(null);

  useEffect(() => {
    if (libraries.length > 0 && !libraries.find(l => l.id === activeTab)) {
        setActiveTab(libraries[0].id);
    }
  }, [libraries, activeTab]);

  const currentLibrary = libraries.find(l => l.id === activeTab);

  const handleRoll = () => {
    if (!currentLibrary || currentLibrary.actions.length === 0) return;
    setRolling(true);
    setSelectedAction(null);
    
    let count = 0;
    const maxRolls = 15;
    const interval = setInterval(() => {
      const random = currentLibrary.actions[Math.floor(Math.random() * currentLibrary.actions.length)];
      setSelectedAction(random);
      count++;
      
      if (count > maxRolls) {
        clearInterval(interval);
        setRolling(false);
      }
    }, 80);
  };

  return (
    <div className="w-full max-w-3xl bg-white/5 backdrop-blur-3xl border border-white/10 rounded-[3rem] p-10 md:p-14 flex flex-col space-y-10 shadow-2xl relative">
      <div className="flex justify-between items-center">
        <div className="space-y-1">
          <h2 className="text-3xl font-cinzel font-bold tracking-[0.3em] text-white/90">选择今日灵感</h2>
          <p className="text-white/20 text-[10px] uppercase tracking-[0.4em]">Let fate decide your focus</p>
        </div>
        <button onClick={onEditLibraries} className="p-3 rounded-full hover:bg-white/10 transition-colors group">
          <svg className="w-6 h-6 text-white/30 group-hover:text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37a1.724 1.724 0 002.572-1.065z" />
          </svg>
        </button>
      </div>

      <div className="flex space-x-4 overflow-x-auto pb-4 no-scrollbar">
        {libraries.map(lib => (
          <button
            key={lib.id}
            onClick={() => { if(!rolling) { setActiveTab(lib.id); setSelectedAction(null); } }}
            className={`px-8 py-3 rounded-full whitespace-nowrap transition-all border font-cinzel text-xs tracking-widest ${activeTab === lib.id ? 'bg-white text-black border-white shadow-lg' : 'border-white/10 text-white/40 hover:border-white/30'}`}
          >
            {lib.name}
          </button>
        ))}
      </div>

      <div className="flex-1 flex flex-col items-center justify-center min-h-[300px] bg-black/40 border border-white/5 rounded-[2rem] relative overflow-hidden p-10 text-center shadow-inner">
        {selectedAction ? (
          <div className="space-y-10 animate-in fade-in zoom-in duration-500">
            <div className="space-y-4">
              <span className="text-[10px] text-blue-400 font-cinzel tracking-[0.6em] uppercase opacity-50">Fate Selected</span>
              <p className="text-3xl text-white font-light tracking-widest leading-relaxed italic">
                「 {selectedAction} 」
              </p>
            </div>
            {!rolling && (
              <button 
                onClick={() => onRollAction(selectedAction)}
                className="px-12 py-4 rounded-full bg-blue-600 text-white font-cinzel text-xs tracking-[0.4em] hover:bg-blue-500 hover:shadow-[0_0_30px_rgba(37,99,235,0.4)] transition-all active:scale-95"
              >
                立刻开始专注
              </button>
            )}
          </div>
        ) : (
          <div className="space-y-6 opacity-20">
            <div className="w-20 h-20 rounded-full border border-white/10 mx-auto flex items-center justify-center text-4xl font-light">?</div>
            <p className="font-cinzel italic tracking-[0.3em] text-sm">寻找你的下一个时刻...</p>
          </div>
        )}
        
        {rolling && (
          <div className="absolute inset-0 bg-slate-900/40 flex items-center justify-center backdrop-blur-xl">
            <div className="flex flex-col items-center space-y-6">
              <div className="w-16 h-16 border-2 border-blue-500/30 border-t-blue-500 rounded-full animate-spin"></div>
              <span className="text-xs text-blue-400 font-cinzel tracking-[0.5em] animate-pulse">Destining...</span>
            </div>
          </div>
        )}
      </div>

      <button
        onClick={handleRoll}
        disabled={rolling || !currentLibrary || currentLibrary.actions.length === 0}
        className="w-full py-6 rounded-2xl bg-white/5 border border-white/10 text-white font-cinzel font-bold tracking-[0.6em] text-sm hover:bg-white hover:text-black transition-all active:scale-[0.98] disabled:opacity-20 shadow-xl"
      >
        转动灵感之轮
      </button>
    </div>
  );
};

export default ActionHub;
