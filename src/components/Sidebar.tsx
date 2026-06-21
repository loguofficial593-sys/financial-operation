import React from 'react';
import { LayoutDashboard, BrainCircuit, Activity, FileLock2, Settings, Shield } from 'lucide-react';

export function Sidebar({ 
  activeTab, 
  setActiveTab 
}: { 
  activeTab: string; 
  setActiveTab: (tab: string) => void 
}) {
  return (
    <aside className="w-64 bg-[#0f172a] border-r border-slate-800 flex flex-col hidden md:flex h-full relative z-20">
      <div className="p-6 flex items-center gap-3">
        <div className="bg-emerald-500/20 p-2 rounded-xl text-emerald-400 border border-emerald-500/20 shadow-[0_0_15px_rgba(16,185,129,0.2)]">
          <Shield className="w-6 h-6" />
        </div>
        <span className="font-semibold text-lg tracking-wide text-white">FraudLens.</span>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-2">
        <NavItem 
          icon={<LayoutDashboard />} 
          label="Dashboard" 
          active={activeTab === 'Dashboard'} 
          onClick={() => setActiveTab('Dashboard')} 
        />
        <NavItem 
          icon={<BrainCircuit />} 
          label="ML Models" 
          active={activeTab === 'ML Models'} 
          onClick={() => setActiveTab('ML Models')} 
        />
        <NavItem 
          icon={<Activity />} 
          label="Live Streams" 
          active={activeTab === 'Live Streams'} 
          onClick={() => setActiveTab('Live Streams')} 
        />
        <NavItem 
          icon={<FileLock2 />} 
          label="Audit Logs" 
          active={activeTab === 'Audit Logs'} 
          onClick={() => setActiveTab('Audit Logs')} 
        />
        <NavItem 
          icon={<Settings />} 
          label="Settings" 
          active={activeTab === 'Settings'} 
          onClick={() => setActiveTab('Settings')} 
        />
      </nav>
    </aside>
  );
}

function NavItem({ 
  icon, 
  label, 
  active,
  onClick
}: { 
  icon: React.ReactNode; 
  label: string; 
  active?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm transition-colors ${
        active 
          ? 'bg-slate-800/50 text-emerald-400 font-medium border border-emerald-500/20 shadow-sm' 
          : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/30'
      }`}
    >
      {React.cloneElement(icon as React.ReactElement, { className: 'w-5 h-5' })}
      {label}
    </button>
  );
}
