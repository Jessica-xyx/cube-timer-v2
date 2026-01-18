
import React, { useState } from 'react';
import { FaceConfig } from '../types';
import { FACE_NAMES } from '../constants';

interface CubeConfiguratorProps {
  configs: Record<string, FaceConfig>;
  onSave: (configs: Record<string, FaceConfig>) => void;
  onClose: () => void;
}

const CubeConfigurator: React.FC<CubeConfiguratorProps> = ({ configs, onSave, onClose }) => {
  const [localCfgs, setLocalCfgs] = useState({ ...configs });

  const handleChange = (faceId: string, field: keyof FaceConfig, val: any) => {
    setLocalCfgs(prev => ({ ...prev, [faceId]: { ...prev[faceId], [field]: val } }));
  };

  const selectStyle = {
    color: 'white',
    backgroundColor: '#1e293b',
    border: '1px solid rgba(255,255,255,0.2)'
  };

  const optionStyle = {
    backgroundColor: '#0f172a',
    color: 'white'
  };

  return (
    <div className="modal-v1">
      <div className="modal-content-v1 custom-scrollbar relative">
        <button className="close-x" onClick={onClose}>×</button>
        <h2 className="text-xl font-serif font-bold text-white mb-8 tracking-widest uppercase text-center border-b border-white/10 pb-4">自定义魔方空间</h2>
        <div className="space-y-4">
          {Object.keys(FACE_NAMES).map(faceId => (
            <div key={faceId} className="face-config-v1">
              <h3 className="italic tracking-widest font-serif">{FACE_NAMES[faceId]} 面</h3>
              <div className="flex flex-col gap-3 mt-3">
                <div className="flex items-center gap-3">
                   <span className="text-[10px] text-white/30 uppercase w-16 font-serif">模式</span>
                   <select 
                    className="flex-1 p-2 rounded-lg outline-none cursor-pointer font-serif text-sm"
                    style={selectStyle}
                    value={localCfgs[faceId].type} 
                    onChange={(e) => handleChange(faceId, 'type', e.target.value)}
                  >
                    <option style={optionStyle} value="countdown">倒计时</option>
                    <option style={optionStyle} value="countup">正计时</option>
                    <option style={optionStyle} value="pomodoro">番茄钟</option>
                  </select>
                </div>
                
                {localCfgs[faceId].type !== 'pomodoro' ? (
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] text-white/30 uppercase w-16 font-serif">时间</span>
                    <div className="flex flex-1 gap-2">
                      <input 
                        type="number" 
                        className="flex-1 bg-[#1e293b] text-white border border-white/20 p-2 rounded-lg outline-none font-serif text-sm"
                        value={localCfgs[faceId].value} 
                        onChange={(e) => handleChange(faceId, 'value', parseInt(e.target.value) || 0)}
                      />
                      <select 
                        className="w-24 p-2 rounded-lg outline-none cursor-pointer font-serif text-sm"
                        style={selectStyle}
                        value={localCfgs[faceId].unit} 
                        onChange={(e) => handleChange(faceId, 'unit', e.target.value)}
                      >
                        <option style={optionStyle} value="hour">小时</option>
                        <option style={optionStyle} value="minute">分钟</option>
                        <option style={optionStyle} value="second">秒钟</option>
                      </select>
                    </div>
                  </div>
                ) : (
                  <p className="text-[10px] text-white/20 italic ml-[76px] font-serif">番茄钟：深度专注25分钟 / 灵感休憩5分钟</p>
                )}
              </div>
            </div>
          ))}
        </div>
        <button 
          className="w-full h-14 bg-white text-black font-serif font-bold text-xs tracking-[0.4em] rounded-xl mt-8 hover:bg-white/80 transition-all active:scale-[0.98] shadow-xl" 
          onClick={() => onSave(localCfgs)}
        >
          重塑魔方维度
        </button>
      </div>
    </div>
  );
};

export default CubeConfigurator;
