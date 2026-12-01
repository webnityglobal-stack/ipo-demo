import React from 'react';
import { Link } from 'react-router-dom';
import { getIposByStatus } from '../constants/ipoData';
import { formatMinInvestment, formatPriceBand, getGmpMetrics } from '../constants/ipoHelpers';
import StatusBadge from './StatusBadge';

const UpcomingIpos = () => {
  const upcomingIpos = getIposByStatus('upcoming');

  return (
    <section id="upcoming-ipos" className="mb-8">
      <div className="mb-3">
        <h2 className="text-lg font-bold text-slate-900">Upcoming IPOs</h2>
        <p className="text-xs text-slate-500">
          Companies scheduled to open for public subscription soon.
        </p>
      </div>

      <div className="overflow-x-auto bg-white border border-slate-200 rounded-md">
        <table className="w-full text-left border-collapse text-xs sm:text-sm">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-slate-600 text-xs">
              <th className="py-2.5 px-3 font-semibold">Company Name</th>
              <th className="py-2.5 px-3 font-semibold whitespace-nowrap">Board</th>
              <th className="py-2.5 px-3 font-semibold whitespace-nowrap">Open Date</th>
              <th className="py-2.5 px-3 font-semibold whitespace-nowrap">Close Date</th>
              <th className="py-2.5 px-3 font-semibold whitespace-nowrap">Price Band</th>
              <th className="py-2.5 px-3 font-semibold whitespace-nowrap">Lot Size (Min Inv.)</th>
              <th className="py-2.5 px-3 font-semibold whitespace-nowrap">Issue Size</th>
              <th className="py-2.5 px-3 font-semibold whitespace-nowrap">Expected GMP</th>
              <th className="py-2.5 px-3 font-semibold whitespace-nowrap">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {upcomingIpos.map((ipo) => {
              const { gmpPercent } = getGmpMetrics(ipo);
              return (
                <tr key={ipo.id}>
                  <td className="py-2.5 px-3 min-w-[210px]">
                    <Link
                      to={`/ipo/${ipo.slug}`}
                      className="font-semibold text-blue-700 hover:underline"
                    >
                      {ipo.companyName}
                    </Link>
                    <div className="text-[11px] text-slate-500 mt-0.5">{ipo.sector}</div>
                  </td>
                  <td className="py-2.5 px-3 whitespace-nowrap text-slate-700">{ipo.board}</td>
                  <td className="py-2.5 px-3 whitespace-nowrap text-slate-700">{ipo.openDate}</td>
                  <td className="py-2.5 px-3 whitespace-nowrap text-slate-700">{ipo.closeDate}</td>
                  <td className="py-2.5 px-3 whitespace-nowrap text-slate-700">
                    {formatPriceBand(ipo)}
                  </td>
                  <td className="py-2.5 px-3 whitespace-nowrap text-slate-700">
                    {ipo.lotSize} ({formatMinInvestment(ipo)})
                  </td>
                  <td className="py-2.5 px-3 whitespace-nowrap text-slate-700">{ipo.issueSize}</td>
                  <td
                    className={`py-2.5 px-3 whitespace-nowrap font-semibold ${
                      ipo.gmp >= 0 ? 'text-emerald-700' : 'text-red-700'
                    }`}
                  >
                    {ipo.gmp >= 0 ? `+₹${ipo.gmp}` : `-₹${Math.abs(ipo.gmp)}`} ({gmpPercent}%)
                  </td>
                  <td className="py-2.5 px-3 whitespace-nowrap">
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
