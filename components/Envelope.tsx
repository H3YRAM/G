import React from 'react';
import type { AnimationStep } from '../App';
import { HeartIcon } from './icons/HeartIcon';

interface EnvelopeProps {
  step: AnimationStep;
  onOpen: () => void;
}

const Envelope: React.FC<EnvelopeProps> = ({ step, onOpen }) => {
  const isOpening = step === 'opening' || step === 'opened';

  return (
    <div
      className={`absolute w-full h-full cursor-pointer transition-transform duration-1000 ${isOpening ? 'transform -translate-y-24' : ''}`}
      onClick={onOpen}
      style={{ transformStyle: 'preserve-3d' }}
    >
      {/* Back of the envelope */}
      <div className="absolute w-full h-full bg-rose-300 rounded-md shadow-lg"></div>
      
      {/* Front of the envelope (composed of four triangles) */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden rounded-md">
        <div className="absolute w-0 h-0 border-l-[10rem] md:border-l-[12rem] border-l-transparent border-r-[10rem] md:border-r-[12rem] border-r-transparent border-b-[6.5rem] md:border-b-[7.5rem] border-b-rose-200 bottom-0 left-1/2 -translate-x-1/2"></div>
        <div className="absolute w-0 h-0 border-t-[6.5rem] md:border-t-[7.5rem] border-t-transparent border-b-[6.5rem] md:border-b-[7.5rem] border-b-transparent border-l-[10rem] md:border-l-[12rem] border-l-rose-200/80 top-1/2 -translate-y-1/2 left-0"></div>
        <div className="absolute w-0 h-0 border-t-[6.5rem] md:border-t-[7.5rem] border-t-transparent border-b-[6.5rem] md:border-b-[7.5rem] border-b-transparent border-r-[10rem] md:border-r-[12rem] border-r-rose-200/80 top-1/2 -translate-y-1/2 right-0"></div>
      </div>
      
      {/* Top flap */}
      <div
        className={`absolute top-0 left-0 w-full h-1/2 transition-transform duration-700 ease-in-out`}
        style={{ transformOrigin: 'top center', transformStyle: 'preserve-3d', transform: isOpening ? 'rotateX(180deg)' : 'rotateX(0deg)' }}
      >
        <div className="absolute w-full h-full" style={{ backfaceVisibility: 'hidden' }}>
          <div className="w-0 h-0 border-l-[10rem] md:border-l-[12rem] border-l-transparent border-r-[10rem] md:border-r-[12rem] border-r-transparent border-t-[6.5rem] md:border-t-[7.5rem] border-t-rose-300"></div>
        </div>
        <div className="absolute w-full h-full bg-rose-300" style={{ backfaceVisibility: 'hidden', transform: 'rotateX(180deg)' }}>
            {/* Inner flap content if any */}
        </div>
      </div>

      {/* Heart Seal */}
      <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transition-opacity duration-300 ${isOpening ? 'opacity-0' : 'opacity-100'}`}>
        <HeartIcon className="w-10 h-10 text-rose-500" />
      </div>
    </div>
  );
};

export default Envelope;
