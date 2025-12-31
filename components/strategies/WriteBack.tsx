import React, { useState, useEffect, useRef } from 'react';
import { Node, Connection, Button } from '../Visuals';
import { Zap, AlertTriangle, PowerOff } from 'lucide-react';

export const WriteBack = () => {
  const [dirty, setDirty] = useState(false);
  const [dbData, setDbData] = useState<string>("Old Value");
  const [cacheData, setCacheData] = useState<string>("Old Value");
  const [syncTimer, setSyncTimer] = useState<number | null>(null);
  const [crashed, setCrashed] = useState(false);
  const [message, setMessage] = useState("");
  
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleFastWrite = () => {
    if (crashed) reset();
    
    // Instant Write to Cache
    setCacheData("New Value");
    setDirty(true);
    setMessage("Written to Cache! (5ms)");
    
    // Start delayed sync
    setSyncTimer(3);
  };

  // Timer Effect
  useEffect(() => {
    if (syncTimer === null) return;

    if (syncTimer > 0) {
      timeoutRef.current = setTimeout(() => setSyncTimer(syncTimer - 1), 1000);
    } else {
      // Sync Complete
      setDbData("New Value");
      setDirty(false);
      setMessage("Synced to DB successfully.");
      setSyncTimer(null);
    }

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [syncTimer]);

  const handleCrash = () => {
    setCrashed(true);
    setCacheData(""); // Lost
    setDirty(false);
    setSyncTimer(null);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);

    if (dirty) {
      setMessage("CRITICAL ERROR: Data loss! Cache died before DB sync.");
    } else {
      setMessage("System crash. No data lost (Cache was clean).");
    }
  };

  const reset = () => {
    setCrashed(false);
    setCacheData("Old Value");
    setDbData("Old Value");
    setDirty(false);
    setSyncTimer(null);
    setMessage("");
  };

  return (
    <div className="flex flex-col h-full w-full max-w-4xl mx-auto p-4">
      <div className="mb-6 text-center">
        <h2 className="text-2xl font-bold text-blue-400 mb-2">Write-Back (Write-Behind)</h2>
        <p className="text-slate-400 text-sm max-w-2xl mx-auto">
          Application writes to Cache, which confirms instantly. Cache updates DB asynchronously. Highest performance, but risks data loss on crash.
        </p>
      </div>

      <div className="flex justify-center gap-4 mb-8">
        <Button onClick={handleFastWrite} disabled={crashed || dirty} variant="primary">
          <Zap size={16} /> Fast Write
        </Button>
        <Button onClick={handleCrash} disabled={crashed} variant="danger">
          <PowerOff size={16} /> Simulate Power Failure
        </Button>
        <Button onClick={reset} variant="ghost" disabled={!crashed}>
          Reset
        </Button>
      </div>

      <div className="bg-slate-900 rounded p-2 text-center text-sm font-mono min-h-[40px] mb-8 text-yellow-400 border border-slate-800">
        {message}
      </div>

      <div className="flex flex-col md:flex-row items-center justify-center gap-4 relative min-h-[300px]">
        
        {/* App */}
        <Node label="App" type="app" status={dirty ? 'active' : 'idle'} />

        <Connection active={dirty} color="orange" />

        {/* Cache */}
        <div className="relative">
          <Node 
            label="Cache" 
            type="cache" 
            status={crashed ? 'disabled' : dirty ? 'active' : 'idle'}
            content={crashed ? "DEAD" : cacheData}
            className={crashed ? "opacity-50 grayscale" : ""}
          />
          {dirty && !crashed && (
            <div className="absolute -top-4 -right-4 bg-orange-600 text-white text-xs font-bold px-2 py-1 rounded-full animate-bounce shadow-lg">
              DIRTY
            </div>
          )}
          {syncTimer !== null && !crashed && (
             <div className="absolute -bottom-8 left-0 right-0 text-center text-xs text-orange-400 font-mono">
               Sync: {syncTimer}s
             </div>
          )}
        </div>

        {/* Sync Line */}
        <div className="w-16 md:w-32 h-1 bg-slate-700 relative flex items-center">
           {syncTimer === 0 && !crashed && (
              <div className="absolute inset-0 bg-green-500 animate-pulse" />
           )}
           {syncTimer !== null && syncTimer > 0 && !crashed && (
               <div className="absolute h-2 w-2 bg-orange-500 rounded-full animate-ping left-0" style={{ animationDuration: '3s' }}/>
           )}
        </div>

        {/* DB */}
        <Node 
          label="Database" 
          type="db" 
          status={syncTimer === 0 ? 'success' : 'idle'} 
          content={dbData}
          subLabel={dbData !== cacheData && !crashed ? "STALE DATA" : ""}
        />

      </div>
    </div>
  );
};