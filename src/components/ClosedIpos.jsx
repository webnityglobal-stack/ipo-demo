import React from 'react';
import { Link } from 'react-router-dom';
import { getIposByStatus } from '../constants/ipoData';
import { formatPriceBand, getGmpMetrics } from '../constants/ipoHelpers';
import StatusBadge from './StatusBadge';

const ClosedIpos = () => {
  const closedIpos = getIposByStatus('closed');

  return (
    <section id="closed-ipos" className="section-block">
      <div className="section-header">
        <h2>Closed IPOs</h2>
        <p className="section-desc">
          IPOs whose subscription window has closed and are awaiting allotment or listing.
        </p>
      </div>

      <div className="table-wrap">
        <table className="ipo-table">
          <thead>
            <tr>
              <th>Company Name</th>
              <th>Board</th>
              <th>Close Date</th>
              <th>Allotment Date</th>
              <th>Listing Date</th>
              <th>Price Band</th>
              <th>Final Subscription</th>
              <th>GMP</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {closedIpos.map((ipo) => {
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
                  <td>{ipo.closeDate}</td>
                  <td>{ipo.allotmentDate}</td>
                  <td>{ipo.listingDate}</td>
                  <td>{formatPriceBand(ipo)}</td>
                  <td>
                    <strong>{ipo.subscription.total}x</strong>
                    <div className="cell-sub">
                      QIB {ipo.subscription.qib}x · RII {ipo.subscription.retail}x
                    </div>
                  </td>
                  <td className={ipo.gmp >= 0 ? 'text-gain' : 'text-loss'}>
                    {ipo.gmp >= 0 ? `+₹${ipo.gmp}` : `-₹${Math.abs(ipo.gmp)}`} (
                    {gmpPercent >= 0 ? `+${gmpPercent}%` : `${gmpPercent}%`})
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

export default ClosedIpos;
