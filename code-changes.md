//isomorph-&-railgun_-the-integer-architecture/types.ts
// ... existing code ...
export enum VisualType {
  COMPARISON = 'COMPARISON',
  RING_TOPOLOGY = 'RING_TOPOLOGY',
  PRIME_SPIRAL = 'PRIME_SPIRAL',
  DIODE = 'DIODE',
  TIMELINE = 'TIMELINE',
  REFLEX = 'REFLEX',
  RESONANCE = 'RESONANCE',
  PATENT = 'PATENT',
  MARKET = 'MARKET',
  SPECTRAL_HOLOGRAPHY = 'SPECTRAL_HOLOGRAPHY', // <--- ADD THIS
}
// ... existing code ...

//isomorph-&-railgun_-the-integer-architecture/constants.tsx
// ... existing code ...
  {
    id: 4, // Re-number subsequent slides
    title: "The Spectral Hologram",
    visualTitle: "Capturing Time as Geometry",
    visualType: VisualType.SPECTRAL_HOLOGRAPHY,
    narrative: [
      "We don't compute frequency. We let the signal build its own shape in memory.",
      "Periodic signals hit the same 'tiles' repeatedly, building a geometric spike. Noise scatters flat.",
      "The 'Shutter' resets the grid, giving us instant temporal resolution without the Heisenberg uncertainty of FFTs."
    ],
    tagline: "The signal amplifies itself simply by existing.",
    supports: "Zero-latency frequency detection via topological resonance."
  },
// ... existing code ...

//isomorph-&-railgun_-the-integer-architecture/components/Visuals.tsx
import React, { useEffect, useState, useRef } from 'react';
import { LineChart, Line, ResponsiveContainer, YAxis } from 'recharts';
import { Zap, ShieldCheck, Cpu, Database, Activity, Lock, Globe, Layers, Scan, HeartPulse, Radio } from 'lucide-react';

// --- FRAME 1: THERMODYNAMIC WALL ---
export const ComparisonChart = () => {
  const [data, setData] = useState<any[]>([]);

  useEffect(() => {
    const generateData = () => {
      const d = [];
      for (let i = 0; i < 60; i++) {
        const sine = Math.sin(i * 0.2);
        const quantized = Math.round(sine * 2) / 2; // Rough quantization
        d.push({ i, sine, quantized });
      }
      return d;
    };
    setData(generateData());
  }, []);

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-4 relative">
      <div className="absolute top-4 right-4 flex gap-4 text-xs font-mono">
        <div className="flex items-center gap-1 text-alert-red"><Activity size={12} /> STANDARD (Lossy)</div>
        <div className="flex items-center gap-1 text-neon-cyan"><Activity size={12} /> ISOMORPH (Pure)</div>
      </div>
      <ResponsiveContainer width="100%" height="60%">
        <LineChart data={data}>
          {/* Standard Chip - Jagged, Red */}
          <Line 
            type="step" 
            dataKey="quantized" 
            stroke="#ff2a2a" 
            strokeWidth={2} 
            dot={false} 
            isAnimationActive={true}
          />
          {/* Isomorph - Smooth, Cyan */}
          <Line 
            type="monotone" 
            dataKey="sine" 
            stroke="#00f0ff" 
            strokeWidth={3} 
            dot={false} 
            isAnimationActive={true}
          />
          <YAxis hide domain={[-1.5, 1.5]} />
        </LineChart>
      </ResponsiveContainer>
      <div className="mt-4 text-center text-xs text-gray-400 font-mono">
        ENERGY DELTA: <span className="text-alert-red font-bold">42% WASTE</span> vs <span className="text-neon-cyan font-bold">0% LOSS</span>
      </div>
    </div>
  );
};

