import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { modelData } from '../data';

export function ModelChart() {
  return (
    <div className="bg-[#0f172a] border border-slate-800 rounded-2xl p-6 h-[340px] flex flex-col shadow-[0_8px_30px_rgb(0,0,0,0.12)]">
      <div className="mb-6">
        <h3 className="text-lg font-medium text-white">ML Algorithm Comparison</h3>
        <p className="text-sm text-slate-400">XGBoost provides the highest accuracy threshold</p>
      </div>
      <div className="flex-1 w-full relative">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={modelData}
            layout="vertical"
            margin={{ top: 0, right: 30, left: -20, bottom: 0 }}
          >
            <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="rgba(255,255,255,0.05)" />
            <XAxis type="number" domain={[80, 100]} stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis dataKey="name" type="category" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} width={130} />
            <Tooltip 
              cursor={{fill: 'rgba(255,255,255,0.05)', opacity: 0.4}}
              contentStyle={{ backgroundColor: 'rgba(15, 23, 42, 0.9)', backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', color: '#f8fafc' }}
              itemStyle={{ color: '#10b981' }}
            />
            <Bar dataKey="accuracy" radius={[0, 4, 4, 0]} barSize={24}>
               {modelData.map((entry, index) => (
                 <Cell 
                   key={`cell-${index}`} 
                   fill={entry.name.includes('Selected') ? '#10b981' : '#334155'} 
                   opacity={entry.name.includes('Selected') ? 1 : 0.8}
                 />
               ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
