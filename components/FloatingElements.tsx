
import React, { useEffect, useState } from 'react';

interface FloatingItem {
  id: number;
  x: number;
  y: number;
  size: number;
  type: 'heart' | 'balloon';
  duration: number;
  delay: number;
  color: string;
}

export const FloatingElements: React.FC = () => {
  const [items, setItems] = useState<FloatingItem[]>([]);

  useEffect(() => {
    const newItems: FloatingItem[] = Array.from({ length: 20 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: 110,
      size: 20 + Math.random() * 40,
      type: Math.random() > 0.5 ? 'heart' : 'balloon',
      duration: 10 + Math.random() * 20,
      delay: Math.random() * 10,
      color: `hsl(${340 + Math.random() * 40}, 100%, 70%)`,
    }));
    setItems(newItems);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      <style>{`
        @keyframes driftUp {
          0% { transform: translateY(0) rotate(0deg); opacity: 0; }
          10% { opacity: 0.6; }
          90% { opacity: 0.6; }
          100% { transform: translateY(-120vh) rotate(360deg); opacity: 0; }
        }
      `}</style>
      {items.map((item) => (
        <div
          key={item.id}
          className="absolute"
          style={{
            left: `${item.x}%`,
            top: `${item.y}%`,
            fontSize: `${item.size}px`,
            color: item.color,
            filter: 'drop-shadow(0 0 10px currentColor)',
            animation: `driftUp ${item.duration}s linear infinite`,
            animationDelay: `${item.delay}s`,
          }}
        >
          {item.type === 'heart' ? '❤️' : '🎈'}
        </div>
      ))}
    </div>
  );
};
