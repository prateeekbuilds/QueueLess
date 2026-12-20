import React from 'react';
import { Inbox } from 'lucide-react';
import clsx from 'clsx';

export default function EmptyState({
  icon: Icon = Inbox,
  title = 'No items found',
  description = 'Get started by creating your first item.',
  action,
  className = '',
}) {
  return (
    <div
      className={clsx(
        'text-center py-12 px-6 flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-gray-300 bg-white/60',
        className
      )}
    >
      <div className="w-14 h-14 rounded-2xl bg-brand-100 text-brand-700 flex items-center justify-center mb-4 -rotate-3">
        <Icon className="w-7 h-7" />
      </div>
      <h3 className="text-lg font-bold text-gray-900">{title}</h3>
      {description && <p className="text-sm text-gray-500 mt-1 max-w-sm">{description}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
