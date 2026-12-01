import React from 'react';
import { Link } from 'react-router-dom';
import { getIposByStatus } from '../constants/ipoData';
import { getListingMetrics } from '../constants/ipoHelpers';
import StatusBadge from './StatusBadge';

const RecentlyListedIpos = () => {
  const listedIpos = getIposByStatus('listed');

  return (
    <section id="recently-listed" className="section-block">
      <div className="section-header">
        <h2>Recently Listed IPOs</h2>
        <p className="section-desc">
          Companies that recently debuted on the exchanges with dummy listing data.
        </p>
      </div>

      <div className="table-wrap">
        <table className="ipo-table">
          <thead>
            <tr>
              <th>Company Name</th>
              <th>Board</th>
              <th>Listing Date</th>
              <th>Issue Size</th>
              <th>Total Sub.</th>
              <th>Issue Price</th>
              <th>Listing Price</th>
              <th>Listing Gain / Loss</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {listedIpos.map((ipo) => {
              const metrics = getListingMetrics(ipo);
              const isGain = metrics.diff >= 0;
              return (
                <tr key={ipo.id}>
                  <td>
                    <Link to={`/ipo/${ipo.slug}`} className="company-link">
                      {ipo.companyName}
                    </Link>
                    <div className="cell-sub">{ipo.sector}</div>
                  </td>
                  <td>{ipo.board}</td>
                  <td>{ipo.listingDate}</td>
                  <td>{ipo.issueSize}</td>
                  <td>{ipo.subscription.total}x</td>
                  <td>₹{ipo.issuePrice}</td>
                  <td>
                    <strong>₹{ipo.listingPrice}</strong>
                  </td>
                  <td className={isGain ? 'text-gain' : 'text-loss'}>
                    {isGain ? `+₹${metrics.diff}` : `-₹${Math.abs(metrics.diff)}`} (
                    {isGain ? `+${metrics.percent}%` : `${metrics.percent}%`})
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

export default RecentlyListedIpos;
