import React from 'react';
import { AlertCircle, CheckCircle, Info, AlertTriangle, X } from 'lucide-react';
import clsx from 'clsx';

export default function Alert({
  type = 'info',
  title,
  message,
  onClose,
  className = '',
  children,
}) {
  const icons = {
    info: Info,
    success: CheckCircle,
    warning: AlertTriangle,
    error: AlertCircle,
  };

  const styles = {
    info: 'bg-brand-50 border-brand-200 text-brand-900',
    success: 'bg-emerald-50 border-emerald-200 text-emerald-900',
    warning: 'bg-amber-50 border-amber-200 text-amber-900',
    error: 'bg-rose-50 border-rose-200 text-rose-900',
  };

  const iconStyles = {
    info: 'text-brand-600',
    success: 'text-emerald-600',
    warning: 'text-amber-600',
    error: 'text-rose-600',
  };

  const IconComponent = icons[type] || icons.info;

  return (
    <div
      className={clsx(
        'rounded-xl border-2 p-4 flex items-start gap-3 text-sm',
        styles[type] || styles.info,
        className
      )}
      role="alert"
    >
      <IconComponent className={clsx('w-5 h-5 shrink-0 mt-0.5', iconStyles[type])} />
      <div className="flex-1 font-medium">
        {title && <h4 className="font-bold mb-0.5">{title}</h4>}
        <div className="font-normal">{message || children}</div>
      </div>
      {onClose && (
        <button
          onClick={onClose}
          aria-label="Dismiss"
          className="text-current opacity-60 hover:opacity-100 p-0.5 rounded transition-opacity"
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}
