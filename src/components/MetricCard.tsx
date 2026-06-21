import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function MetricCard({ 
  title, 
  value, 
  subtext, 
  icon,
  className
}: { 
  title: string; 
  value: string | number; 
  subtext?: string; 
  icon: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("bg-[#0f172a] border border-slate-800 hover:border-slate-700 transition-colors rounded-2xl p-5 flex flex-col relative overflow-hidden group shadow-[0_8px_30px_rgb(0,0,0,0.12)]", className)}>
      <div className="flex justify-between items-start mb-4 relative z-10">
        <h3 className="text-slate-400 text-sm font-medium group-hover:text-slate-300 transition-colors">{title}</h3>
        <div className="text-slate-500">
          {icon}
        </div>
      </div>
      <div className="relative z-10 hidden md:block flex-1"></div>
      <div className="relative z-10 mt-auto">
        <div className="text-3xl font-semibold text-white tracking-tight">{value}</div>
        {subtext && <div className="text-xs mt-2 text-slate-500">{subtext}</div>}
      </div>
    </div>
  );
}
