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
    <section id="overview" className="mb-8">
      <div className="mb-3">
        <h2 className="text-lg font-bold text-slate-900">IPO Market Overview</h2>
        <p className="text-xs text-slate-500">
          Summary of active, upcoming, closed, and recently listed dummy IPO issues.
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {cards.map((card) => (
          <div
            key={card.label}
            className="bg-white border border-slate-200 rounded-md px-3.5 py-3"
          >
            <div className="text-xs text-slate-500 mb-1">{card.label}</div>
            <div className="text-xl font-bold text-slate-900 mb-0.5">{card.value}</div>
            <div className="text-[11px] text-slate-600">{card.sub}</div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default MarketOverview;
