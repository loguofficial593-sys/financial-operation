import React from 'react';
import { FileLock2, Clock } from 'lucide-react';

export function AuditLogsView() {
  const logs = [
    { time: '2 mins ago', action: 'System successfully parsed 14,000 batch transactions.', user: 'System' },
    { time: '15 mins ago', action: 'Flagged TXN-88291A as blocked due to Offshore matching criteria.', user: 'XGBoost Node_01' },
    { time: '1 hour ago', action: 'Model retrained with previous day false-positives.', user: 'Jane Doe' },
    { time: '2 hours ago', action: 'Node_03 latency spike up to 2.4s. Resolved automatically.', user: 'System' },
    { time: '5 hours ago', action: 'Weekly reporting generated.', user: 'System' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-white tracking-tight">Audit Logs</h1>
          <p className="text-slate-400 text-sm mt-1">Immutable record of system actions and model decisions.</p>
        </div>
      </header>

      <div className="bg-[#0f172a] border border-slate-800 rounded-2xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.12)]">
        <div className="space-y-6">
          {logs.map((log, idx) => (
            <div key={idx} className="flex gap-4 p-4 rounded-lg bg-slate-900 border border-slate-800">
              <div className="mt-1 bg-slate-800 p-2 rounded-lg text-slate-400 h-fit">
                <FileLock2 className="w-4 h-4" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-medium text-slate-200">{log.user}</span>
                  <span className="text-xs text-slate-500 flex items-center gap-1.5"><Clock className="w-3 h-3" /> {log.time}</span>
                </div>
                <p className="text-sm text-slate-400">{log.action}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
