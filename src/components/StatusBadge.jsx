import React from 'react';
import { STATUS_LABELS } from '../constants/siteConfig';

const StatusBadge = ({ status }) => {
  return (
    <span className={`status-badge status-${status}`}>
      {STATUS_LABELS[status] || status}
    </span>
  );
};

export default StatusBadge;
