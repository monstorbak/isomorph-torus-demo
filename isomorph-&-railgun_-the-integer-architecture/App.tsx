import React, { useState, useEffect, useCallback } from 'react';
import { SLIDES } from './constants';
import { SlideFrame } from './components/SlideFrame';
import { Cpu } from 'lucide-react';

const App: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [scrolling, setScrolling] = useState(false);

  const handleScroll = useCallback((event: WheelEvent) => {
    if (scrolling) return;
    
    setScrolling(true);
    
    if (event.deltaY > 0 && currentSlide < SLIDES.length - 1) {
      setCurrentSlide(prev => prev + 1);
    } else if (event.deltaY < 0 && currentSlide > 0) {
      setCurrentSlide(prev => prev - 1);
    }

    setTimeout(() => {
      setScrolling(false);
    }, 1000); // Debounce time for slide transition
  }, [currentSlide, scrolling]);

  useEffect(() => {
    window.addEventListener('wheel', handleScroll);
    return () => window.removeEventListener('wheel', handleScroll);
  }, [handleScroll]);

  return (
    <div className="w-screen h-screen bg-tech-black text-white overflow-hidden relative font-sans">
      
      {/* Global Header */}
      <div className="absolute top-0 left-0 w-full z-50 p-6 flex justify-between items-center mix-blend-difference pointer-events-none">
        <div className="flex items-center gap-2">
            <Cpu className="text-neon-cyan" />
            <span className="font-mono font-bold tracking-widest text-lg">ISOMORPH</span>
        </div>
        <div className="hidden md:flex gap-4 text-xs font-mono text-gray-400">
            <span>RAILGUN ARCHITECTURE v1.0</span>
            <span>CONFIDENTIAL</span>
        </div>
      </div>

      {/* Progress Bar (Bottom) */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gray-900 z-50">
        <div 
            className="h-full bg-neon-cyan transition-all duration-500 ease-out" 
            style={{ width: `${((currentSlide + 1) / SLIDES.length) * 100}%` }}
        />
      </div>

      {/* Slide Navigation Dots (Right) */}
      <div className="absolute right-6 top-1/2 transform -translate-y-1/2 z-50 flex flex-col gap-3">
        {SLIDES.map((_, index) => (
            <button 
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${index === currentSlide ? 'bg-neon-cyan h-4' : 'bg-gray-700 hover:bg-gray-500'}`}
                aria-label={`Go to slide ${index + 1}`}
            />
        ))}
      </div>

      {/* Slide Renderer */}
      <div className="w-full h-full relative">
        {SLIDES.map((slide, index) => (
            <SlideFrame 
                key={slide.id} 
                data={slide} 
                isActive={index === currentSlide} 
            />
        ))}
      </div>
      
    </div>
  );
};

export default App;