import React, { useState } from 'react';
import { Target, Zap, Activity, AlertTriangle } from 'lucide-react';
import { MetricCard } from '../components/MetricCard';
import { FraudTable } from '../components/FraudTable';
import { ModelChart } from '../components/ModelChart';

export function DashboardView() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-white tracking-tight">Financial Security Operations</h1>
          <p className="text-slate-400 text-sm mt-1">Real-time anomaly detection and risk mitigation engine.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/20 rounded-full flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
            <span className="text-xs font-medium text-emerald-400">System Online</span>
          </div>
        </div>
      </header>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard 
          title="System Accuracy" 
          value="97.9%" 
          subtext="Consensus via XGBoost Ensemble"
          icon={<Target className="w-5 h-5 text-emerald-400" />}
        />
        <MetricCard 
          title="Detection Latency" 
          value="1.9s" 
          subtext="Average end-to-end speed"
          icon={<Zap className="w-5 h-5 text-emerald-400" />}
        />
        <MetricCard 
          title="Active Streams" 
          value="415k" 
          subtext="Concurrent hourly transactions"
          icon={<Activity className="w-5 h-5 text-emerald-500" />}
        />
        <MetricCard 
          title="False Positive Rate" 
          value="< 5%" 
          subtext="Minimal user disruption"
          icon={<AlertTriangle className="w-5 h-5 text-amber-500" />}
        />
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <FraudTable />
        </div>
        <div className="lg:col-span-1">
          <ModelChart />
        </div>
      </div>
    </div>
  );
}
