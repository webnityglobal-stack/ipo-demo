import React from 'react';
import { Link } from 'react-router-dom';
import { IPO_LIST } from '../constants/ipoData';
import { getGmpMetrics } from '../constants/ipoHelpers';
import StatusBadge from './StatusBadge';

const IpoGmpSection = () => {
  const gmpList = IPO_LIST.filter((ipo) => ipo.status !== 'listed');

  return (
    <section id="ipo-gmp" className="mb-8">
      <div className="mb-3">
        <h2 className="text-lg font-bold text-slate-900">IPO GMP (Grey Market Premium)</h2>
        <p className="text-xs text-slate-500">
          Indicative dummy Grey Market Premium and estimated listing price for active, upcoming, and closed IPOs.
        </p>
      </div>

      <div className="overflow-x-auto bg-white border border-slate-200 rounded-md">
        <table className="w-full text-left border-collapse text-xs sm:text-sm">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-slate-600 text-xs">
              <th className="py-2.5 px-3 font-semibold">IPO Name</th>
              <th className="py-2.5 px-3 font-semibold whitespace-nowrap">Status</th>
              <th className="py-2.5 px-3 font-semibold whitespace-nowrap">Upper Issue Price</th>
              <th className="py-2.5 px-3 font-semibold whitespace-nowrap">Dummy GMP (₹)</th>
              <th className="py-2.5 px-3 font-semibold whitespace-nowrap">Est. Listing Price</th>
              <th className="py-2.5 px-3 font-semibold whitespace-nowrap">Est. Gain / Loss</th>
              <th className="py-2.5 px-3 font-semibold whitespace-nowrap">Last Updated</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {gmpList.map((ipo) => {
              const { estListing, gmpPercent } = getGmpMetrics(ipo);
              const isPositive = ipo.gmp >= 0;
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
                      {ipo.board} · Lot {ipo.lotSize} shares
                    </div>
                  </td>
                  <td className="py-2.5 px-3 whitespace-nowrap">
                    <StatusBadge status={ipo.status} />
                  </td>
                  <td className="py-2.5 px-3 whitespace-nowrap text-slate-700">₹{ipo.priceMax}</td>
                  <td
                    className={`py-2.5 px-3 whitespace-nowrap font-semibold ${
                      isPositive ? 'text-emerald-700' : 'text-red-700'
                    }`}
                  >
                    {isPositive ? `+₹${ipo.gmp}` : `-₹${Math.abs(ipo.gmp)}`}
                  </td>
                  <td className="py-2.5 px-3 whitespace-nowrap font-semibold text-slate-900">
                    ₹{estListing}
                  </td>
                  <td
                    className={`py-2.5 px-3 whitespace-nowrap font-semibold ${
                      isPositive ? 'text-emerald-700' : 'text-red-700'
                    }`}
                  >
                    {isPositive ? `+${gmpPercent}%` : `${gmpPercent}%`}
                  </td>
                  <td className="py-2.5 px-3 whitespace-nowrap text-slate-600">{ipo.gmpUpdated}</td>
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
