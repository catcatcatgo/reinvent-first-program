import { useEffect, useRef, useState } from 'react';

const AnimatedText = () => {
  const text = "Hello, World!";
  const [letters, setLetters] = useState(
    text.split('').map((char, i) => ({
      char,
      y: -200 - Math.random() * 200,
      velocity: 0,
      settled: false,
      rotation: Math.random() * 720 - 360,
      finalRotation: 0,
      scale: 0.3,
      color: `rgba(255, 255, 255, ${0.5 + Math.random() * 0.5})`
    }))
  );
  
  const animationRef = useRef(null);
  const startTimeRef = useRef(Date.now());

  useEffect(() => {
    const gravity = 0.5;
    const bounce = 0.6;
    const friction = 0.98;
    const settleThreshold = 0.5;

    const animate = () => {
      const elapsed = Date.now() - startTimeRef.current;
      
      setLetters(prev => prev.map((letter, i) => {
        if (letter.settled) return letter;

        const delay = i * 150;
        if (elapsed < delay) return letter;

        let newVelocity = letter.velocity + gravity;
        let newY = letter.y + newVelocity;
        let newRotation = letter.rotation + (letter.velocity * 2);
        let newScale = letter.scale;

        const targetY = 0;

        if (newY >= targetY) {
          newY = targetY;
          newVelocity = -newVelocity * bounce;
          
          if (Math.abs(newVelocity) < settleThreshold) {
            newVelocity = 0;
            newY = targetY;
            newRotation = 0;
            newScale = 1;
            return { ...letter, y: newY, velocity: newVelocity, settled: true, rotation: newRotation, scale: newScale };
          }
        } else {
          newVelocity *= friction;
        }

        if (!letter.settled && newY < targetY + 50) {
          newScale = Math.min(1, letter.scale + 0.02);
        }

        return { 
          ...letter, 
          y: newY, 
          velocity: newVelocity,
          rotation: newRotation,
          scale: newScale
        };
      }));

      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);


  return (
          <div className="min-h-screen bg-black flex items-center justify-center overflow-hidden relative">


      <div className="relative flex gap-1">
        {letters.map((letter, i) => (
          <div
            key={i}
            className="relative"
            style={{
              transform: `translateY(${letter.y}px) rotate(${letter.rotation}deg) scale(${letter.scale})`,
              transition: letter.settled ? 'all 0.3s ease-out' : 'none'
            }}
          >
            <div
              className="text-7xl font-black select-none transition-all duration-300"
              style={{
                color: letter.settled ? '#ffffff' : letter.color,
                textShadow: letter.settled 
                  ? '0 0 20px rgba(255,255,255,0.8), 0 0 20px rgba(255,255,255,0.4)' 
                  : `0 0 10px rgba(255,255,255,0.6)`,
                filter: letter.settled ? 'none' : 'blur(1px)'
              }}
            >
              {letter.char === ' ' ? '\u00A0' : letter.char}
            </div>
            {letter.settled && (
              <div 
                className="absolute inset-0 text-7xl font-black opacity-20 blur-xl text-white"
              >
                {letter.char === ' ' ? '\u00A0' : letter.char}
              </div>
            )}
          </div>
        ))}
      </div>

    </div>
  );
}

export default AnimatedText;
