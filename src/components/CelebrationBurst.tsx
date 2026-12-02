import React, { useEffect, useState } from 'react';

interface CelebrationBurstProps {
  triggerKey: number;
}

interface Particle {
  id: number;
  tx: number;
  ty: number;
  rot: number;
  color: string;
  size: number;
  isBubble: boolean;
}

const COLORS = ['#0EA5E9', '#38BDF8', '#FACC15', '#34D399', '#F472B6', '#A78BFA'];

export const CelebrationBurst: React.FC<CelebrationBurstProps> = ({ triggerKey }) => {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    if (triggerKey <= 0) return;
    const list: Particle[] = Array.from({ length: 24 }, (_, idx) => {
      const angle = (Math.PI * 2 * idx) / 24 + (Math.random() - 0.5) * 0.3;
      const dist = 80 + Math.random() * 140;
      return {
        id: idx,
        tx: Math.cos(angle) * dist,
        ty: Math.sin(angle) * dist - 40,
        rot: Math.round((Math.random() - 0.5) * 360),
        color: COLORS[idx % COLORS.length],
        size: 10 + Math.round(Math.random() * 10),
        isBubble: idx % 3 === 0,
      };
    });
    setParticles(list);
    const t = window.setTimeout(() => setParticles([]), 1200);
    return () => window.clearTimeout(t);
  }, [triggerKey]);

  if (particles.length === 0) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center overflow-hidden"
      aria-hidden="true"
    >
      <div className="relative">
        {particles.map((p) => (
          <span
            key={p.id}
            className="animate-celebrate-particle absolute block"
            style={
              {
                width: p.size,
                height: p.size,
                borderRadius: p.isBubble ? '9999px' : '3px',
                backgroundColor: p.isBubble ? 'transparent' : p.color,
                border: p.isBubble ? `2.5px solid ${p.color}` : 'none',
                '--tx': `${p.tx}px`,
                '--ty': `${p.ty}px`,
                '--rot': `${p.rot}deg`,
              } as React.CSSProperties
            }
          />
        ))}
      </div>
    </div>
  );
};
