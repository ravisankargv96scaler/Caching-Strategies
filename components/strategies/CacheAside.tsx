import React, { useState } from 'react';
import { Node, Connection, Button } from '../Visuals';
import { RefreshCw, CheckCircle, XCircle } from 'lucide-react';

export const CacheAside = () => {
  const [cacheData, setCacheData] = useState<string | null>(null);
  const [step, setStep] = useState<number>(0); // 0: Idle, 1: App->Cache, 2: Miss/Hit, 3: App->DB, 4: DB->App, 5: App->Cache(Put)
  const [isAnimating, setIsAnimating] = useState(false);

  const handleGetData = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setStep(1); // Request to cache

    setTimeout(() => {
      if (cacheData) {
        setStep(2); // Hit
        setTimeout(() => { setStep(0); setIsAnimating(false); }, 1000);
      } else {
        setStep(2); // Miss
        setTimeout(() => {
          setStep(3); // Request DB
          setTimeout(() => {
            setStep(4); // DB Returns
            setTimeout(() => {
              setStep(5); // Update Cache
              setCacheData("User: John Doe");
              setTimeout(() => {
                setStep(0);
                setIsAnimating(false);
              }, 1000);
            }, 1000);
          }, 1000);
        }, 1000);
      }
    }, 1000);
  };

  const clearCache = () => {
    setCacheData(null);
    setStep(0);
  };

  return (
    <div className="flex flex-col h-full w-full max-w-4xl mx-auto p-4">
      {/* Header / Info */}
      <div className="mb-8 text-center">
        <h2 className="text-2xl font-bold text-blue-400 mb-2">Cache-Aside (Lazy Loading)</h2>
        <p className="text-slate-400 text-sm max-w-2xl mx-auto">
          The application coordinates the data flow. It checks the cache first. If empty (Miss), it queries the DB and populates the cache.
        </p>
      </div>

      {/* Diagram */}
      <div className="flex-1 flex flex-col md:flex-row items-center justify-center gap-4 relative min-h-[300px]">
        
        {/* Left: Cache */}
        <Node 
          label="Cache" 
          type="cache" 
          status={step === 1 ? 'active' : step === 2 && !cacheData ? 'error' : step === 2 && cacheData ? 'success' : step === 5 ? 'active' : cacheData ? 'success' : 'idle'}
          content={cacheData || "Empty"}
          subLabel={step === 2 && !cacheData ? "MISS" : step === 2 && cacheData ? "HIT" : ""}
        />

        {/* Connections Left (App <-> Cache) */}
        <div className="flex flex-col gap-12">
           {/* Top line for Read request */}
           <div className={`h-1 w-16 md:w-32 transition-colors duration-300 relative ${step === 1 ? 'bg-blue-500' : 'bg-slate-700'}`}>
              {step === 1 && <div className="absolute -top-3 w-2 h-2 bg-white rounded-full animate-ping left-1/2" />}
           </div>
           {/* Bottom line for Write back */}
           <div className={`h-1 w-16 md:w-32 transition-colors duration-300 relative ${step === 5 ? 'bg-orange-500' : 'bg-slate-700'}`}>
              {step === 5 && <div className="absolute -top-3 w-2 h-2 bg-orange-200 rounded-full animate-ping left-1/2" />}
           </div>
        </div>

        {/* Center: App */}
        <div className="flex flex-col items-center gap-2">
          <Node 
            label="Application" 
            type="app" 
            status={step !== 0 ? 'active' : 'idle'}
          />
          <div className="flex gap-2 mt-4">
            <Button onClick={handleGetData} disabled={isAnimating}>
              {isAnimating ? 'Processing...' : 'Get User Data'}
            </Button>
            <Button variant="ghost" onClick={clearCache} disabled={isAnimating}>
              <RefreshCw size={16} />
            </Button>
          </div>
        </div>

        {/* Connections Right (App <-> DB) */}
        <div className="flex items-center">
           <Connection active={step === 3 || step === 4} color={step === 3 ? 'blue' : 'green'} />
        </div>

        {/* Right: DB */}
        <Node 
          label="Database" 
          type="db" 
          status={step === 3 || step === 4 ? 'active' : 'idle'}
          content="User: John Doe"
        />

      </div>

      {/* Legend / Steps */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-slate-500 border-t border-slate-800 pt-4">
        <div className={`p-2 rounded ${step === 1 ? 'bg-blue-900/20 text-blue-300' : ''}`}>1. App checks Cache</div>
        <div className={`p-2 rounded ${step === 3 ? 'bg-blue-900/20 text-blue-300' : ''}`}>2. If Miss: App queries DB</div>
        <div className={`p-2 rounded ${step === 5 ? 'bg-orange-900/20 text-orange-300' : ''}`}>3. App updates Cache</div>
      </div>
    </div>
  );
};
