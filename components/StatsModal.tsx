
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
      <div className="modal-content-v1 relative">
        <button className="close-x" onClick={onClose}>×</button>
        <h2 className="text-2xl font-cinzel mb-6">专注完成记录</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {Object.keys(FACE_NAMES).map(faceId => {
            const config = configs[faceId];
            const typeText = config.type === 'pomodoro' ? '番茄钟' : config.type === 'countup' ? '正计时' : '倒计时';
            return (
              <div key={faceId} className="stat-item-v1">
                <h4>{FACE_NAMES[faceId]}</h4>
                <div className="text-[10px] text-white/40 mb-2 uppercase tracking-widest">{typeText} | {config.value}{config.unit[0]}</div>
                <div className="count">{stats[faceId] || 0} <span className="text-sm font-normal text-white/40">次</span></div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default StatsModal;
