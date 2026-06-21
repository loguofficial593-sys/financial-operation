import React from 'react';
import { Activity } from 'lucide-react';
import { FraudTable } from '../components/FraudTable';

export function LiveStreamsView() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-white tracking-tight">Live Streams</h1>
          <p className="text-slate-400 text-sm mt-1">Real-time ingestion and inference monitoring.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/20 rounded-full flex items-center gap-2">
            <Activity className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
            <span className="text-xs font-medium text-emerald-400">Stream Connected</span>
          </div>
        </div>
      </header>

      <div className="flex-1 min-h-[600px]">
        <FraudTable />
      </div>
    </div>
  );
}
