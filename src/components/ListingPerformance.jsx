import React from 'react';
import { Link } from 'react-router-dom';
import { getIposByStatus } from '../constants/ipoData';
import { getListingMetrics } from '../constants/ipoHelpers';

const ListingPerformance = () => {
  const listedIpos = getIposByStatus('listed');
  const gainers = listedIpos.filter((i) => getListingMetrics(i).diff >= 0).length;
  const losers = listedIpos.length - gainers;

  return (
    <section id="listing-performance" className="section-block">
      <div className="section-header">
        <h2>IPO Listing Performance</h2>
        <p className="section-desc">
          Issue price vs. listing price comparison and listing day gain/loss ({gainers} positive,{' '}
          {losers} negative).
        </p>
      </div>

      <div className="table-wrap">
        <table className="ipo-table">
          <thead>
            <tr>
              <th>Company Name</th>
              <th>Listing Date</th>
              <th>Subscription</th>
              <th>Issue Price</th>
              <th>Listing Price</th>
              <th>Gain / Loss (₹)</th>
              <th>Gain / Loss (%)</th>
              <th>Outcome</th>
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
                    <div className="cell-sub">
                      {ipo.board} · {ipo.issueSize}
                    </div>
                  </td>
                  <td>{ipo.listingDate}</td>
                  <td>{ipo.subscription.total}x</td>
                  <td>₹{ipo.issuePrice}</td>
                  <td>₹{ipo.listingPrice}</td>
                  <td className={isGain ? 'text-gain' : 'text-loss'}>
                    {isGain ? `+₹${metrics.diff}` : `-₹${Math.abs(metrics.diff)}`}
                  </td>
                  <td className={isGain ? 'text-gain' : 'text-loss'}>
                    {isGain ? `+${metrics.percent}%` : `${metrics.percent}%`}
                  </td>
                  <td>
                    <span className={`outcome-tag ${isGain ? 'outcome-gain' : 'outcome-loss'}`}>
                      {isGain ? 'Listing Gain' : 'Listing Loss'}
                    </span>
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

export default ListingPerformance;