// --- FRAME 2: MATCHED ARITHMETIC ---
export const RingTopology = () => {
  return (
    <div className="w-full h-full flex items-center justify-center relative">
      <div className="relative w-64 h-64">
        {/* Outer Ring */}
        <div className="absolute inset-0 border-2 border-dashed border-gray-700 rounded-full animate-spin-slow"></div>
        {/* Middle Ring - Modulo A */}
        <div className="absolute inset-4 border-2 border-neon-cyan/30 rounded-full animate-[spin_8s_linear_infinite_reverse]"></div>
        {/* Inner Ring - Modulo B */}
        <div className="absolute inset-12 border-4 border-neon-cyan rounded-full animate-[spin_3s_linear_infinite] flex items-center justify-center">
            <div className="w-2 h-2 bg-white rounded-full absolute top-0 transform -translate-y-1/2 shadow-[0_0_10px_#fff]"></div>
        </div>
        
        {/* Center */}
        <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-2xl font-bold font-mono text-white">π ≈ ℤ</span>
        </div>
        
        {/* Connecting Lines (Simulated Resonance) */}
        <svg className="absolute inset-0 w-full h-full animate-pulse">
            <line x1="50%" y1="50%" x2="50%" y2="10%" stroke="#00f0ff" strokeWidth="1" strokeOpacity="0.5" />
            <line x1="50%" y1="50%" x2="80%" y2="80%" stroke="#00f0ff" strokeWidth="1" strokeOpacity="0.5" />
        </svg>
      </div>
    </div>
  );
};

// --- FRAME 3 & 7: PRIME SPIRAL ---
export const PrimeSpiral = ({ isResonance = false }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let frame = 0;
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;

    const draw = () => {
      ctx.fillStyle = '#050505'; // Clear with bg
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const maxPoints = 300;
      for (let i = 1; i < maxPoints; i++) {
        // Polar coordinates: r = scale * n, theta = n * angle
        const angle = i * (isResonance ? 2.4 : 0.5) + (frame * 0.002);
        const r = i * 1.2;
        
        const x = centerX + r * Math.cos(angle);
        const y = centerY + r * Math.sin(angle);

        const isPrime = isResonance && (i % 7 === 0 || i % 13 === 0); 
        
        ctx.beginPath();
        ctx.arc(x, y, isPrime ? 4 : 2, 0, 2 * Math.PI);
        ctx.fillStyle = isPrime ? '#bd00ff' : '#00f0ff';
        ctx.fill();
        
        if (isPrime) {
           ctx.shadowColor = '#bd00ff';
           ctx.shadowBlur = 10;
        } else {
           ctx.shadowBlur = 0;
        }
      }

      frame++;
      requestAnimationFrame(draw);
    };

    const anim = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(anim);
  }, [isResonance]);

  return (
    <div className="w-full h-full flex items-center justify-center">
      <canvas ref={canvasRef} width={400} height={400} className="w-full max-w-[400px]" />
    </div>
  );
};

// --- FRAME 4: SECURITY DIODE ---
export const SecurityDiode = () => {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center gap-8">
      <div className="flex items-center gap-4 text-gray-500 opacity-50 grayscale">
        <div className="border border-gray-600 p-4 rounded bg-gray-900">Input</div>
        <div className="h-1 w-12 bg-gray-600"></div>
        <div className="border border-gray-600 p-4 rounded bg-gray-900">RNS</div>
        <div className="h-1 w-12 bg-gray-600"></div>
        <div className="border border-red-900 p-4 rounded bg-red-900/20 text-red-500 border-dashed">Reconstruct</div>
      </div>
      
      <div className="text-xs font-mono text-gray-500">VS</div>

      <div className="flex items-center gap-4 relative">
        <div className="border border-neon-cyan p-4 rounded bg-cyan-900/20 text-neon-cyan shadow-[0_0_15px_rgba(0,240,255,0.3)]">Input</div>
        
        {/* Animated Arrow */}
        <div className="relative w-24 h-2 bg-gray-800 rounded overflow-hidden">
            <div className="absolute top-0 left-0 h-full w-1/2 bg-neon-cyan animate-[slideRight_1s_linear_infinite]"></div>
        </div>

        <div className="border border-neon-cyan p-4 rounded bg-cyan-900/20 text-neon-cyan shadow-[0_0_15px_rgba(0,240,255,0.3)]">
            <ShieldCheck size={24} />
        </div>

        {/* Blocked Path */}
        <div className="relative w-12 h-2 bg-gray-800 flex items-center justify-center">
            <div className="text-alert-red font-bold">X</div>
        </div>
        
        <div className="border border-gray-700 p-4 rounded text-gray-500 bg-black">
            <Lock size={24} />
        </div>
      </div>
      <div className="text-neon-cyan font-mono text-sm tracking-widest mt-4">UNIDIRECTIONAL FLOW</div>
    </div>
  );
};

