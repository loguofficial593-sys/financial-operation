import React from 'react';
import { Settings, Shield, Bell, Network } from 'lucide-react';

export function SettingsView() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-white tracking-tight">Settings</h1>
          <p className="text-slate-400 text-sm mt-1">Configure global application and model parameters.</p>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-[#0f172a] border border-slate-800 rounded-2xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.12)]">
           <div className="flex items-center gap-3 mb-6">
             <Shield className="text-emerald-400 w-5 h-5" />
             <h3 className="text-lg font-medium text-white">Detection Thresholds</h3>
           </div>
           
           <div className="space-y-6">
             <div>
               <div className="flex justify-between text-sm mb-2">
                 <span className="text-slate-300">Auto-Block Risk Threshold</span>
                 <span className="text-emerald-400 font-medium">90%</span>
               </div>
               <div className="w-full bg-slate-900 border border-slate-800 rounded-full h-2 overflow-hidden">
                 <div className="bg-emerald-500 h-2 rounded-full shadow-[0_0_10px_rgba(16,185,129,0.5)]" style={{ width: '90%' }}></div>
               </div>
               <p className="text-xs text-slate-500 mt-2">Transactions above this probability will be instantly blocked.</p>
             </div>

             <div>
               <div className="flex justify-between text-sm mb-2">
                 <span className="text-slate-300">Manual Review Threshold</span>
                 <span className="text-amber-400 font-medium">50%</span>
               </div>
               <div className="w-full bg-slate-900 border border-slate-800 rounded-full h-2 overflow-hidden">
                 <div className="bg-amber-500 h-2 rounded-full shadow-[0_0_10px_rgba(245,158,11,0.5)]" style={{ width: '50%' }}></div>
               </div>
             </div>
           </div>
        </div>

        <div className="bg-[#0f172a] border border-slate-800 rounded-2xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.12)]">
           <div className="flex items-center gap-3 mb-6">
             <Bell className="text-emerald-400 w-5 h-5" />
             <h3 className="text-lg font-medium text-white">Alert Preferences</h3>
           </div>
           
           <div className="space-y-4">
             <label className="flex items-center justify-between p-3 border border-slate-800 rounded-lg bg-slate-900 cursor-pointer hover:border-emerald-500/30 hover:bg-slate-800 transition-colors">
               <span className="text-sm text-slate-200">Email Alerts for Blocked TXNs</span>
               <input type="checkbox" className="accent-emerald-500" defaultChecked />
             </label>
             <label className="flex items-center justify-between p-3 border border-slate-800 rounded-lg bg-slate-900 cursor-pointer hover:border-emerald-500/30 hover:bg-slate-800 transition-colors">
               <span className="text-sm text-slate-200">SMS Alerts for Priority Incidents</span>
               <input type="checkbox" className="accent-emerald-500" />
             </label>
             <label className="flex items-center justify-between p-3 border border-slate-800 rounded-lg bg-slate-900 cursor-pointer hover:border-emerald-500/30 hover:bg-slate-800 transition-colors">
               <span className="text-sm text-slate-200">Daily Digest Report</span>
               <input type="checkbox" className="accent-emerald-500" defaultChecked />
             </label>
           </div>
        </div>
      </div>
    </div>
  );
}
