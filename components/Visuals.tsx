import React from 'react';
import { Database, Cpu, Smartphone, Server } from 'lucide-react';

interface NodeProps {
  label: string;
  type: 'app' | 'cache' | 'db';
  status?: 'idle' | 'active' | 'success' | 'error' | 'disabled';
  content?: string | React.ReactNode;
  subLabel?: string;
  className?: string;
}

export const Node: React.FC<NodeProps> = ({ label, type, status = 'idle', content, subLabel, className = '' }) => {
  let bgColor = 'bg-slate-800';
  let borderColor = 'border-slate-600';
  let iconColor = 'text-slate-400';
  let glow = '';

  if (status === 'active') {
    borderColor = 'border-blue-500';
    iconColor = 'text-blue-400';
    glow = 'shadow-[0_0_15px_rgba(59,130,246,0.5)]';
  } else if (status === 'success') {
    borderColor = 'border-emerald-500';
    iconColor = 'text-emerald-400';
    glow = 'shadow-[0_0_15px_rgba(16,185,129,0.6)]';
  } else if (status === 'error') {
    borderColor = 'border-rose-500';
    iconColor = 'text-rose-400';
    glow = 'animate-shake shadow-[0_0_15px_rgba(244,63,94,0.6)]';
  } else if (status === 'disabled') {
    bgColor = 'bg-slate-900';
    borderColor = 'border-slate-800';
    iconColor = 'text-slate-700';
  }

  const Icon = type === 'app' ? Smartphone : type === 'cache' ? Cpu : Database;

  return (
    <div className={`relative flex flex-col items-center z-10 transition-all duration-300 ${className}`}>
      <div 
        className={`
          flex flex-col items-center justify-center 
          w-24 h-24 md:w-32 md:h-32 rounded-xl border-2 
          ${bgColor} ${borderColor} ${glow}
          transition-all duration-300
        `}
      >
        <Icon size={32} className={`${iconColor} mb-2`} />
        <span className="text-xs font-bold text-slate-300 uppercase tracking-wider">{label}</span>
        {content && <div className="mt-1 text-xs text-center px-1 truncate w-full opacity-80">{content}</div>}
      </div>
      {subLabel && <div className="absolute -bottom-6 text-xs text-slate-500 font-mono">{subLabel}</div>}
    </div>
  );
};

interface ConnectionProps {
  active?: boolean;
  color?: 'blue' | 'orange' | 'green'; // Read, Write, Success
  vertical?: boolean;
  label?: string;
}

export const Connection: React.FC<ConnectionProps> = ({ active, color = 'blue', vertical = false, label }) => {
  const colorClass = color === 'blue' ? 'bg-blue-500' : color === 'orange' ? 'bg-orange-500' : 'bg-emerald-500';
  
  return (
    <div className={`flex items-center justify-center relative ${vertical ? 'h-24 w-1' : 'w-16 md:w-32 h-1'}`}>
      {/* Line */}
      <div className={`absolute inset-0 bg-slate-700 rounded-full`} />
      
      {/* Active Pulse */}
      {active && (
        <div className={`absolute inset-0 ${colorClass} animate-pulse rounded-full shadow-[0_0_10px_currentColor] opacity-80`} />
      )}

      {/* Moving Packet (Only if active) */}
      {active && (
        <div className={`absolute w-3 h-3 bg-white rounded-full shadow-lg z-20 animate-ping`} style={{ left: '50%', top: '50%', transform: 'translate(-50%, -50%)' }} />
      )}

      {label && (
        <span className="absolute -top-6 text-[10px] uppercase tracking-widest text-slate-500 whitespace-nowrap bg-slate-950 px-1">
          {label}
        </span>
      )}
    </div>
  );
};

export const Button: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'danger' | 'ghost' }> = ({ 
  children, variant = 'primary', className = '', ...props 
}) => {
  const baseStyle = "px-4 py-2 rounded-lg font-medium transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed text-sm flex items-center gap-2";
  const variants = {
    primary: "bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-900/50",
    danger: "bg-rose-600 hover:bg-rose-500 text-white shadow-lg shadow-rose-900/50",
    ghost: "bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700"
  };

  return (
    <button className={`${baseStyle} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};
