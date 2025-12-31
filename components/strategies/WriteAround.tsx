import React, { useState } from 'react';
import { Node, Connection, Button } from '../Visuals';
import { Archive, Zap, ShieldCheck } from 'lucide-react';

export const WriteAround = () => {
  const [strategy, setStrategy] = useState<'through' | 'around'>('through');
  const [cacheSlots, setCacheSlots] = useState<string[]>(['User: Alice', 'User: Bob', 'User: Charlie']);
  const [isAnimating, setIsAnimating] = useState(false);
  const [step, setStep] = useState(0);

  const reset = () => {
    setCacheSlots(['User: Alice', 'User: Bob', 'User: Charlie']);
    setStep(0);
  };

  const runSimulation = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setStep(1); // Start

    if (strategy === 'through') {
      // Bad Strategy: Pollutes cache
      setTimeout(() => {
        setStep(2); // In Cache
        setCacheSlots(['Log #001', 'User: Alice', 'User: Bob']); // Evict Charlie
        setTimeout(() => {
            setStep(3); // To DB
            setTimeout(() => {
               setCacheSlots(['Log #002', 'Log #001', 'User: Alice']); // Evict Bob
               setStep(0);
               setIsAnimating(false);
            }, 1000);
        }, 1000);
      }, 1000);
    } else {
      // Good Strategy: Write Around
      setTimeout(() => {
        setStep(2); // Bypass Cache
        setTimeout(() => {
          setStep(3); // Hit DB
          setTimeout(() => {
            setStep(0);
            setIsAnimating(false);
          }, 1000);
        }, 1000);
      }, 500);
    }
  };

  return (
    <div className="flex flex-col h-full w-full max-w-4xl mx-auto p-4">
      <div className="mb-6 text-center">
        <h2 className="text-2xl font-bold text-blue-400 mb-2">Write-Around</h2>
        <p className="text-slate-400 text-sm max-w-2xl mx-auto">
          Prevent "Cache Pollution". Data written once (like logs) should bypass the cache so valuable "Hot Data" isn't evicted.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        <div 
          onClick={() => { setStrategy('through'); reset(); }}
          className={`p-4 border rounded-lg cursor-pointer transition-all ${strategy === 'through' ? 'bg-red-900/20 border-red-500' : 'bg-slate-900 border-slate-700 hover:border-slate-500'}`}
        >
          <h3 className="font-bold text-white flex items-center gap-2"><Zap size={16} /> Standard Write-Through</h3>
          <p className="text-xs text-slate-400 mt-2">Logs write to Cache first. Hot data gets pushed out.</p>
        </div>
        <div 
          onClick={() => { setStrategy('around'); reset(); }}
          className={`p-4 border rounded-lg cursor-pointer transition-all ${strategy === 'around' ? 'bg-emerald-900/20 border-emerald-500' : 'bg-slate-900 border-slate-700 hover:border-slate-500'}`}
        >
          <h3 className="font-bold text-white flex items-center gap-2"><ShieldCheck size={16} /> Write-Around</h3>
          <p className="text-xs text-slate-400 mt-2">Logs skip the Cache. Hot data stays safe.</p>
        </div>
      </div>

      <div className="relative min-h-[300px] flex justify-center items-center">
         
         {/* Layout */}
         <div className="flex items-start gap-16 relative">
            
            {/* App */}
            <div className="flex flex-col items-center gap-4 z-20">
              <Node label="App" type="app" status={step > 0 ? 'active' : 'idle'} />
              <Button onClick={runSimulation} disabled={isAnimating} variant="primary">
                 <Archive size={16} /> Archive Logs
              </Button>
            </div>

            {/* Path Split */}
            <div className="absolute left-[60px] top-[40px] w-full h-full pointer-events-none">
                {/* Path to Cache */}
                <svg className="absolute top-0 left-0 w-full h-full overflow-visible">
                    {/* Line to Cache */}
                    <path 
                      d="M 50 20 L 180 20" 
                      fill="none" 
                      stroke={strategy === 'through' && step > 0 ? '#f97316' : '#334155'} 
                      strokeWidth="3"
                      strokeDasharray={strategy === 'around' ? '5,5' : '0'}
                    />
                    {/* Bypass Line (Curved) */}
                    <path 
                      d="M 50 20 Q 250 150 450 20" 
                      fill="none" 
                      stroke={strategy === 'around' && step > 0 ? '#10b981' : '#334155'} 
                      strokeWidth="3"
                      className="transition-colors duration-500"
                    />
                    {/* Circle animating on bypass */}
                    {strategy === 'around' && step === 2 && (
                       <circle r="6" fill="#10b981">
                          <animateMotion dur="1s" repeatCount="1" path="M 50 20 Q 250 150 450 20" />
                       </circle>
                    )}
                </svg>
            </div>

            {/* Cache */}
            <div className="flex flex-col items-center z-10 mx-8">
               <div className={`w-32 bg-slate-800 border-2 ${strategy === 'through' && step === 2 ? 'border-orange-500 shadow-[0_0_15px_rgba(249,115,22,0.5)]' : 'border-slate-600'} rounded-lg p-2 transition-all`}>
                  <div className="text-xs text-center text-slate-400 mb-2 font-bold uppercase">Cache Slots</div>
                  <div className="flex flex-col gap-1">
                     {cacheSlots.map((slot, i) => (
                        <div key={i} className={`text-xs p-1 rounded border text-center transition-all ${slot.includes('Log') ? 'bg-orange-900/50 border-orange-500 text-orange-200' : 'bg-blue-900/30 border-blue-500/30 text-blue-200'}`}>
                           {slot}
                        </div>
                     ))}
                  </div>
               </div>
               {strategy === 'through' && step === 2 && (
                  <div className="text-red-400 text-xs font-bold mt-2 animate-bounce">Evicting Hot Data!</div>
               )}
            </div>

            {/* DB */}
            <div className="z-10">
               <Node label="Database" type="db" status={step === 3 ? 'active' : 'idle'} />
            </div>

         </div>
      </div>
    </div>
  );
};
