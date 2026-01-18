
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Link, useLocation, useNavigate, Navigate } from 'react-router-dom';
import Starfield from './components/Starfield';
import Cube from './components/Cube';
import ActionHub from './components/ActionHub';
import LibraryManager from './components/LibraryManager';
import CubeConfigurator from './components/CubeConfigurator';
import StatsModal from './components/StatsModal';
import { Library, AppState, Constellation } from './types';
import { INITIAL_LIBRARIES, CONSTELLATIONS } from './constants';

const App: React.FC = () => {
  return (
    <HashRouter>
      <MainLayout />
    </HashRouter>
  );
};

const MainLayout: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [state, setState] = useState<AppState>(() => {
    const saved = localStorage.getItem('starry_cube_app_v5');
    if (saved) {
      const parsed = JSON.parse(saved);
      if (!parsed.libraries || parsed.libraries.length === 0) parsed.libraries = INITIAL_LIBRARIES;
      return parsed;
    }
    return {
      unlockedStars: 0,
      faceConfigs: {
        front: { type: 'countdown', value: 40, unit: 'minute' },
        back: { type: 'countdown', value: 60, unit: 'minute' },
        right: { type: 'countdown', value: 25, unit: 'minute' },
        left: { type: 'countdown', value: 10, unit: 'minute' },
        top: { type: 'countdown', value: 30, unit: 'minute' },
        bottom: { type: 'countdown', value: 90, unit: 'minute' }
      },
      libraries: INITIAL_LIBRARIES,
      faceStats: { front: 0, back: 0, right: 0, left: 0, top: 0, bottom: 0 },
      history: []
    };
  });

  const [activeAction, setActiveAction] = useState<string | null>(null);
  const [showConfig, setShowConfig] = useState(false);
  const [showStats, setShowStats] = useState(false);
  const [showLibManager, setShowLibManager] = useState(false);
  const [isNavActive, setIsNavActive] = useState(false);
  const [isSkyMode, setIsSkyMode] = useState(false);
  const [notification, setNotification] = useState<{title: string, msg: string} | null>(null);
  const [completedConst, setCompletedConst] = useState<Constellation | null>(null);

  useEffect(() => {
    localStorage.setItem('starry_cube_app_v5', JSON.stringify(state));
  }, [state]);

  const handleTimerComplete = (faceId: string) => {
    const newStars = state.unlockedStars + 1;
    setState(prev => ({
      ...prev,
      unlockedStars: newStars,
      faceStats: { ...prev.faceStats, [faceId]: (prev.faceStats[faceId] || 0) + 1 }
    }));

    let total = 0;
    for (const c of CONSTELLATIONS) {
      if (newStars === total + c.stars.length) {
        setCompletedConst(c);
        break;
      }
      total += c.stars.length;
    }
  };

  const handleRollAction = (action: string) => {
    setActiveAction(action);
    setNotification({
      title: "联动成功",
      msg: `「${action}」已就绪，正在前往专注空间...`
    });
    setTimeout(() => {
      setNotification(null);
      navigate('/timer');
    }, 1500);
  };

  const isTimerPage = location.pathname === '/timer';
  const isHubPage = location.pathname === '/';

  return (
    <>
      <Starfield unlockedCount={state.unlockedStars} />

      {!isSkyMode && (
        <nav className="top-tabs">
          <Link to="/" className={`tab-link ${isHubPage ? 'active' : ''}`}>灵感库</Link>
          <Link to="/timer" className={`tab-link ${isTimerPage ? 'active' : ''}`}>专注页</Link>
        </nav>
      )}

      {isTimerPage && !isSkyMode && (
        <>
          <button 
            className={`menu-toggle ${isNavActive ? 'active' : ''}`} 
            onClick={() => setIsNavActive(!isNavActive)}
            title="更多工具"
          >
            <span></span><span></span><span></span>
          </button>
          
          <div className={`side-nav custom-scrollbar ${isNavActive ? 'active' : ''}`}>
            <h3 className="text-white/30 text-[10px] tracking-[0.3em] uppercase mb-4 px-2">Focus Tools</h3>
            <button className="nav-btn-v1" onClick={() => { setIsSkyMode(true); setIsNavActive(false); }}>✨ 观测星空</button>
            <button className="nav-btn-v1" onClick={() => { setShowConfig(true); setIsNavActive(false); }}>🎨 自定义魔方</button>
            <button className="nav-btn-v1" onClick={() => { setShowStats(true); setIsNavActive(false); }}>📊 专注数据</button>
            <div className="mt-auto pt-6 border-t border-white/10 flex flex-col items-center">
              <p className="text-white/20 text-[9px] text-center italic tracking-widest uppercase">Level Progress</p>
              <p className="text-white/40 text-[12px] font-serif mt-1">Stars: {state.unlockedStars}</p>
            </div>
          </div>
        </>
      )}

      {isSkyMode && (
        <button 
          className="fixed bottom-10 left-1/2 -translate-x-1/2 z-[3000] bg-white text-black px-8 py-3 rounded-full font-serif font-bold text-xs tracking-widest shadow-2xl hover:scale-110 transition-transform"
          onClick={() => setIsSkyMode(false)}
        >
          CLOSE SKYVIEW
        </button>
      )}

      <div id="ui-layer" className={`${isSkyMode ? 'opacity-0 pointer-events-none' : 'opacity-100'} transition-opacity duration-700`}>
        <Routes>
          <Route path="/" element={
            <div className="w-full max-w-4xl flex flex-col items-center animate-in fade-in duration-700">
              <ActionHub 
                libraries={state.libraries} 
                onRollAction={handleRollAction} 
                onEditLibraries={() => setShowLibManager(true)} 
              />
            </div>
          } />
          <Route path="/timer" element={
            <div className="w-full flex flex-col items-center animate-in fade-in slide-in-from-bottom-8 duration-700">
              <Cube 
                faceConfigs={state.faceConfigs} 
                activeAction={activeAction} 
                onTimerComplete={handleTimerComplete} 
                onFaceChange={() => {}} 
              />
            </div>
          } />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>

      {notification && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-[4000] w-[90%] max-w-xs pointer-events-none">
          <div className="bg-slate-900/90 backdrop-blur-2xl border border-blue-500/30 p-5 rounded-2xl text-center shadow-[0_20px_50px_rgba(0,0,0,0.5)] animate-bounce">
            <h3 className="text-blue-300 font-serif font-bold text-[10px] mb-1 tracking-widest">{notification.title}</h3>
            <p className="text-white text-sm font-light italic">{notification.msg}</p>
          </div>
        </div>
      )}

      {showConfig && <CubeConfigurator configs={state.faceConfigs} onSave={(cfgs) => { setState(prev => ({...prev, faceConfigs: cfgs})); setShowConfig(false); }} onClose={() => setShowConfig(false)} />}
      {showStats && <StatsModal stats={state.faceStats} configs={state.faceConfigs} onClose={() => setShowStats(false)} />}
      {showLibManager && <LibraryManager libraries={state.libraries} onSave={(libs) => { setState(prev => ({...prev, libraries: libs})); setShowLibManager(false); }} onClose={() => setShowLibManager(false)} />}
      
      {completedConst && (
        <div className="modal-v1">
          <div className="modal-content-v1 text-center space-y-6 animate-in zoom-in duration-500">
            <div className="text-blue-400 text-xs tracking-[0.5em] uppercase">New Resonance</div>
            <h3 className="text-3xl font-serif text-white tracking-[0.2em]">{completedConst.name}</h3>
            <p className="text-white/70 font-light italic leading-relaxed text-sm">{completedConst.desc}</p>
            <button onClick={() => setCompletedConst(null)} className="w-full py-4 rounded-xl border border-blue-400/30 text-blue-400 font-serif hover:bg-blue-400/10 transition-all">共鸣星光</button>
          </div>
        </div>
      )}
    </>
  );
};

export default App;