// --- FRAME 5: RAILGUN TIMELINE ---
export const RailgunTimeline = () => {
  return (
    <div className="w-full h-full flex flex-col justify-center p-8">
      {/* Traditional */}
      <div className="mb-8">
        <div className="text-xs font-mono mb-2 text-gray-400">TRADITIONAL BUS</div>
        <div className="flex w-full h-12 gap-1">
            <div className="flex-1 bg-gray-700 flex items-center justify-center text-xs">DATA</div>
            <div className="flex-1 bg-transparent border border-gray-800 flex items-center justify-center text-xs text-gray-600 font-mono italic">tCAS (IDLE)</div>
            <div className="flex-1 bg-gray-700 flex items-center justify-center text-xs">DATA</div>
            <div className="flex-1 bg-transparent border border-gray-800 flex items-center justify-center text-xs text-gray-600 font-mono italic">tCAS (IDLE)</div>
        </div>
      </div>

      {/* Railgun */}
      <div>
        <div className="text-xs font-mono mb-2 text-neon-purple">RAILGUN TRANSPORT</div>
        <div className="flex w-full h-12 gap-1 relative">
             <div className="flex-1 bg-gray-800 border border-neon-cyan/50 flex items-center justify-center text-xs text-white">DATA</div>
            
            {/* Active Gap Filling */}
            <div className="flex-1 bg-neon-purple/20 border border-neon-purple flex flex-col items-center justify-center text-[10px] text-neon-purple animate-pulse">
                <span>ENCRYPT</span>
                <span>COMPRESS</span>
            </div>
            
            <div className="flex-1 bg-gray-800 border border-neon-cyan/50 flex items-center justify-center text-xs text-white">DATA</div>
            
            <div className="flex-1 bg-neon-purple/20 border border-neon-purple flex flex-col items-center justify-center text-[10px] text-neon-purple animate-pulse">
                <span>ANOMALY</span>
                <span>DETECT</span>
            </div>
        </div>
      </div>
    </div>
  );
};

// --- FRAME 6: REFLEX ---
export const ReflexArc = () => {
  return (
    <div className="w-full h-full flex items-center justify-center">
       <div className="relative w-80 h-40 flex items-center justify-between">
          <div className="flex flex-col items-center gap-2">
             <Cpu className="text-white" size={32} />
             <span className="text-xs font-mono text-gray-400">SENSOR</span>
          </div>

          {/* Path */}
          <svg className="absolute top-1/2 left-0 w-full h-20 -translate-y-1/2 pointer-events-none">
             <path d="M 40 20 Q 150 -50 280 20" stroke="#00f0ff" strokeWidth="2" fill="none" strokeDasharray="5,5" className="animate-[dash_1s_linear_infinite]" />
          </svg>

          {/* The Chip Logic */}
          <div className="bg-gray-900 border border-neon-cyan p-4 rounded-full z-10 shadow-[0_0_30px_rgba(0,240,255,0.2)]">
             <Zap className="text-neon-cyan animate-pulse-fast" size={32} />
          </div>

          <div className="flex flex-col items-center gap-2">
             <Layers className="text-white" size={32} />
             <span className="text-xs font-mono text-gray-400">ACTUATOR</span>
          </div>
       </div>
       <div className="absolute bottom-10 font-mono text-xs text-neon-cyan">
          LATENCY: &lt; 1 CLOCK CYCLE
       </div>
    </div>
  );
};

