
import React from 'react';
import { FaceConfig } from '../types';
import { FACE_NAMES } from '../constants';

interface StatsModalProps {
  stats: Record<string, number>;
  configs: Record<string, FaceConfig>;
  onClose: () => void;
}

const StatsModal: React.FC<StatsModalProps> = ({ stats, configs, onClose }) => {
  return (
    <div className="modal-v1">
      <div className="modal-content-v1 custom-scrollbar relative">
        <button className="close-x" onClick={onClose}>×</button>
        <h2 className="text-2xl font-serif font-bold mb-6 tracking-wider">专注完成记录</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {Object.keys(FACE_NAMES).map(faceId => {
            const config = configs[faceId];
            const typeText = config.type === 'pomodoro' ? '番茄钟' : config.type === 'countup' ? '正计时' : '倒计时';
            return (
              <div key={faceId} className="stat-item-v1 bg-white/5 border border-white/5 p-5 rounded-2xl">
                <h4 className="font-serif text-lg text-white/90">{FACE_NAMES[faceId]}</h4>
                <div className="text-[10px] text-white/40 mb-2 uppercase tracking-widest font-serif">{typeText} | {config.value}{config.unit[0]}</div>
                <div className="text-3xl font-serif font-light text-white">{stats[faceId] || 0} <span className="text-sm font-normal text-white/40">次</span></div>
              </div>
            );
          })}
        </div>
        <div className="mt-8 pt-6 border-t border-white/10 text-center">
            <p className="text-[10px] text-white/20 italic font-serif tracking-widest uppercase">Every moment counts in the cosmic dance.</p>
        </div>
      </div>
    </div>
  );
};

export default StatsModal;
