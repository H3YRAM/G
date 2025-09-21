import React, { useState, useEffect } from 'react';
import { FlowerIcon } from './icons/FlowerIcon';

interface Flower {
  id: number;
  style: React.CSSProperties;
  color: 'pink' | 'yellow' | 'white';
}

interface FallingFlowersProps {
  isVisible: boolean;
}

const FallingFlowers: React.FC<FallingFlowersProps> = ({ isVisible }) => {
  const [flowers, setFlowers] = useState<Flower[]>([]);

  useEffect(() => {
    const generateFlowers = () => {
      const newFlowers = Array.from({ length: 30 }).map((_, index) => {
        const colorOptions: ('pink' | 'yellow' | 'white')[] = ['pink', 'yellow', 'white'];
        return {
          id: index,
          style: {
            left: `${Math.random() * 100}%`,
            animationDuration: `${Math.random() * 5 + 8}s`,
            animationDelay: `${Math.random() * 10}s`,
            transform: `scale(${Math.random() * 0.5 + 0.5})`,
          },
          color: colorOptions[Math.floor(Math.random() * colorOptions.length)],
        };
      });
      setFlowers(newFlowers);
    };

    generateFlowers();
  }, []);

  if (!isVisible) return null;

  return (
    <div className="absolute top-0 left-0 w-full h-full pointer-events-none z-0">
      {flowers.map(flower => (
        <div key={flower.id} className="absolute top-0 animate-fall" style={flower.style}>
          <FlowerIcon color={flower.color} />
        </div>
      ))}
    </div>
  );
};

export default FallingFlowers;
