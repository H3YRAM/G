import React from 'react';
import type { AnimationStep } from '../App';

interface CardProps {
  step: AnimationStep;
}

const Card: React.FC<CardProps> = ({ step }) => {
  const isVisible = step === 'opening' || step === 'opened';
  const isFullyOpen = step === 'opened';

  return (
    <div
      className={`absolute w-full h-full bg-white rounded-md shadow-2xl transition-all duration-1000 ease-in-out ${
        isVisible ? 'transform -translate-y-28' : 'transform translate-y-0'
      } ${
        isFullyOpen ? 'scale-110 md:scale-125' : 'scale-100'
      }`}
      style={{ willChange: 'transform, opacity' }}
    >
      <div className={`w-full h-full p-4 md:p-6 text-center flex flex-col items-center justify-center transition-opacity duration-500 delay-1000 ${isFullyOpen ? 'opacity-100' : 'opacity-0'}`}>
        <h2 className="font-pacifico text-3xl md:text-4xl text-rose-500">Feliz 21 de Septiembre!</h2>
        <p className="mt-2 text-sm md:text-base text-gray-600">Que esta primavera te traiga...</p>
        
        <div className="my-4 md:my-6 space-y-1 text-lg md:text-xl text-yellow-600 font-semibold">
            <p>Amor 💛</p>
            <p>Alegría 😊</p>
            <p>Felicidad ✨</p>
            <p>Éxitos 🚀</p>
        </div>
        
        <img src="https://picsum.photos/id/237/200/200" alt="Cute dog" className="w-20 h-20 md:w-24 md:h-24 rounded-full object-cover border-4 border-rose-200" />
        
        <p className="font-pacifico mt-4 md:mt-6 text-xl md:text-2xl text-rose-400">Te deseo lo mejor!</p>
      </div>
    </div>
  );
};

export default Card;
