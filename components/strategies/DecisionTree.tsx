import React, { useState, useEffect } from 'react';
import { ToggleLeft, ToggleRight, CheckCircle2 } from 'lucide-react';

export const DecisionTree = () => {
  const [readHeavy, setReadHeavy] = useState(true);
  const [critical, setCritical] = useState(true);
  const [writeOnce, setWriteOnce] = useState(false);
  const [recommendation, setRecommendation] = useState("");

  useEffect(() => {
    if (writeOnce) {
      setRecommendation("Write-Around");
    } else if (readHeavy && critical) {
      setRecommendation("Cache-Aside (or Read-Through)");
    } else if (!critical && !readHeavy) {
      setRecommendation("Write-Back");
    } else if (critical && !readHeavy) {
        setRecommendation("Write-Through");
    } else {
        setRecommendation("Cache-Aside");
    }
  }, [readHeavy, critical, writeOnce]);

  const Toggle = ({ label, value, onChange }: { label: string, value: boolean, onChange: (v: boolean) => void }) => (
    <div className="flex items-center justify-between bg-slate-900 p-4 rounded-lg border border-slate-700 hover:border-blue-500 transition-colors cursor-pointer" onClick={() => onChange(!value)}>
      <span className="font-medium text-slate-300">{label}</span>
      <div className={`transition-colors ${value ? 'text-blue-500' : 'text-slate-600'}`}>
        {value ? <ToggleRight size={32} /> : <ToggleLeft size={32} />}
      </div>
    </div>
  );

  return (
    <div className="flex flex-col h-full w-full max-w-4xl mx-auto p-4">
       <div className="mb-8 text-center">
        <h2 className="text-2xl font-bold text-blue-400 mb-2">The Architect's Choice</h2>
        <p className="text-slate-400 text-sm">Configure your workload to see the recommended strategy.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Controls */}
        <div className="flex flex-col gap-4">
          <Toggle label="Is the workload Read-Heavy?" value={readHeavy} onChange={setReadHeavy} />
          <Toggle label="Is Data Integrity Critical?" value={critical} onChange={setCritical} />
          <Toggle label="Write Once, Read Rarely (Logs)?" value={writeOnce} onChange={setWriteOnce} />
        </div>

        {/* Result */}
        <div className="bg-slate-800 rounded-xl p-6 flex flex-col items-center justify-center border border-slate-700 shadow-2xl relative overflow-hidden">
           <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-transparent pointer-events-none" />
           
           <h3 className="text-sm uppercase tracking-widest text-slate-500 mb-4">Recommended Strategy</h3>
           <div className="text-3xl md:text-4xl font-bold text-white text-center mb-4 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
             {recommendation}
           </div>

           <div className="bg-slate-900/50 p-4 rounded-lg text-sm text-slate-300 text-center max-w-xs">
              {recommendation === 'Write-Around' && "Don't flood the cache with useless data. Write directly to DB."}
              {recommendation.includes('Cache-Aside') && "Load data on demand. Best for general purpose web apps."}
              {recommendation === 'Write-Back' && "Speed is everything. Data loss is acceptable (e.g., counters, non-critical metrics)."}
              {recommendation === 'Write-Through' && "Data must be safe. Latency on write is acceptable."}
           </div>
        </div>
      </div>
    </div>
  );
};
