import React from 'react';
import { Link } from 'react-router-dom';
import { getIposByStatus } from '../constants/ipoData';
import { formatMinInvestment, formatPriceBand, getGmpMetrics } from '../constants/ipoHelpers';
import StatusBadge from './StatusBadge';

const UpcomingIpos = () => {
  const upcomingIpos = getIposByStatus('upcoming');

  return (
    <section id="upcoming-ipos" className="section-block">
      <div className="section-header">
        <h2>Upcoming IPOs</h2>
        <p className="section-desc">
          Companies scheduled to open for public subscription soon.
        </p>
      </div>

      <div className="table-wrap">
        <table className="ipo-table">
          <thead>
            <tr>
              <th>Company Name</th>
              <th>Board</th>
              <th>Open Date</th>
              <th>Close Date</th>
              <th>Price Band</th>
              <th>Lot Size (Min Inv.)</th>
              <th>Issue Size</th>
              <th>Expected GMP</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {upcomingIpos.map((ipo) => {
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
                  <td>{ipo.openDate}</td>
                  <td>{ipo.closeDate}</td>
                  <td>{formatPriceBand(ipo)}</td>
                  <td>
                    {ipo.lotSize} ({formatMinInvestment(ipo)})
                  </td>
                  <td>{ipo.issueSize}</td>
                  <td className={ipo.gmp >= 0 ? 'text-gain' : 'text-loss'}>
                    {ipo.gmp >= 0 ? `+₹${ipo.gmp}` : `-₹${Math.abs(ipo.gmp)}`} ({gmpPercent}%)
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

export default UpcomingIpos;
