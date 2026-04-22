import React from 'react';
import { SlideProps, VisualType } from '../types';
import { 
  ComparisonChart, 
  RingTopology, 
  PrimeSpiral, 
  SpectralHologram,
  SecurityDiode, 
  RailgunTimeline, 
  ReflexArc, 
  PatentBadges, 
  MarketMap 
} from './Visuals';
import { ChevronDown } from 'lucide-react';

const VisualRenderer = ({ type }: { type: VisualType }) => {
  switch (type) {
    case VisualType.COMPARISON: return <ComparisonChart />;
    case VisualType.RING_TOPOLOGY: return <RingTopology />;
    case VisualType.PRIME_SPIRAL: return <PrimeSpiral />;
    case VisualType.SPECTRAL_HOLOGRAPHY: return <SpectralHologram />;
    case VisualType.DIODE: return <SecurityDiode />;
    case VisualType.TIMELINE: return <RailgunTimeline />;
    case VisualType.REFLEX: return <ReflexArc />;
    case VisualType.RESONANCE: return <PrimeSpiral isResonance={true} />;
    case VisualType.PATENT: return <PatentBadges />;
    case VisualType.MARKET: return <MarketMap />;
    default: return null;
  }
};

export const SlideFrame: React.FC<SlideProps> = ({ data, isActive }) => {
  return (
    <div 
      className={`w-full h-screen flex flex-col md:flex-row bg-tech-black overflow-hidden transition-opacity duration-700 ${
        isActive 
          ? 'relative opacity-100 z-10' 
          : 'absolute top-0 left-0 opacity-0 pointer-events-none z-0'
      }`}
    >
      
      {/* Left Content */}
      <div className={`w-full md:w-5/12 h-full flex flex-col justify-center p-8 md:p-16 z-10 transition-transform duration-1000 delay-300 ${isActive ? 'translate-x-0' : '-translate-x-10'}`}>
        <div className="flex items-center gap-2 mb-6 opacity-60">
            <span className="font-mono text-neon-cyan text-sm">0{data.id}</span>
            <div className="h-[1px] w-12 bg-gray-600"></div>
            <span className="font-mono text-xs tracking-widest uppercase">{data.title}</span>
        </div>
        
        <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight bg-gradient-to-r from-white to-gray-500 bg-clip-text text-transparent">
          {data.visualTitle}
        </h1>
        
        <div className="space-y-4 mb-8 text-gray-300 text-lg leading-relaxed">
          {data.narrative.map((text, i) => (
            <p key={i}>{text}</p>
          ))}
        </div>

        <div className="border-l-2 border-neon-cyan pl-4 py-2 bg-gray-900/30 rounded-r">
          <p className="text-neon-cyan font-mono text-sm italic">
            "{data.tagline}"
          </p>
        </div>

        <div className="mt-8 pt-6 border-t border-gray-800">
           <span className="text-xs text-gray-500 font-mono uppercase tracking-wider">Advantage</span>
           <p className="text-white mt-1">{data.supports}</p>
        </div>
      </div>

      {/* Right Visual */}
      <div className="w-full md:w-7/12 h-[50vh] md:h-full bg-tech-gray relative flex items-center justify-center overflow-hidden border-l border-gray-900">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-gray-800/20 via-black to-black opacity-50"></div>
        {/* Grid Background */}
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'linear-gradient(#333 1px, transparent 1px), linear-gradient(90deg, #333 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
        
        <div className={`w-full h-full transition-all duration-1000 delay-500 transform ${isActive ? 'scale-100 opacity-100' : 'scale-95 opacity-0'}`}>
             <VisualRenderer type={data.visualType} />
        </div>
      </div>

      {/* Scroll Hint (Only on first slide) */}
      {data.id === 1 && isActive && (
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce text-gray-500 flex flex-col items-center">
            <span className="text-[10px] font-mono mb-1">SCROLL</span>
            <ChevronDown />
        </div>
      )}
    </div>
  );
};