import React from 'react';
import { Link } from 'react-router-dom';
import { getIposByStatus } from '../constants/ipoData';
import { formatMinInvestment, formatPriceBand, getGmpMetrics } from '../constants/ipoHelpers';
import StatusBadge from './StatusBadge';

const OpenIpos = () => {
  const openIpos = getIposByStatus('open');

  return (
    <section id="open-ipos" className="section-block">
      <div className="section-header">
        <h2>Current / Open IPOs</h2>
        <p className="section-desc">
          IPOs currently open for subscription with live dummy bid multiples.
        </p>
      </div>

      <div className="table-wrap">
        <table className="ipo-table">
          <thead>
            <tr>
              <th>Company Name</th>
              <th>Board</th>
              <th>Open - Close</th>
              <th>Price Band</th>
              <th>Lot Size (Min Inv.)</th>
              <th>Issue Size</th>
              <th>Subscription</th>
              <th>GMP</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {openIpos.map((ipo) => {
              const { gmpPercent } = getGmpMetrics(ipo);
              return (
                <tr key={ipo.id}>
                  <td>
                    <Link to={`/ipo/${ipo.slug}`} className="company-link">
                      {ipo.companyName}
                    </Link>
                    <div className="cell-sub">{ipo.sector}</div>
                  </td>
                  <td>{ipo.board}</td>
                  <td>
                    {ipo.openDate} – {ipo.closeDate}
                  </td>
                  <td>{formatPriceBand(ipo)}</td>
                  <td>
                    {ipo.lotSize} ({formatMinInvestment(ipo)})
                  </td>
                  <td>{ipo.issueSize}</td>
                  <td>
                    <strong>{ipo.subscription.total}x</strong>
                    <div className="cell-sub">
                      QIB {ipo.subscription.qib}x · NII {ipo.subscription.nii}x · RII{' '}
                      {ipo.subscription.retail}x
                    </div>
                  </td>
                  <td className={ipo.gmp >= 0 ? 'text-gain' : 'text-loss'}>
                    +₹{ipo.gmp} (+{gmpPercent}%)
                  </td>
                  <td>
                    <StatusBadge status={ipo.status} />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default OpenIpos;