// --- FRAME NEW: SPECTRAL HOLOGRAPHY (THE SIEVE) ---
export const SpectralHologram = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [resonanceState, setResonanceState] = useState<string>("SCANNING");

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let frame = 0;
    
    // THE SIEVE: Three distinct modulus rings
    const rings = [
      { mod: 29, bins: new Array(29).fill(0), label: "MOD 29 (Prime)", color: '#bd00ff', hitIdx: 0 },
      { mod: 30, bins: new Array(30).fill(0), label: "MOD 30 (Match)", color: '#00f0ff', hitIdx: 0 }, // THE MATCH
      { mod: 31, bins: new Array(31).fill(0), label: "MOD 31 (Prime)", color: '#bd00ff', hitIdx: 0 }
    ];

    const draw = () => {
      const signalPeriod = 30;
      const isPulse = frame % signalPeriod === 0;

      if (frame % 300 === 0) {
         rings.forEach(r => r.bins.fill(0));
         setResonanceState("RESET");
         setTimeout(() => setResonanceState("ACCUMULATING"), 200);
      } else if (frame % 300 === 250) {
         setResonanceState("LOCKED: MOD 30");
      }

      ctx.fillStyle = '#050505';
      ctx.fillRect(0, 0, canvas.width, canvas.height); 

      rings.forEach((ring, rIndex) => {
        const centerX = (canvas.width / 3) * rIndex + (canvas.width / 6);
        const centerY = canvas.height / 2 + 20;
        const radius = 45;

        if (isPulse) {
            ring.hitIdx = frame % ring.mod;
            ring.bins[ring.hitIdx] += 20;
            if (ring.bins[ring.hitIdx] > 80) ring.bins[ring.hitIdx] = 80;
        }

        for(let i=0; i<ring.mod; i++) ring.bins[i] *= 0.96;

        ctx.fillStyle = ring.color;
        ctx.font = '10px monospace';
        ctx.textAlign = 'center';
        ctx.fillText(ring.label, centerX, centerY - radius - 25);
        
        ctx.fillStyle = '#666';
        ctx.font = '9px monospace';
        if (ring.mod === 30) {
            ctx.fillStyle = '#00f0ff';
            ctx.fillText("RESONANCE", centerX, centerY - radius - 12);
        } else {
            ctx.fillText("PRECESSION", centerX, centerY - radius - 12);
        }

        ctx.beginPath();
        ctx.strokeStyle = '#333';
        ctx.lineWidth = 1;
        ctx.arc(centerX, centerY, radius, 0, Math.PI*2);
        ctx.stroke();

        for (let i = 0; i < ring.mod; i++) {
            const barAngle = (i / ring.mod) * Math.PI * 2 - (Math.PI/2);
            const height = ring.bins[i];
            const bx = centerX + Math.cos(barAngle) * radius;
            const by = centerY + Math.sin(barAngle) * radius;
            const ex = centerX + Math.cos(barAngle) * (radius + height);
            const ey = centerY + Math.sin(barAngle) * (radius + height);

            ctx.beginPath();
            ctx.moveTo(bx, by);
            ctx.lineTo(ex, ey);
            
            if (height > 40) {
                ctx.strokeStyle = ring.color;
                ctx.lineWidth = 3;
                ctx.shadowColor = ring.color;
                ctx.shadowBlur = 10;
            } else {
                ctx.strokeStyle = '#333';
                ctx.lineWidth = 1;
                ctx.shadowBlur = 0;
            }
            ctx.stroke();
            ctx.shadowBlur = 0;
        }

        if (frame % 5 < 2) {
            const hitAngle = (ring.hitIdx / ring.mod) * Math.PI * 2 - (Math.PI/2);
            const hx = centerX + Math.cos(hitAngle) * (radius - 5);
            const hy = centerY + Math.sin(hitAngle) * (radius - 5);
            ctx.beginPath();
            ctx.fillStyle = '#fff';
            ctx.arc(hx, hy, 2, 0, Math.PI*2);
            ctx.fill();
        }
      });
      
      ctx.fillStyle = '#333';
      ctx.fillRect(canvas.width/2 - 50, 10, 100, 20);
      ctx.fillStyle = '#fff';
      ctx.textAlign = 'center';
      ctx.font = '10px monospace';
      ctx.fillText(resonanceState, canvas.width/2, 23);

      const sigX = (frame % canvas.width);
      ctx.fillStyle = '#00f0ff';
      ctx.fillRect(sigX, canvas.height - 5, 2, 5);

      frame++;
      requestAnimationFrame(draw);
    };
    
    const anim = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(anim);
  }, []);

  return (
    <div className="w-full h-full flex flex-col items-center justify-center">
      <div className="absolute top-4 left-4 bg-gray-900/80 p-2 rounded border border-gray-700 font-mono text-[10px] text-gray-300 z-10">
         <div>SIGNAL PERIOD: <span className="text-white">30 TICKS</span></div>
         <div>STRATEGY: <span className="text-neon-cyan">PARALLEL SIEVE</span></div>
      </div>
      <canvas ref={canvasRef} width={600} height={400} className="w-full h-full" />
    </div>
  );
};

