
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { FaceConfig } from '../types';
import { FACE_NAMES } from '../constants';

interface CubeProps {
  faceConfigs: Record<string, FaceConfig>;
  activeAction: string | null;
  onTimerComplete: (faceId: string) => void;
  onFaceChange: (face: string) => void;
}

const Cube: React.FC<CubeProps> = ({ faceConfigs, activeAction, onTimerComplete, onFaceChange }) => {
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [currentFaceId, setCurrentFaceId] = useState('front');
  const [isRunning, setIsRunning] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [isBreak, setIsBreak] = useState(false);
  
  const startPos = useRef({ x: 0, y: 0 });
  const rotationRef = useRef({ x: 0, y: 0 });
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const updateFaceLogic = useCallback((rx: number, ry: number) => {
    let nx = ((Math.round(rx / 90) % 4) + 4) % 4;
    let ny = ((Math.round(ry / 90) % 4) + 4) % 4;
    let face = 'front';
    if (nx === 0) face = ['front', 'left', 'back', 'right'][ny];
    else if (nx === 1) face = 'bottom';
    else if (nx === 2) face = ['back', 'right', 'front', 'left'][ny];
    else if (nx === 3) face = 'top';
    setCurrentFaceId(face);
    onFaceChange(face);
    setIsRunning(false);
    setElapsed(0);
    setIsBreak(false);
  }, [onFaceChange]);

  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = (e.pageX - startPos.current.x) * 0.5;
      const dy = (e.pageY - startPos.current.y) * 0.5;
      const newX = rotationRef.current.x - dy;
      const newY = rotationRef.current.y + dx;
      rotationRef.current = { x: newX, y: newY };
      setRotation({ x: newX, y: newY });
      startPos.current = { x: e.pageX, y: e.pageY };
    };
    const handlePointerUp = () => {
      if (!isDragging) return;
      setIsDragging(false);
      const nx = Math.round(rotationRef.current.x / 90) * 90;
      const ny = Math.round(rotationRef.current.y / 90) * 90;
      rotationRef.current = { x: nx, y: ny };
      setRotation({ x: nx, y: ny });
      updateFaceLogic(nx, ny);
    };
    if (isDragging) {
      document.addEventListener('pointermove', handlePointerMove);
      document.addEventListener('pointerup', handlePointerUp);
    }
    return () => {
      document.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('pointerup', handlePointerUp);
    };
  }, [isDragging, updateFaceLogic]);

  useEffect(() => {
    if (isRunning) {
      timerRef.current = setInterval(() => {
        setElapsed(prev => {
          const config = faceConfigs[currentFaceId];
          
          if (config.type === 'pomodoro') {
            const workSecs = 25 * 60;
            const breakSecs = 5 * 60;
            const target = isBreak ? breakSecs : workSecs;
            
            if (prev + 1 >= target) {
              if (!isBreak) {
                // 工作完成 -> 休息
                onTimerComplete(currentFaceId);
                setIsBreak(true);
                return 0;
              } else {
                // 休息完成 -> 停止或下一个循环
                setIsBreak(false);
                setIsRunning(false);
                return 0;
              }
            }
          } else {
            const total = config.unit === 'hour' ? config.value * 3600 : config.unit === 'minute' ? config.value * 60 : config.value;
            if (config.type !== 'countup' && prev + 1 >= total) {
                onTimerComplete(currentFaceId);
                setIsRunning(false);
                return 0;
            }
          }
          return prev + 1;
        });
      }, 1000);
    } else if (timerRef.current) clearInterval(timerRef.current);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [isRunning, currentFaceId, faceConfigs, onTimerComplete, isBreak]);

  const formatTime = (faceId: string, elapsedSeconds: number) => {
    const config = faceConfigs[faceId];
    if (!config) return "00:00";
    
    let displaySeconds = 0;
    if (config.type === 'pomodoro') {
      const target = isBreak ? 5 * 60 : 25 * 60;
      displaySeconds = Math.max(0, target - elapsedSeconds);
    } else if (config.type === 'countup') {
      displaySeconds = elapsedSeconds;
    } else {
      const total = config.unit === 'hour' ? config.value * 3600 : config.unit === 'minute' ? config.value * 60 : config.value;
      displaySeconds = Math.max(0, total - elapsedSeconds);
    }
    
    const m = Math.floor(displaySeconds / 60);
    const s = Math.floor(displaySeconds % 60);
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const renderFace = (id: string, className: string) => {
    const config = faceConfigs[id];
    if (!config) return null;
    const poeticName = FACE_NAMES[id];
    let unitText = config.unit === 'hour' ? 'H' : config.unit === 'minute' ? 'MIN' : 'SEC';
    let text = config.type === 'pomodoro' ? '番茄钟' : `${config.value} ${unitText}`;
    let label = `${poeticName} · ${text}`;

    return (
      <div className={`face ${className}`}>
        <div className="label-ring w-full h-full relative pointer-events-none">
          <span style={{ top: '15px', left: '50%', transform: 'translateX(-50%)' }}>{label}</span>
          <span style={{ bottom: '15px', left: '50%', transform: 'translateX(-50%) rotate(180deg)' }}>{label}</span>
          <span style={{ left: '15px', top: '50%', transform: 'translateY(-50%) rotate(-90deg)' }}>{label}</span>
          <span style={{ right: '15px', top: '50%', transform: 'translateY(-50%) rotate(90deg)' }}>{label}</span>
        </div>
      </div>
    );
  };

  const bigNumDisplay = () => {
    const config = faceConfigs[currentFaceId];
    if (config?.type === 'pomodoro') {
      return isBreak ? "休息" : "专注";
    }
    return config?.value;
  };

  const unitDisplay = () => {
    const config = faceConfigs[currentFaceId];
    if (config?.type === 'pomodoro') {
      return isBreak ? "BREAK" : "FOCUS";
    }
    return config?.unit?.toUpperCase() + "S";
  };

  return (
    <div className="flex flex-col items-center select-none w-full">
      <div id="timer-display" className="tabular-nums">{formatTime(currentFaceId, elapsed)}</div>

      <div className="scene" onPointerDown={(e) => {
        if ((e.target as HTMLElement).closest('.btn-pebble')) return;
        setIsDragging(true);
        startPos.current = { x: e.pageX, y: e.pageY };
      }}>
        <div className="overlay-text" style={{ top: '50%', left: '50%', transform: 'translate(-50%, -50%)', opacity: isDragging ? 0.2 : 1 }}>
          <span id="big-num" className="text-center w-full block">{bigNumDisplay()}</span>
          <span id="unit" className="block mt-1">{unitDisplay()}</span>
        </div>
        <div className="cube" style={{ transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`, transition: isDragging ? 'none' : 'transform 0.8s cubic-bezier(0.23, 1, 0.32, 1)' }}>
          {renderFace('front', 'f-front')}{renderFace('back', 'f-back')}{renderFace('right', 'f-right')}{renderFace('left', 'f-left')}{renderFace('top', 'f-top')}{renderFace('bottom', 'f-bottom')}
        </div>
      </div>

      <div className="controls">
        <button className="btn-pebble" id="reset-btn" onClick={() => { setIsRunning(false); setElapsed(0); setIsBreak(false); }}>重置</button>
        <button className="btn-pebble" id="main-btn" onClick={() => setIsRunning(!isRunning)}>
          {isRunning ? '暂停' : (elapsed === 0 ? '开始' : '继续')}
        </button>
        <button className="btn-pebble" id="random-btn" onClick={() => {
          const rx = Math.floor(Math.random() * 4) * 90;
          const ry = Math.floor(Math.random() * 4) * 90;
          rotationRef.current = { x: rx, y: ry };
          setRotation({ x: rx, y: ry });
          updateFaceLogic(rx, ry);
        }}>🎲 随机</button>
      </div>

      {activeAction && (
        <div className="mt-16 text-center animate-in fade-in slide-in-from-bottom-4 duration-1000 pb-10">
            <span className="text-[10px] text-blue-400 font-cinzel tracking-[0.5em] uppercase opacity-40">Active Task</span>
            <p className="text-white/80 font-light italic mt-3 tracking-widest text-lg px-8 max-w-sm mx-auto leading-relaxed">
              「 {activeAction} 」
            </p>
        </div>
      )}
    </div>
  );
};

export default Cube;
