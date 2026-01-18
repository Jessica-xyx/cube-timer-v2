
import React, { useState } from 'react';
import { Library } from '../types';

interface LibraryManagerProps {
  libraries: Library[];
  onSave: (libs: Library[]) => void;
  onClose: () => void;
}

const LibraryManager: React.FC<LibraryManagerProps> = ({ libraries, onSave, onClose }) => {
  const [currentLibs, setCurrentLibs] = useState<Library[]>([...libraries]);
  const [editingLibId, setEditingLibId] = useState<string | null>(null);

  const handleAddLibrary = () => {
    const newLib: Library = { id: Date.now().toString(), name: '新分类', actions: [] };
    setCurrentLibs([...currentLibs, newLib]);
    setEditingLibId(newLib.id);
  };

  const handleUpdateLibName = (id: string, name: string) => {
    setCurrentLibs(currentLibs.map(l => l.id === id ? { ...l, name } : l));
  };

  const handleDeleteLib = (id: string) => {
    setCurrentLibs(currentLibs.filter(l => l.id !== id));
    if (editingLibId === id) setEditingLibId(null);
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

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
      <div className="w-full max-w-4xl bg-slate-900 border border-white/10 rounded-3xl shadow-2xl flex flex-col max-h-[90vh]">
        <div className="p-6 border-b border-white/10 flex justify-between items-center">
          <h2 className="text-2xl font-cinzel text-white">库集管理</h2>
          <button onClick={onClose} className="text-white/50 hover:text-white">✕</button>
        </div>

        <div className="flex flex-1 overflow-hidden">
          {/* Sidebar */}
          <div className="w-1/3 border-r border-white/10 p-4 overflow-y-auto space-y-2">
            {currentLibs.map(lib => (
              <div 
                key={lib.id} 
                onClick={() => setEditingLibId(lib.id)}
                className={`group flex items-center justify-between p-3 rounded-xl cursor-pointer transition-all ${editingLibId === lib.id ? 'bg-white/10 border-white/20 border' : 'hover:bg-white/5 border border-transparent'}`}
              >
                <span className="text-white/80">{lib.name}</span>
                <button 
                  onClick={(e) => { e.stopPropagation(); handleDeleteLib(lib.id); }}
                  className="opacity-0 group-hover:opacity-100 text-rose-500 text-xs"
                >删除</button>
              </div>
            ))}
            <button 
              onClick={handleAddLibrary}
              className="w-full py-3 border border-dashed border-white/20 rounded-xl text-white/40 hover:text-white/60 hover:border-white/40 transition-all text-sm"
            >+ 添加库集</button>
          </div>

          {/* Editor */}
          <div className="flex-1 p-6 overflow-y-auto bg-black/20">
            {editingLibId ? (
              <div className="space-y-6">
                <div>
                  <label className="text-xs text-white/40 uppercase tracking-widest block mb-2">库集名称</label>
                  <input 
                    type="text" 
                    value={currentLibs.find(l => l.id === editingLibId)?.name || ''} 
                    onChange={(e) => handleUpdateLibName(editingLibId, e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white focus:outline-none focus:border-blue-500/50"
                  />
                </div>
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <label className="text-xs text-white/40 uppercase tracking-widest">动作列表</label>
                    <button onClick={() => handleAddAction(editingLibId)} className="text-xs text-blue-400">+ 添加动作</button>
                  </div>
                  <div className="space-y-3">
                    {currentLibs.find(l => l.id === editingLibId)?.actions.map((act, idx) => (
                      <div key={idx} className="flex space-x-2">
                        <input 
                          type="text" 
                          value={act}
                          onChange={(e) => handleUpdateAction(editingLibId, idx, e.target.value)}
                          className="flex-1 bg-white/5 border border-white/10 rounded-xl p-2 text-sm text-white focus:outline-none"
                        />
                        <button onClick={() => handleDeleteAction(editingLibId, idx)} className="p-2 text-rose-500/50 hover:text-rose-500 transition-colors">✕</button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="h-full flex items-center justify-center text-white/20 italic">请在左侧选择库集进行编辑</div>
            )}
          </div>
        </div>

        <div className="p-6 border-t border-white/10 flex justify-end space-x-4">
          <button onClick={onClose} className="px-6 py-2 rounded-xl text-white/50 hover:text-white transition-all">取消</button>
          <button onClick={() => onSave(currentLibs)} className="px-10 py-2 bg-blue-600 rounded-xl text-white font-cinzel font-bold hover:bg-blue-500 transition-all">保存全部</button>
        </div>
      </div>
    </div>
  );
};

export default LibraryManager;
