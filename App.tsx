
import React, { useState, useEffect, useRef } from 'react';
import Envelope from './components/Envelope';
import FallingFlowers from './components/FallingFlowers';
import { HeartIcon } from './components/icons/HeartIcon';

export type AnimationStep = 'initial' | 'opening' | 'opened';

interface CardContent {
  toName: string;
  messageLines: string[];
  fromName: string;
  imageUrl: string;
  closing: string;
}

function App() {
  const [step, setStep] = useState<AnimationStep>('initial');
  const [content, setContent] = useState<CardContent>({
    toName: 'hermosa',
    messageLines: [
      "Ayer miré una mariposa 🦋",
      "Hoy una rosa 🌹",
      "Mañana no te miraré",
      "Pero sé que estarás hermosa 🥰"
    ],
    fromName: 'Heyson',
    imageUrl: 'https://images.unsplash.com/photo-1518701057971-78d9b9c383f1?w=400&h=300&fit=crop&q=80',
    closing: 'siempre te amare!!!'
  });
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const toName = params.get('toName') || 'hermosa';
    const message = params.get('message');
    const fromName = params.get('fromName') || 'Heyson';
    const imageUrl = params.get('imageUrl') || 'https://images.unsplash.com/photo-1518701057971-78d9b9c383f1?w=400&h=300&fit=crop&q=80';
    const closing = params.get('closing') || 'siempre te amare!!!';

    const messageLines = message 
      ? message.split('|') 
      : [
          "Ayer miré una mariposa 🦋",
          "Hoy una rosa 🌹",
          "Mañana no te miraré",
          "Pero sé que estarás hermosa 🥰"
        ];
    
    // Using "guapa" for the card title if toName is the default, to match the original
    const cardTitleToName = toName === 'hermosa' ? 'guapa' : toName;

    setContent({ 
      toName, 
      messageLines, 
      fromName, 
      imageUrl, 
      closing,
    });
  }, []);

  useEffect(() => {
    if (step === 'opening') {
      const timer = setTimeout(() => {
        setStep('opened');
      }, 1000); // Wait for envelope opening animation
      return () => clearTimeout(timer);
    } else if (step === 'opened') {
      // Audio is pre-played on click, now set volume to full.
      if (audioRef.current) {
        audioRef.current.volume = 1;
      }
    }
  }, [step]);

  const handleOpenEnvelope = () => {
    if (step === 'initial') {
      if (audioRef.current) {
        // Start playing audio muted on user interaction to bypass autoplay restrictions.
        // It will be unmuted once the card is fully open.
        audioRef.current.volume = 0;
        audioRef.current.play().catch(error => {
          // Log a warning if pre-play fails, but don't block the UI.
          console.warn("Audio pre-play failed, it might not play automatically.", error);
        });
      }
      setStep('opening');
    }
  };

  return (
    <div className="bg-gradient-to-br from-pink-200 to-rose-200 min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      {/* Updated src to a reliable source to prevent media errors */}
      <audio ref={audioRef} src="https://assets.mixkit.co/music/preview/mixkit-just-a-little-spark-1045.mp3" loop />
      <FallingFlowers isVisible={step === 'opened'} />

      <div className="relative z-10 text-center w-full max-w-md">
        {step === 'opened' ? (
          <div className="animate-fade-in space-y-6">
            <div className="bg-white/80 backdrop-blur-sm rounded-lg shadow-2xl p-4 md:p-6 text-center flex flex-col items-center">
              <h2 className="font-pacifico text-3xl md:text-4xl text-rose-500">Oye {content.toName === 'hermosa' ? 'guapa' : content.toName}!!!!</h2>
              <p className="mt-2 text-sm md:text-base text-gray-600">Solo para recordarte que...</p>
              
              <img src={content.imageUrl} alt="A beautiful scene" className="my-4 md:my-6 w-full max-w-xs rounded-lg object-cover shadow-lg border-4 border-rose-200" />
              
              <div className="space-y-1 text-lg md:text-xl text-yellow-600 font-semibold">
                  {content.messageLines.map((line, index) => (
                    <p key={index}>{line}</p>
                  ))}
              </div>
              
              <p className="font-pacifico mt-8 md:mt-10 text-xl md:text-2xl text-rose-400">{content.closing}</p>
              
              <p className="font-pacifico text-lg text-gray-500 self-end mt-6">{content.fromName}</p>
            </div>

          </div>
        ) : (
          <>
            <h1
              className={`font-pacifico text-4xl md:text-6xl text-rose-500 transition-all duration-1000 ${
                step !== 'initial' ? 'opacity-0 -translate-y-10' : 'opacity-100'
              }`}
            >
              Oye {content.toName}
            </h1>

            <div className="relative w-80 h-52 md:w-96 md:h-60 mt-8 mx-auto" style={{ perspective: '1200px' }}>
              <Envelope step={step} onOpen={handleOpenEnvelope} />
            </div>

            {step === 'initial' && (
              <button
                onClick={handleOpenEnvelope}
                className="mt-28 md:mt-32 flex items-center gap-2 mx-auto bg-rose-500 text-white font-bold py-3 px-6 rounded-full shadow-lg hover:bg-rose-600 transition-all transform hover:scale-105"
                aria-label="Open the envelope"
              >
                <HeartIcon className="w-5 h-5" />
                Click to open
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default App;
