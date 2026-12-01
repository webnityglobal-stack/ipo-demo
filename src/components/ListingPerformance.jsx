import React from 'react';
import { Link } from 'react-router-dom';
import { getIposByStatus } from '../constants/ipoData';
import { getListingMetrics } from '../constants/ipoHelpers';

const ListingPerformance = () => {
  const listedIpos = getIposByStatus('listed');
  const gainers = listedIpos.filter((i) => getListingMetrics(i).diff >= 0).length;
  const losers = listedIpos.length - gainers;

  return (
    <section id="listing-performance" className="mb-8">
      <div className="mb-3">
        <h2 className="text-lg font-bold text-slate-900">IPO Listing Performance</h2>
        <p className="text-xs text-slate-500">
          Issue price vs. listing price comparison and listing day gain/loss ({gainers} positive,{' '}
          {losers} negative).
        </p>
      </div>

      <div className="overflow-x-auto bg-white border border-slate-200 rounded-md">
        <table className="w-full text-left border-collapse text-xs sm:text-sm">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-slate-600 text-xs">
              <th className="py-2.5 px-3 font-semibold">Company Name</th>
              <th className="py-2.5 px-3 font-semibold whitespace-nowrap">Listing Date</th>
              <th className="py-2.5 px-3 font-semibold whitespace-nowrap">Subscription</th>
              <th className="py-2.5 px-3 font-semibold whitespace-nowrap">Issue Price</th>
              <th className="py-2.5 px-3 font-semibold whitespace-nowrap">Listing Price</th>
              <th className="py-2.5 px-3 font-semibold whitespace-nowrap">Gain / Loss (₹)</th>
              <th className="py-2.5 px-3 font-semibold whitespace-nowrap">Gain / Loss (%)</th>
              <th className="py-2.5 px-3 font-semibold whitespace-nowrap">Outcome</th>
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
                    <div className="text-[11px] text-slate-500 mt-0.5">
                      {ipo.board} · {ipo.issueSize}
                    </div>
                  </td>
                  <td className="py-2.5 px-3 whitespace-nowrap text-slate-700">
                    {ipo.listingDate}
                  </td>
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
                    {isGain ? `+₹${metrics.diff}` : `-₹${Math.abs(metrics.diff)}`}
                  </td>
                  <td
                    className={`py-2.5 px-3 whitespace-nowrap font-semibold ${
                      isGain ? 'text-emerald-700' : 'text-red-700'
                    }`}
                  >
                    {isGain ? `+${metrics.percent}%` : `${metrics.percent}%`}
                  </td>
                  <td className="py-2.5 px-3 whitespace-nowrap">
                    <span
                      className={`inline-block px-2 py-0.5 text-[11px] font-semibold rounded border ${
                        isGain
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                          : 'bg-red-50 text-red-700 border-red-200'
                      }`}
                    >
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