// --- FRAME NEW: RESIDUE TRAJECTORY (HEARTBEAT vs NOISE) ---
export const ResidueTrajectory = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [mode, setMode] = useState<'BIO' | 'NOISE'>('BIO');

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let frame = 0;
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = 100;
    
    // Trail history: {x, y, age}
    const trail: any[] = [];
    // Bio state
    let bioAngle = 0;
    let bioSpeed = 0.05;

    const draw = () => {
      // 1. Simulation Logic
      let angle = 0;
      
      if (mode === 'BIO') {
         // Heartbeat logic: Variable rate (Acceleration)
         // Speed oscillates smoothly between 0.02 and 0.1
         bioSpeed = 0.06 + Math.sin(frame * 0.05) * 0.04; 
         bioAngle += bioSpeed;
         angle = bioAngle % (Math.PI * 2);
      } else {
         // Noise logic: Random jumps
         angle = Math.random() * Math.PI * 2;
      }

      // Calculate position on ring
      const px = centerX + Math.cos(angle) * radius;
      const py = centerY + Math.sin(angle) * radius;

      // Add to trail
      trail.push({ x: px, y: py, age: 0 });

      // 2. Render
      ctx.fillStyle = '#050505';
      ctx.fillRect(0, 0, canvas.width, canvas.height); // Fade background

      // Draw Ring
      ctx.beginPath();
      ctx.strokeStyle = '#333';
      ctx.lineWidth = 1;
      ctx.arc(centerX, centerY, radius, 0, Math.PI*2);
      ctx.stroke();

      // Draw Trail
      for (let i = trail.length - 1; i >= 0; i--) {
        const p = trail[i];
        p.age++;
        
        // Remove old
        if (p.age > 40) {
            trail.splice(i, 1);
            continue;
        }

        const opacity = 1 - (p.age / 40);
        ctx.beginPath();
        ctx.fillStyle = mode === 'BIO' ? `rgba(0, 240, 255, ${opacity})` : `rgba(255, 42, 42, ${opacity})`;
        ctx.arc(p.x, p.y, mode === 'BIO' ? 3 : 2, 0, Math.PI*2);
        ctx.fill();
        
        // Connect lines for Bio only (show continuity)
        if (mode === 'BIO' && i > 0) {
            const prev = trail[i-1];
            ctx.beginPath();
            ctx.strokeStyle = `rgba(0, 240, 255, ${opacity})`;
            ctx.lineWidth = 2;
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(prev.x, prev.y);
            ctx.stroke();
        }
      }

      // Draw Current "Hit"
      ctx.beginPath();
      ctx.fillStyle = '#fff';
      ctx.shadowColor = '#fff';
      ctx.shadowBlur = 10;
      ctx.arc(px, py, 5, 0, Math.PI*2);
      ctx.fill();
      ctx.shadowBlur = 0;

      // HUD
      ctx.fillStyle = '#fff';
      ctx.font = '12px monospace';
      ctx.fillText(mode === 'BIO' ? "SIGNAL: VARIABLE RATE (HEARTBEAT)" : "SIGNAL: GAUSSIAN NOISE", 20, 30);
      
      ctx.fillStyle = '#888';
      ctx.fillText(mode === 'BIO' ? "TOPOLOGY: CONTINUOUS PATH" : "TOPOLOGY: DISCRETE SCATTER", 20, 50);

      frame++;
      requestAnimationFrame(draw);
    };
    
    const anim = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(anim);
  }, [mode]);

  return (
    <div className="w-full h-full flex flex-col items-center justify-center relative">
      <div className="absolute top-4 right-4 flex gap-2 z-10">
          <button 
            onClick={() => setMode('BIO')}
            className={`flex items-center gap-2 px-3 py-1 rounded text-xs font-mono border ${mode==='BIO' ? 'border-neon-cyan text-neon-cyan bg-cyan-900/20' : 'border-gray-700 text-gray-500'}`}
          >
            <HeartPulse size={14} /> BIO-SIGNAL
          </button>
          <button 
            onClick={() => setMode('NOISE')}
            className={`flex items-center gap-2 px-3 py-1 rounded text-xs font-mono border ${mode==='NOISE' ? 'border-alert-red text-alert-red bg-red-900/20' : 'border-gray-700 text-gray-500'}`}
          >
            <Radio size={14} /> NOISE
          </button>
      </div>
      <canvas ref={canvasRef} width={600} height={400} className="w-full h-full" />
    </div>
  );
};

