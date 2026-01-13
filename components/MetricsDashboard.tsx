
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { JOURNALS_DATA } from '../constants';
import { CategoryType } from '../types';

export const MetricsDashboard: React.FC = () => {
  const chartData = JOURNALS_DATA
    .sort((a, b) => b.jif - a.jif)
    .slice(0, 8);

  const colors: Record<CategoryType, string> = {
    [CategoryType.REVISION]: '#6366f1',
    [CategoryType.CLINICAL]: '#10b981',
    [CategoryType.NEURO]: '#f59e0b',
    [CategoryType.SOCIAL]: '#3b82f6'
  };

  return (
    <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm mb-12">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-slate-900 mb-2">Performance Comparata</h2>
        <p className="text-slate-500">Confronto del Journal Impact Factor (JIF) tra le riviste top di gamma.</p>
      </div>
      
      <div className="h-[350px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} layout="vertical" margin={{ left: 10, right: 30 }}>
            <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
            <XAxis type="number" hide />
            <YAxis 
              dataKey="title" 
              type="category" 
              width={140} 
              tick={{ fontSize: 11, fontWeight: 500, fill: '#64748b' }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip 
              cursor={{ fill: '#f8fafc' }}
              contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
            />
            <Bar dataKey="jif" radius={[0, 4, 4, 0]} barSize={24}>
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={colors[entry.category]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="flex flex-wrap gap-6 mt-8 pt-6 border-t border-slate-100">
        {Object.entries(colors).map(([cat, color]) => (
          <div key={cat} className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: color }} />
            <span className="text-xs font-semibold text-slate-600 uppercase tracking-wider">{cat}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
