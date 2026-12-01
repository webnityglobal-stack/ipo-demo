import React from 'react';
import { Link } from 'react-router-dom';
import { getIposByStatus } from '../constants/ipoData';
import { getListingMetrics } from '../constants/ipoHelpers';
import StatusBadge from './StatusBadge';

const RecentlyListedIpos = () => {
  const listedIpos = getIposByStatus('listed');

  return (
    <section id="recently-listed" className="mb-8">
      <div className="mb-3">
        <h2 className="text-lg font-bold text-slate-900">Recently Listed IPOs</h2>
        <p className="text-xs text-slate-500">
          Companies that recently debuted on the exchanges with dummy listing data.
        </p>
      </div>

      <div className="overflow-x-auto bg-white border border-slate-200 rounded-md">
        <table className="w-full text-left border-collapse text-xs sm:text-sm">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-slate-600 text-xs">
              <th className="py-2.5 px-3 font-semibold">Company Name</th>
              <th className="py-2.5 px-3 font-semibold whitespace-nowrap">Board</th>
              <th className="py-2.5 px-3 font-semibold whitespace-nowrap">Listing Date</th>
              <th className="py-2.5 px-3 font-semibold whitespace-nowrap">Issue Size</th>
              <th className="py-2.5 px-3 font-semibold whitespace-nowrap">Total Sub.</th>
              <th className="py-2.5 px-3 font-semibold whitespace-nowrap">Issue Price</th>
              <th className="py-2.5 px-3 font-semibold whitespace-nowrap">Listing Price</th>
              <th className="py-2.5 px-3 font-semibold whitespace-nowrap">Listing Gain / Loss</th>
              <th className="py-2.5 px-3 font-semibold whitespace-nowrap">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {listedIpos.map((ipo) => {
              const metrics = getListingMetrics(ipo);
              const isGain = metrics.diff >= 0;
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
                  <td className="py-2.5 px-3 whitespace-nowrap text-slate-700">
                    {ipo.listingDate}
                  </td>
                  <td className="py-2.5 px-3 whitespace-nowrap text-slate-700">{ipo.issueSize}</td>
                  <td className="py-2.5 px-3 whitespace-nowrap text-slate-700">
                    {ipo.subscription.total}x
                  </td>
                  <td className="py-2.5 px-3 whitespace-nowrap text-slate-700">
                    ₹{ipo.issuePrice}
                  </td>
                  <td className="py-2.5 px-3 whitespace-nowrap font-semibold text-slate-900">
                    ₹{ipo.listingPrice}
                  </td>
                  <td
                    className={`py-2.5 px-3 whitespace-nowrap font-semibold ${
                      isGain ? 'text-emerald-700' : 'text-red-700'
                    }`}
                  >
                    {isGain ? `+₹${metrics.diff}` : `-₹${Math.abs(metrics.diff)}`} (
                    {isGain ? `+${metrics.percent}%` : `${metrics.percent}%`})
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

export default RecentlyListedIpos;