// --- FRAME 8 & 9: SUMMARY VISUALS ---
export const PatentBadges = () => (
    <div className="w-full h-full flex flex-wrap content-center justify-center gap-4 p-8">
        {['US-9281', 'EP-4412', 'WO-2024'].map((pat, i) => (
            <div key={pat} className="border border-gray-700 bg-gray-900/50 p-6 rounded-lg flex flex-col items-center gap-2 w-32 hover:border-neon-cyan transition-colors duration-500">
                <ShieldCheck size={24} className="text-gray-400" />
                <span className="font-mono text-sm font-bold">{pat}</span>
                <span className="text-[10px] text-gray-500 uppercase">Granted</span>
            </div>
        ))}
        <div className="w-full text-center mt-8 p-4 border-t border-gray-800">
            <h3 className="text-neon-purple font-mono text-lg">PHYSICS &gt; SOFTWARE</h3>
        </div>
    </div>
);

export const MarketMap = () => (
    <div className="w-full h-full flex items-center justify-center relative">
        <div className="absolute inset-0 flex items-center justify-center opacity-20">
            <Globe size={300} strokeWidth={0.5} />
        </div>
        <div className="grid grid-cols-2 gap-8 z-10">
            <div className="bg-black/80 border border-gray-700 p-6 rounded backdrop-blur-sm">
                <div className="text-neon-cyan text-2xl font-bold font-mono">EDGE</div>
                <div className="text-gray-400 text-sm">Autonomous Drones</div>
            </div>
            <div className="bg-black/80 border border-gray-700 p-6 rounded backdrop-blur-sm">
                <div className="text-neon-cyan text-2xl font-bold font-mono">SECURE</div>
                <div className="text-gray-400 text-sm">FHE Banking</div>
            </div>
            <div className="bg-black/80 border border-gray-700 p-6 rounded backdrop-blur-sm">
                <div className="text-neon-cyan text-2xl font-bold font-mono">VISION</div>
                <div className="text-gray-400 text-sm">Zero-Lag AR/VR</div>
            </div>
            <div className="bg-black/80 border border-neon-purple p-6 rounded backdrop-blur-sm shadow-[0_0_20px_rgba(189,0,255,0.2)]">
                <div className="text-neon-purple text-2xl font-bold font-mono">$100M+</div>
                <div className="text-gray-400 text-sm">TAM Penetration</div>
            </div>
        </div>
    </div>
);

//isomorph-&-railgun_-the-integer-architecture/components/SlideFrame.tsx
// ... existing code ...
import { 
  // ... existing imports
  SpectralHologram // <--- Import
} from './Visuals';

// ... inside VisualRenderer switch ...
    case VisualType.SPECTRAL_HOLOGRAPHY: return <SpectralHologram />;
// ... existing code ...