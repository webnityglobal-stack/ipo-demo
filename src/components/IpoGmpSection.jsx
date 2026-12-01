import React from 'react';
import { Link } from 'react-router-dom';
import { IPO_LIST } from '../constants/ipoData';
import { getGmpMetrics } from '../constants/ipoHelpers';
import StatusBadge from './StatusBadge';

const IpoGmpSection = () => {
  const gmpList = IPO_LIST.filter((ipo) => ipo.status !== 'listed');

  return (
    <section id="ipo-gmp" className="section-block">
      <div className="section-header">
        <h2>IPO GMP (Grey Market Premium)</h2>
        <p className="section-desc">
          Indicative dummy Grey Market Premium and estimated listing price for active, upcoming, and closed IPOs.
        </p>
      </div>

      <div className="table-wrap">
        <table className="ipo-table">
          <thead>
            <tr>
              <th>IPO Name</th>
              <th>Status</th>
              <th>Upper Issue Price</th>
              <th>Dummy GMP (₹)</th>
              <th>Est. Listing Price</th>
              <th>Est. Gain / Loss</th>
              <th>Last Updated</th>
            </tr>
          </thead>
          <tbody>
            {gmpList.map((ipo) => {
              const { estListing, gmpPercent } = getGmpMetrics(ipo);
              const isPositive = ipo.gmp >= 0;
              return (
                <tr key={ipo.id}>
                  <td>
                    <Link to={`/ipo/${ipo.slug}`} className="company-link">
                      {ipo.companyName}
                    </Link>
                    <div className="cell-sub">
                      {ipo.board} · Lot {ipo.lotSize} shares
                    </div>
                  </td>
                  <td>
                    <StatusBadge status={ipo.status} />
                  </td>
                  <td>₹{ipo.priceMax}</td>
                  <td className={isPositive ? 'text-gain' : 'text-loss'}>
                    {isPositive ? `+₹${ipo.gmp}` : `-₹${Math.abs(ipo.gmp)}`}
                  </td>
                  <td>
                    <strong>₹{estListing}</strong>
                  </td>
                  <td className={isPositive ? 'text-gain' : 'text-loss'}>
                    {isPositive ? `+${gmpPercent}%` : `${gmpPercent}%`}
                  </td>
                  <td>{ipo.gmpUpdated}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default IpoGmpSection;
