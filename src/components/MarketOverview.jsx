import React from 'react';
import { IPO_LIST, getIposByStatus } from '../constants/ipoData';
import { getGmpMetrics, getListingMetrics } from '../constants/ipoHelpers';

const MarketOverview = () => {
  const openIpos = getIposByStatus('open');
  const upcomingIpos = getIposByStatus('upcoming');
  const closedIpos = getIposByStatus('closed');
  const listedIpos = getIposByStatus('listed');

  const avgListingGain = (
    listedIpos.reduce((sum, ipo) => {
      const metrics = getListingMetrics(ipo);
      return sum + (metrics ? metrics.percent : 0);
    }, 0) / (listedIpos.length || 1)
  ).toFixed(2);

  const highestGmpIpo = [...IPO_LIST].sort(
    (a, b) => getGmpMetrics(b).gmpPercent - getGmpMetrics(a).gmpPercent
  )[0];

  const cards = [
    {
      label: 'Total Tracked IPOs',
      value: IPO_LIST.length,
      sub: `${IPO_LIST.filter((i) => i.board === 'Mainboard').length} Mainboard · ${
        IPO_LIST.filter((i) => i.board === 'SME').length
      } SME`,
    },
    {
      label: 'Current / Open IPOs',
      value: openIpos.length,
      sub: 'Live for subscription',
    },
    {
      label: 'Upcoming IPOs',
      value: upcomingIpos.length,
      sub: 'Scheduled to open soon',
    },
    {
      label: 'Closed IPOs',
      value: closedIpos.length,
      sub: 'Allotment / listing awaited',
    },
    {
      label: 'Recently Listed',
      value: listedIpos.length,
      sub: `Avg listing gain: ${Number(avgListingGain) >= 0 ? '+' : ''}${avgListingGain}%`,
    },
    {
      label: 'Top GMP Indicator',
      value: `+${getGmpMetrics(highestGmpIpo).gmpPercent}%`,
      sub: `${highestGmpIpo.symbol} (₹${highestGmpIpo.gmp} GMP)`,
    },
  ];

  return (
    <section id="overview" className="section-block">
      <div className="section-header">
        <h2>IPO Market Overview</h2>
        <p className="section-desc">
          Summary of active, upcoming, closed, and recently listed dummy IPO issues.
        </p>
      </div>

      <div className="overview-grid">
        {cards.map((card) => (
          <div key={card.label} className="summary-card">
            <div className="card-label">{card.label}</div>
            <div className="card-value">{card.value}</div>
            <div className="card-sub">{card.sub}</div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default MarketOverview;
