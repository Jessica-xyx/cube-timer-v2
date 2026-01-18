
import React, { useRef, useEffect } from 'react';
import { CONSTELLATIONS } from '../constants';

interface StarfieldProps {
  unlockedCount: number;
}

const Starfield: React.FC<StarfieldProps> = ({ unlockedCount }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      draw();
    };

    const draw = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      let globalStarIdx = 0;
      CONSTELLATIONS.forEach(constellation => {
        // 渲染连线 - 极淡
        ctx.beginPath();
        constellation.links.forEach(link => {
          const s1Idx = globalStarIdx + link[0];
          const s2Idx = globalStarIdx + link[1];
          if (unlockedCount > s1Idx && unlockedCount > s2Idx) {
            const s1 = constellation.stars[link[0]];
            const s2 = constellation.stars[link[1]];
            ctx.moveTo(s1.x * w, s1.y * h);
            ctx.lineTo(s2.x * w, s2.y * h);
          }
        });
        ctx.strokeStyle = "rgba(255, 255, 255, 0.08)";
        ctx.lineWidth = 0.8;
        ctx.stroke();

        // 渲染星星
        constellation.stars.forEach((star, i) => {
          const isUnlocked = unlockedCount > globalStarIdx + i;
          const x = star.x * w;
          const y = star.y * h;
          if (isUnlocked) {
            ctx.shadowBlur = 10;
            ctx.shadowColor = "white";
            ctx.fillStyle = "white";
            ctx.beginPath();
            ctx.arc(x, y, 2.2, 0, Math.PI * 2);
            ctx.fill();
            ctx.shadowBlur = 0;
          } else {
            ctx.fillStyle = "rgba(255, 255, 255, 0.03)";
            ctx.beginPath();
            ctx.arc(x, y, 1.2, 0, Math.PI * 2);
            ctx.fill();
          }
        });
        globalStarIdx += constellation.stars.length;
      });

      // 静态背景星 - 增加真实感
      ctx.fillStyle = "rgba(255, 255, 255, 0.1)";
      for (let i = 0; i < 150; i++) {
        const x = (Math.abs(Math.sin(i * 123.456))) * w;
        const y = (Math.abs(Math.cos(i * 654.321))) * h;
        ctx.beginPath();
        ctx.arc(x, y, 0.6, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    window.addEventListener('resize', resize);
    resize();
    return () => window.removeEventListener('resize', resize);
  }, [unlockedCount]);

  return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-0" />;
};

export default Starfield;
