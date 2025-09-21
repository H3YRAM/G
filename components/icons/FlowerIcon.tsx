import React from 'react';

interface FlowerIconProps {
  color: 'pink' | 'yellow' | 'white';
}

export const FlowerIcon: React.FC<FlowerIconProps> = ({ color }) => {
  const colors = {
    pink: { fill: '#FBCFE8', stroke: '#F472B6' },
    yellow: { fill: '#FEF08A', stroke: '#FACC15' },
    white: { fill: '#FFFFFF', stroke: '#F9A8D4' },
  };

  const selectedColor = colors[color];

  return (
    <svg 
      width="24" 
      height="24" 
      viewBox="0 0 24 24" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className="opacity-70"
    >
      <path 
        d="M12 17.02C12 17.02 14.16 14.61 15.62 13.15C17.08 11.69 17.08 9.31002 15.62 7.85002C14.16 6.39002 12 8.98002 12 8.98002" 
        stroke={selectedColor.stroke} 
        strokeWidth="1.5" 
        strokeLinecap="round" 
        strokeLinejoin="round"
      />
      <path 
        d="M12 17.02C12 17.02 9.84 14.61 8.38 13.15C6.92 11.69 6.92 9.31002 8.38 7.85002C9.84 6.39002 12 8.98002 12 8.98002" 
        stroke={selectedColor.stroke} 
        strokeWidth="1.5" 
        strokeLinecap="round" 
        strokeLinejoin="round"
      />
      <path 
        d="M12 17.02V8.98" 
        stroke={selectedColor.stroke} 
        strokeWidth="1.5" 
        strokeLinecap="round" 
        strokeLinejoin="round"
      />
      <path 
        d="M12 8.98C12 8.98 14.16 11.39 15.62 12.85C17.08 14.31 17.08 16.69 15.62 18.15C14.16 19.61 12 17.02 12 17.02" 
        stroke={selectedColor.stroke} 
        strokeWidth="1.5" 
        strokeLinecap="round" 
        strokeLinejoin="round"
      />
      <path 
        d="M12 8.98C12 8.98 9.84 11.39 8.38 12.85C6.92 14.31 6.92 16.69 8.38 18.15C9.84 19.61 12 17.02 12 17.02" 
        stroke={selectedColor.stroke} 
        strokeWidth="1.5" 
        strokeLinecap="round" 
        strokeLinejoin="round"
      />
      <circle cx="12" cy="13" r="3" fill={selectedColor.fill} />
    </svg>
  );
};
