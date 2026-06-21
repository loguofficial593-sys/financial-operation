import React from 'react';
import { recentTransactions } from '../data';
import { ShieldAlert, ShieldCheck, AlertCircle } from 'lucide-react';

export function FraudTable() {
  return (
    <div className="bg-[#0f172a] border border-slate-800 rounded-2xl p-6 overflow-hidden flex flex-col h-full shadow-[0_8px_30px_rgb(0,0,0,0.12)]">
       <div className="mb-6 flex justify-between items-center">
         <div>
            <h3 className="text-lg font-medium text-white">Live Monitoring Stream</h3>
            <p className="text-sm text-slate-400">Real-time fraud inference logs</p>
         </div>
       </div>

       <div className="overflow-x-auto flex-1">
        <table className="w-full text-sm text-left">
          <thead className="text-xs text-slate-400 uppercase bg-slate-900 border-b border-slate-800">
            <tr>
              <th className="px-4 py-3 font-medium">Transaction ID</th>
              <th className="px-4 py-3 font-medium">Entity & Context</th>
              <th className="px-4 py-3 font-medium text-right">Amount</th>
              <th className="px-4 py-3 font-medium text-center">Risk Score</th>
              <th className="px-4 py-3 font-medium">Decision</th>
            </tr>
          </thead>
          <tbody>
            {recentTransactions.map((txn) => (
              <tr key={txn.id} className="border-b border-slate-800 hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-4 font-mono text-xs text-slate-500">{txn.id}</td>
                <td className="px-4 py-4">
                  <div className="font-medium text-slate-200">{txn.customer}</div>
                  <div className="text-xs text-slate-500">{txn.type} &bull; {txn.location}</div>
                </td>
                <td className="px-4 py-4 text-right font-medium text-slate-200">
                  ₹{txn.amount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </td>
                <td className="px-4 py-4">
                   <div className="flex justify-center">
                     <div className={`px-2.5 py-1 rounded-md text-xs font-semibold flex items-center gap-1.5 ${
                       txn.riskScore > 90 ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20' :
                       txn.riskScore > 50 ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' :
                       'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                     }`}>
                       {txn.riskScore.toFixed(1)}%
                     </div>
                   </div>
                </td>
                <td className="px-4 py-4">
                  <div className="flex items-center gap-2">
                    {txn.status === 'Blocked' && <ShieldAlert className="w-4 h-4 text-rose-400" />}
                    {txn.status === 'Review' && <AlertCircle className="w-4 h-4 text-amber-400" />}
                    {txn.status === 'Approved' && <ShieldCheck className="w-4 h-4 text-emerald-400" />}
                    <span className={`font-medium ${
                      txn.status === 'Blocked' ? 'text-rose-400' :
                      txn.status === 'Review' ? 'text-amber-400' :
                      'text-emerald-400'
                    }`}>
                      {txn.status}
                    </span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
       </div>
    </div>
  );
}
