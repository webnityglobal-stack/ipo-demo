import React from 'react';
import { Link } from 'react-router-dom';
import { getIposByStatus } from '../constants/ipoData';
import { formatMinInvestment, formatPriceBand, getGmpMetrics } from '../constants/ipoHelpers';
import StatusBadge from './StatusBadge';

const OpenIpos = () => {
  const openIpos = getIposByStatus('open');

  return (
    <section id="open-ipos" className="mb-8">
      <div className="mb-3">
        <h2 className="text-lg font-bold text-slate-900">Current / Open IPOs</h2>
        <p className="text-xs text-slate-500">
          IPOs currently open for subscription with live dummy bid multiples.
        </p>
      </div>

      <div className="overflow-x-auto bg-white border border-slate-200 rounded-md">
        <table className="w-full text-left border-collapse text-xs sm:text-sm">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-slate-600 text-xs">
              <th className="py-2.5 px-3 font-semibold">Company Name</th>
              <th className="py-2.5 px-3 font-semibold whitespace-nowrap">Board</th>
              <th className="py-2.5 px-3 font-semibold whitespace-nowrap">Open - Close</th>
              <th className="py-2.5 px-3 font-semibold whitespace-nowrap">Price Band</th>
              <th className="py-2.5 px-3 font-semibold whitespace-nowrap">Lot Size (Min Inv.)</th>
              <th className="py-2.5 px-3 font-semibold whitespace-nowrap">Issue Size</th>
              <th className="py-2.5 px-3 font-semibold whitespace-nowrap">Subscription</th>
              <th className="py-2.5 px-3 font-semibold whitespace-nowrap">GMP</th>
              <th className="py-2.5 px-3 font-semibold whitespace-nowrap">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {openIpos.map((ipo) => {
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
                  <td className="py-2.5 px-3 whitespace-nowrap text-slate-700">
                    {ipo.openDate} – {ipo.closeDate}
                  </td>
                  <td className="py-2.5 px-3 whitespace-nowrap text-slate-700">
                    {formatPriceBand(ipo)}
                  </td>
                  <td className="py-2.5 px-3 whitespace-nowrap text-slate-700">
                    {ipo.lotSize} ({formatMinInvestment(ipo)})
                  </td>
                  <td className="py-2.5 px-3 whitespace-nowrap text-slate-700">{ipo.issueSize}</td>
                  <td className="py-2.5 px-3 whitespace-nowrap">
                    <span className="font-semibold text-slate-900">{ipo.subscription.total}x</span>
                    <div className="text-[11px] text-slate-500 mt-0.5">
                      QIB {ipo.subscription.qib}x · NII {ipo.subscription.nii}x · RII{' '}
                      {ipo.subscription.retail}x
                    </div>
                  </td>
                  <td
                    className={`py-2.5 px-3 whitespace-nowrap font-semibold ${
                      ipo.gmp >= 0 ? 'text-emerald-700' : 'text-red-700'
                    }`}
                  >
                    +₹{ipo.gmp} (+{gmpPercent}%)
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

export default OpenIpos;
