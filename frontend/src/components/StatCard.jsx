import React from 'react';

const StatCard = ({ title, value, icon: Icon, trend, trendValue, isCurrency = false }) => {
  const formattedValue = isCurrency 
    ? new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(value || 0)
    : value;

  const isPositive = trend === 'up';
  const isNegative = trend === 'down';

  return (
    <div className="glass-panel p-6 flex flex-col gap-4">
      <div className="flex justify-between items-center">
        <h3 className="text-sm font-semibold text-slate-400 tracking-wide">{title}</h3>
        <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center text-white">
          <Icon size={20} />
        </div>
      </div>
      
      <div>
        <div className="text-3xl font-display font-extrabold text-white tracking-tight mb-2">
          {formattedValue}
        </div>
        
        {trend && (
          <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold ${
            isPositive ? 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-500' :
            isNegative ? 'bg-rose-500/10 border border-rose-500/20 text-rose-500' :
            'bg-white/5 border border-white/10 text-slate-400'
          }`}>
            <span>{isPositive ? '▲' : isNegative ? '▼' : '−'}</span>
            <span>{trendValue}</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default StatCard;
