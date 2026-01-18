
import React, { useState } from 'react';
import { Library } from '../types';

interface LibraryManagerProps {
  libraries: Library[];
  onSave: (libs: Library[]) => void;
  onClose: () => void;
}

const LibraryManager: React.FC<LibraryManagerProps> = ({ libraries, onSave, onClose }) => {
  const [currentLibs, setCurrentLibs] = useState<Library[]>([...libraries]);
  const [editingLibId, setEditingLibId] = useState<string | null>(libraries[0]?.id || null);

  const handleAddLibrary = () => {
    const newLib: Library = { id: Date.now().toString(), name: '新分类', actions: [] };
    setCurrentLibs([...currentLibs, newLib]);
    setEditingLibId(newLib.id);
  };

  const handleUpdateLibName = (id: string, name: string) => {
    setCurrentLibs(currentLibs.map(l => l.id === id ? { ...l, name } : l));
  };

  const handleDeleteLib = (id: string) => {
    const filtered = currentLibs.filter(l => l.id !== id);
    setCurrentLibs(filtered);
    if (editingLibId === id) setEditingLibId(filtered[0]?.id || null);
  };

  const handleAddAction = (libId: string) => {
    setCurrentLibs(currentLibs.map(l => l.id === libId ? { ...l, actions: [...l.actions, '新动作'] } : l));
  };

  const handleUpdateAction = (libId: string, idx: number, val: string) => {
    setCurrentLibs(currentLibs.map(l => {
      if (l.id === libId) {
        const newActions = [...l.actions];
        newActions[idx] = val;
        return { ...l, actions: newActions };
      }
      return l;
    }));
  };

  const handleDeleteAction = (libId: string, idx: number) => {
    setCurrentLibs(currentLibs.map(l => {
      if (l.id === libId) {
        return { ...l, actions: l.actions.filter((_, i) => i !== idx) };
      }
      return l;
    }));
  };

  const currentEditingLib = currentLibs.find(l => l.id === editingLibId);

  return (
    <div className="fixed inset-0 z-[5000] flex items-center justify-center p-4 bg-black/60 backdrop-blur-xl">
      <div className="w-full max-w-[380px] bg-slate-900/90 border border-white/10 rounded-[2.5rem] shadow-2xl flex flex-col max-h-[85vh] overflow-hidden">
        
        <div className="p-6 border-b border-white/5 flex justify-between items-center">
          <h2 className="text-xl font-serif font-bold text-white tracking-wider">库集配置</h2>
          <button onClick={onClose} className="p-2 text-white/30 hover:text-white transition-colors">✕</button>
        </div>

        <div className="px-4 py-3 bg-white/5 border-b border-white/5 flex items-center space-x-2 overflow-x-auto custom-scrollbar pb-3">
          {currentLibs.map(lib => (
            <button 
              key={lib.id} 
              onClick={() => setEditingLibId(lib.id)}
              className={`px-4 py-1.5 rounded-full text-[10px] font-serif transition-all whitespace-nowrap border ${editingLibId === lib.id ? 'bg-white text-black border-white' : 'bg-transparent text-white/40 border-white/10'}`}
            >
              {lib.name}
            </button>
          ))}
          <button 
            onClick={handleAddLibrary}
            className="px-4 py-1.5 rounded-full text-[10px] font-serif bg-blue-600/20 text-blue-400 border border-blue-400/30 whitespace-nowrap"
          >
            + 新增库
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
          {currentEditingLib ? (
            <div className="space-y-6 animate-in fade-in duration-300">
              <div className="space-y-2">
                <div className="flex justify-between items-end">
                  <label className="text-[9px] text-white/30 uppercase tracking-[0.2em] font-serif">Library Name</label>
                  <button 
                    onClick={() => handleDeleteLib(currentEditingLib.id)}
                    className="text-[9px] text-rose-500/60 hover:text-rose-500 uppercase tracking-widest"
                  >
                    删除此库
                  </button>
                </div>
                <input 
                  type="text" 
                  value={currentEditingLib.name} 
                  onChange={(e) => handleUpdateLibName(currentEditingLib.id, e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-sm text-white font-serif focus:outline-none focus:border-white/30 transition-all"
                />
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <label className="text-[9px] text-white/30 uppercase tracking-[0.2em] font-serif">Actions</label>
                  <button onClick={() => handleAddAction(currentEditingLib.id)} className="text-[10px] text-blue-400 hover:text-blue-300 font-serif">+ 增加动作</button>
                </div>
                <div className="space-y-3">
                  {currentEditingLib.actions.map((act, idx) => (
                    <div key={idx} className="flex space-x-2 group">
                      <input 
                        type="text" 
                        value={act}
                        onChange={(e) => handleUpdateAction(currentEditingLib.id, idx, e.target.value)}
                        className="flex-1 bg-white/5 border border-white/5 rounded-xl px-3 py-2.5 text-xs text-white/80 font-serif focus:outline-none focus:border-blue-500/30 transition-all"
                      />
                      <button 
                        onClick={() => handleDeleteAction(currentEditingLib.id, idx)} 
                        className="px-2 text-white/20 hover:text-rose-500 transition-colors"
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                  {currentEditingLib.actions.length === 0 && (
                    <p className="text-center py-8 text-[10px] text-white/10 font-serif italic">暂无动作，点击上方增加</p>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center space-y-4 py-20 opacity-20">
              <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-xl">!</div>
              <p className="font-serif italic text-xs">请选择或创建一个库集</p>
            </div>
          )}
        </div>

        <div className="p-6 bg-white/5 border-t border-white/5">
          <button 
            onClick={() => onSave(currentLibs)} 
            className="w-full py-4 bg-white text-black rounded-2xl font-serif font-bold text-xs tracking-[0.3em] hover:bg-white/90 active:scale-95 transition-all shadow-xl"
          >
            确认并保存
          </button>
        </div>
      </div>
    </div>
  );
};

export default LibraryManager;
