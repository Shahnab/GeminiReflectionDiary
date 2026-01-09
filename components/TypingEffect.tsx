import React, { useState, useEffect } from 'react';

interface TypingEffectProps {
  text: string;
  speed?: number;
  onComplete?: () => void;
  startDelay?: number;
}

export const TypingEffect: React.FC<TypingEffectProps> = ({ 
  text, 
  speed = 40, 
  onComplete,
  startDelay = 500
}) => {
  const [displayedText, setDisplayedText] = useState('');

  useEffect(() => {
    // Reset when text changes
    setDisplayedText('');
    
    let timeoutId: NodeJS.Timeout;
    let intervalId: NodeJS.Timeout;
    let cancelled = false;

    // Use a local function to start the interval so we can delay it
    const startTyping = () => {
      let currentIndex = 0;
      
      intervalId = setInterval(() => {
        if (cancelled) return;

        if (currentIndex < text.length) {
          const char = text.charAt(currentIndex);
          setDisplayedText(prev => prev + char);
          currentIndex++;
        } else {
          clearInterval(intervalId);
          if (onComplete) onComplete();
        }
      }, speed);
    };

    timeoutId = setTimeout(startTyping, startDelay);

    return () => {
      cancelled = true;
      clearTimeout(timeoutId);
      clearInterval(intervalId);
    };
  }, [text, speed, startDelay, onComplete]);

  return (
    <div className="whitespace-pre-wrap">
      {displayedText}
      <span className="animate-pulse text-gray-400">|</span>
    </div>
  );
};