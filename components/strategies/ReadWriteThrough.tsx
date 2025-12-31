import React, { useState } from 'react';
import { Node, Connection, Button } from '../Visuals';
import { ArrowRightLeft, Clock } from 'lucide-react';

export const ReadWriteThrough = () => {
  const [mode, setMode] = useState<'read' | 'write'>('read');
  const [step, setStep] = useState(0); 
  // 0: Idle
  // Read: 1: App->Cache, 2: Cache->DB, 3: DB->Cache, 4: Cache->App
  // Write: 1: App->Cache, 2: Cache->DB, 3: DB Confirm, 4: Cache Confirm
  
  const [latency, setLatency] = useState(0);

  const handleAction = () => {
    if (step !== 0) return;
    setStep(1);
    setLatency(0);

    if (mode === 'read') {
      // Simulate Read Through (Miss flow for demonstration)
      setTimeout(() => setStep(2), 800);
      setTimeout(() => setStep(3), 1600);
      setTimeout(() => setStep(4), 2400);
      setTimeout(() => setStep(0), 3200);
    } else {
      // Write Through (Sync)
      let t = 0;
      const timer = setInterval(() => {
        setLatency(prev => Math.min(prev + 10, 200));
      }, 50);

      setTimeout(() => setStep(2), 800); // Writing to DB
      setTimeout(() => setStep(3), 2000); // DB Confirmed (takes longer)
      setTimeout(() => {
        clearInterval(timer);
        setStep(4);
      }, 2800); // Cache Confirmed
      setTimeout(() => setStep(0), 3600);
    }
  };

  return (
    <div className="flex flex-col h-full w-full max-w-4xl mx-auto p-4">
       <div className="mb-8 text-center">
        <h2 className="text-2xl font-bold text-blue-400 mb-2">Read/Write-Through</h2>
        <p className="text-slate-400 text-sm max-w-2xl mx-auto">
          The Cache acts as the main data store proxy. The Application never talks to the DB directly. Writes are synchronous (slow but safe).
        </p>
      </div>

      <div className="flex justify-center mb-8">
        <div className="bg-slate-900 p-1 rounded-lg flex gap-2">
          <button 
            onClick={() => { setMode('read'); setStep(0); }}
            className={`px-4 py-1 rounded text-sm ${mode === 'read' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'}`}
          >
            Read-Through
          </button>
          <button 
            onClick={() => { setMode('write'); setStep(0); }}
            className={`px-4 py-1 rounded text-sm ${mode === 'write' ? 'bg-orange-600 text-white' : 'text-slate-400 hover:text-white'}`}
          >
            Write-Through
          </button>
        </div>
      </div>

      {/* Visual Flow Linear */}
      <div className="flex flex-col md:flex-row items-center justify-center gap-0 relative min-h-[250px]">
        
        <div className="flex flex-col items-center">
          <Node label="App" type="app" status={step === 1 || step === 4 ? 'active' : 'idle'} />
          <div className="mt-4">
             <Button onClick={handleAction} disabled={step !== 0}>
                {mode === 'read' ? 'Read Data' : 'Write Data'}
             </Button>
          </div>
        </div>

        <Connection 
          active={step === 1 || step === 4} 
          color={mode === 'write' && step === 1 ? 'orange' : 'blue'} 
          label="Proxy"
        />

        <div className="flex flex-col items-center relative">
          <Node 
            label="Cache" 
            type="cache" 
            status={step !== 0 ? 'active' : 'idle'} 
            subLabel="The Proxy"
          />
          {mode === 'write' && step > 0 && (
             <div className="absolute -top-12 bg-slate-800 border border-slate-700 px-3 py-1 rounded text-orange-400 font-mono text-sm flex items-center gap-2">
               <Clock size={14} /> {latency}ms
             </div>
          )}
        </div>

        <Connection 
          active={step === 2 || step === 3} 
          color={mode === 'write' ? 'orange' : 'blue'} 
          label="Sync"
        />

        <Node label="DB" type="db" status={step === 2 || step === 3 ? 'active' : 'idle'} />
      </div>

      <div className="mt-8 text-center text-xs text-slate-500">
        {mode === 'read' ? (
           <p>Logic: App asks Cache. If Miss, <strong>Cache</strong> asks DB, updates itself, then replies to App.</p>
        ) : (
           <p>Logic: App writes to Cache. <strong>Cache</strong> synchronously writes to DB. Returns only when DB confirms.</p>
        )}
      </div>
    </div>
  );
};
