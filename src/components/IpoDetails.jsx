import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getIpoBySlug } from '../constants/ipoData';
import {
  formatMinInvestment,
  formatPriceBand,
  getGmpMetrics,
  getListingMetrics,
} from '../constants/ipoHelpers';
import StatusBadge from './StatusBadge';

const IpoDetails = () => {
  const { slug } = useParams();
  const ipo = getIpoBySlug(slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!ipo) {
    return (
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 pt-6 pb-10">
        <div className="bg-white border border-slate-200 rounded-md p-6">
          <h2 className="text-lg font-bold text-slate-900 mb-2">IPO Not Found</h2>
          <p className="text-sm text-slate-600 mb-3">
            The requested IPO record does not exist in our dummy directory.
          </p>
          <Link to="/" className="text-sm font-semibold text-blue-700 hover:underline">
            ← Back to Listing in IPO Home
          </Link>
        </div>
      </main>
    );
  }

  const { estListing, gmpPercent } = getGmpMetrics(ipo);
  const listingMetrics = getListingMetrics(ipo);

  const issueRows = [
    ['IPO Status', <StatusBadge key="status" status={ipo.status} />],
    ['Symbol', ipo.symbol],
    ['Board', ipo.board],
    ['Sector', ipo.sector],
    ['Price Band', formatPriceBand(ipo)],
    ['Face Value', `${ipo.faceValue} per equity share`],
    ['Lot Size', `${ipo.lotSize} Shares`],
    ['Minimum Retail Investment', formatMinInvestment(ipo)],
    ['Total Issue Size', ipo.issueSize],
    ['Fresh Issue', ipo.freshIssue],
    ['Offer for Sale (OFS)', ipo.ofs],
    ['Registrar', ipo.registrar],
    ['Lead Managers', ipo.leadManagers.join(', ')],
  ];

  const timelineRows = [
    ['IPO Open Date', ipo.openDate],
    ['IPO Close Date', ipo.closeDate],
    ['Basis of Allotment', ipo.allotmentDate],
    ['Initiation of Refunds', ipo.refundDate],
    ['Credit of Shares to Demat', ipo.creditDate],
    ['Listing Date', ipo.listingDate],
  ];

  return (
    <main className="flex-1 max-w-6xl w-full mx-auto px-4 pt-5 pb-10">
      <div className="mb-3">
        <Link to="/" className="text-xs font-semibold text-blue-700 hover:underline">
          ← Back to All IPOs
        </Link>
      </div>

      <section className="bg-white border border-slate-200 rounded-md p-4 sm:p-5 mb-4">
        <div className="flex flex-wrap items-start justify-between gap-3 mb-2">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900">{ipo.companyName}</h1>
            <div className="text-xs text-slate-500 mt-0.5">
              {ipo.symbol} · {ipo.board} IPO · {ipo.sector}
            </div>
          </div>
          <StatusBadge status={ipo.status} />
        </div>
        <p className="text-sm text-slate-700">{ipo.about}</p>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <section className="bg-white border border-slate-200 rounded-md p-4">
          <h3 className="text-sm font-bold text-slate-900 mb-3">IPO Issue Details</h3>
          <table className="w-full border-collapse text-xs sm:text-sm">
            <tbody className="divide-y divide-slate-200">
              {issueRows.map(([label, value]) => (
                <tr key={label}>
                  <th className="py-2 pr-3 text-left font-semibold text-slate-600 w-2/5">
                    {label}
                  </th>
                  <td className="py-2 text-slate-800">{value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <div className="flex flex-col gap-4">
          <section className="bg-white border border-slate-200 rounded-md p-4">
            <h3 className="text-sm font-bold text-slate-900 mb-3">Tentative IPO Timetable</h3>
            <table className="w-full border-collapse text-xs sm:text-sm">
              <tbody className="divide-y divide-slate-200">
                {timelineRows.map(([label, value]) => (
                  <tr key={label}>
                    <th className="py-2 pr-3 text-left font-semibold text-slate-600 w-1/2">
                      {label}
                    </th>
                    <td className="py-2 text-slate-800">{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          <section className="bg-white border border-slate-200 rounded-md p-4">
            <h3 className="text-sm font-bold text-slate-900 mb-3">
              Dummy GMP &amp; Expected Listing
            </h3>
            <table className="w-full border-collapse text-xs sm:text-sm">
              <tbody className="divide-y divide-slate-200">
                <tr>
                  <th className="py-2 pr-3 text-left font-semibold text-slate-600 w-1/2">
                    Upper Price Band
                  </th>
                  <td className="py-2 text-slate-800">₹{ipo.priceMax}</td>
                </tr>
                <tr>
                  <th className="py-2 pr-3 text-left font-semibold text-slate-600">Current GMP</th>
                  <td
                    className={`py-2 font-semibold ${
                      ipo.gmp >= 0 ? 'text-emerald-700' : 'text-red-700'
                    }`}
                  >
                    {ipo.gmp >= 0 ? `+₹${ipo.gmp}` : `-₹${Math.abs(ipo.gmp)}`} (
                    {gmpPercent >= 0 ? `+${gmpPercent}%` : `${gmpPercent}%`})
                  </td>
                </tr>
                <tr>
                  <th className="py-2 pr-3 text-left font-semibold text-slate-600">
                    Est. Listing Price
                  </th>
                  <td className="py-2 font-semibold text-slate-900">₹{estListing}</td>
                </tr>
                <tr>
                  <th className="py-2 pr-3 text-left font-semibold text-slate-600">Last Updated</th>
                  <td className="py-2 text-slate-700">{ipo.gmpUpdated}</td>
                </tr>
              </tbody>
            </table>
          </section>
        </div>
      </div>

      {ipo.subscription && (
        <section className="bg-white border border-slate-200 rounded-md p-4 mt-4">
          <h3 className="text-sm font-bold text-slate-900 mb-3">Subscription Status (Dummy Data)</h3>
          <div className="overflow-x-auto border border-slate-200 rounded">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-slate-600 text-xs">
                  <th className="py-2 px-3 font-semibold">Investor Category</th>
                  <th className="py-2 px-3 font-semibold">Subscription (Times)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr>
                  <td className="py-2 px-3 text-slate-700">Qualified Institutional Buyers (QIB)</td>
                  <td className="py-2 px-3 text-slate-800">{ipo.subscription.qib}x</td>
                </tr>
                <tr>
                  <td className="py-2 px-3 text-slate-700">
                    Non-Institutional Investors (NII / HNI)
                  </td>
                  <td className="py-2 px-3 text-slate-800">{ipo.subscription.nii}x</td>
                </tr>
                <tr>
                  <td className="py-2 px-3 text-slate-700">Retail Individual Investors (RII)</td>
                  <td className="py-2 px-3 text-slate-800">{ipo.subscription.retail}x</td>
                </tr>
                <tr className="bg-slate-50">
                  <td className="py-2 px-3 font-semibold text-slate-900">Total Subscription</td>
                  <td className="py-2 px-3 font-semibold text-slate-900">
                    {ipo.subscription.total}x
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      )}

      {listingMetrics && (
        <section className="bg-white border border-slate-200 rounded-md p-4 mt-4">
          <h3 className="text-sm font-bold text-slate-900 mb-3">Listing Day Performance</h3>
          <div className="overflow-x-auto border border-slate-200 rounded">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-slate-600 text-xs">
                  <th className="py-2 px-3 font-semibold">Issue Price</th>
                  <th className="py-2 px-3 font-semibold">Listing Price</th>
                  <th className="py-2 px-3 font-semibold">Listing Gain / Loss (₹)</th>
                  <th className="py-2 px-3 font-semibold">Listing Gain / Loss (%)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="py-2 px-3 text-slate-700">₹{ipo.issuePrice}</td>
                  <td className="py-2 px-3 font-semibold text-slate-900">₹{ipo.listingPrice}</td>
                  <td
                    className={`py-2 px-3 font-semibold ${
                      listingMetrics.diff >= 0 ? 'text-emerald-700' : 'text-red-700'
                    }`}
                  >
                    {listingMetrics.diff >= 0
                      ? `+₹${listingMetrics.diff}`
                      : `-₹${Math.abs(listingMetrics.diff)}`}
                  </td>
                  <td
                    className={`py-2 px-3 font-semibold ${
                      listingMetrics.diff >= 0 ? 'text-emerald-700' : 'text-red-700'
                    }`}
                  >
                    {listingMetrics.diff >= 0
                      ? `+${listingMetrics.percent}%`
                      : `${listingMetrics.percent}%`}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      )}

      <section className="bg-white border border-slate-200 rounded-md p-4 mt-4">
        <h3 className="text-sm font-bold text-slate-900 mb-3">
          Company Financial Summary (Dummy Figures)
        </h3>
        <div className="overflow-x-auto border border-slate-200 rounded">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-600 text-xs">
                <th className="py-2 px-3 font-semibold">Financial Year</th>
                <th className="py-2 px-3 font-semibold">Total Revenue</th>
                <th className="py-2 px-3 font-semibold">Profit After Tax (PAT)</th>
                <th className="py-2 px-3 font-semibold">Net Worth</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {ipo.financials.map((row) => (
                <tr key={row.period}>
                  <td className="py-2 px-3 font-medium text-slate-800">{row.period}</td>
                  <td className="py-2 px-3 text-slate-700">{row.revenue}</td>
                  <td className="py-2 px-3 text-slate-700">{row.pat}</td>
                  <td className="py-2 px-3 text-slate-700">{row.netWorth}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
        <section className="bg-white border border-slate-200 rounded-md p-4">
          <h3 className="text-sm font-bold text-slate-900 mb-2.5">Objects of the Issue</h3>
          <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-slate-700">
            {ipo.objectives.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="bg-white border border-slate-200 rounded-md p-4">
          <h3 className="text-sm font-bold text-slate-900 mb-2.5">Key Strengths &amp; Risks</h3>
          <div className="text-xs font-bold text-slate-800 mb-1">Strengths</div>
          <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-slate-700 mb-3">
            {ipo.strengths.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <div className="text-xs font-bold text-slate-800 mb-1">Key Risks</div>
          <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-slate-700">
            {ipo.risks.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
};

export default IpoDetails;
