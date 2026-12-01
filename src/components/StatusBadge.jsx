import React from 'react';
import { STATUS_LABELS } from '../constants/siteConfig';

const STATUS_STYLES = {
  open: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  upcoming: 'bg-blue-50 text-blue-700 border-blue-200',
  closed: 'bg-amber-50 text-amber-800 border-amber-200',
  listed: 'bg-slate-100 text-slate-700 border-slate-200',
};

const StatusBadge = ({ status }) => {
  return (
    <span
      className={`inline-block px-2 py-0.5 text-[11px] font-semibold rounded border ${
        STATUS_STYLES[status] || 'bg-slate-100 text-slate-700 border-slate-200'
      }`}
    >
      {STATUS_LABELS[status] || status}
    </span>
  );
};

export default StatusBadge;
