import React from 'react';
import clsx from 'clsx';
import { TrendingUp, TrendingDown } from 'lucide-react';

export default function StatCard({
  title,
  value,
  subtitle,
  icon: Icon,
  trend,
  trendValue,
  color = 'blue',
  className = '',
}) {
  const colorMap = {
    blue: { chip: 'bg-brand-100 text-brand-700', bar: 'bg-brand-500' },
    emerald: { chip: 'bg-emerald-100 text-emerald-700', bar: 'bg-emerald-500' },
    amber: { chip: 'bg-amber-100 text-amber-800', bar: 'bg-amber-400' },
    purple: { chip: 'bg-violet-100 text-violet-700', bar: 'bg-violet-500' },
  };

  const selected = colorMap[color] || colorMap.blue;

  return (
    <div
      className={clsx(
        'relative bg-white rounded-2xl border border-gray-200 p-5 shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-lift overflow-hidden',
        className
      )}
    >
      <span className={clsx('absolute left-0 top-5 bottom-5 w-1 rounded-r-full', selected.bar)} />
      <div className="flex items-center justify-between pl-2">
        <span className="text-[11px] font-bold text-gray-500 uppercase tracking-widest">{title}</span>
        {Icon && (
          <div className={clsx('w-9 h-9 rounded-xl flex items-center justify-center', selected.chip)}>
            <Icon className="w-[18px] h-[18px]" />
          </div>
        )}
      </div>

      <div className="mt-3 pl-2 flex items-baseline gap-2">
        <span className="text-3xl font-extrabold text-gray-900 tracking-tight font-display">{value}</span>
        {trendValue && (
          <span
            className={clsx(
              'inline-flex items-center text-xs font-semibold',
              trend === 'up' ? 'text-emerald-600' : 'text-rose-600'
            )}
          >
            {trend === 'up' ? (
              <TrendingUp className="w-3.5 h-3.5 mr-0.5" />
            ) : (
              <TrendingDown className="w-3.5 h-3.5 mr-0.5" />
            )}
            {trendValue}
          </span>
        )}
      </div>

      {subtitle && <p className="mt-1 pl-2 text-xs text-gray-500">{subtitle}</p>}
    </div>
  );
}
