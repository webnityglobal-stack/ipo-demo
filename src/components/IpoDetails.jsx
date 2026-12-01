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
      <main className="container main-content">
        <div className="detail-card">
          <h2>IPO Not Found</h2>
          <p>The requested IPO record does not exist in our dummy directory.</p>
          <Link to="/" className="back-link">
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
    <main className="container main-content">
      <div className="breadcrumb">
        <Link to="/" className="back-link">
          ← Back to All IPOs
        </Link>
      </div>

      <section className="detail-header-card">
        <div className="detail-title-row">
          <div>
            <h1>{ipo.companyName}</h1>
            <div className="cell-sub">
              {ipo.symbol} · {ipo.board} IPO · {ipo.sector}
            </div>
          </div>
          <StatusBadge status={ipo.status} />
        </div>
        <p className="detail-about">{ipo.about}</p>
      </section>

      <div className="detail-grid">
        <section className="detail-card">
          <h3>IPO Issue Details</h3>
          <table className="kv-table">
            <tbody>
              {issueRows.map(([label, value]) => (
                <tr key={label}>
                  <th>{label}</th>
                  <td>{value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <div className="detail-side-col">
          <section className="detail-card">
            <h3>Tentative IPO Timetable</h3>
            <table className="kv-table">
              <tbody>
                {timelineRows.map(([label, value]) => (
                  <tr key={label}>
                    <th>{label}</th>
                    <td>{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          <section className="detail-card">
            <h3>Dummy GMP &amp; Expected Listing</h3>
            <table className="kv-table">
              <tbody>
                <tr>
                  <th>Upper Price Band</th>
                  <td>₹{ipo.priceMax}</td>
                </tr>
                <tr>
                  <th>Current GMP</th>
                  <td className={ipo.gmp >= 0 ? 'text-gain' : 'text-loss'}>
                    {ipo.gmp >= 0 ? `+₹${ipo.gmp}` : `-₹${Math.abs(ipo.gmp)}`} (
                    {gmpPercent >= 0 ? `+${gmpPercent}%` : `${gmpPercent}%`})
                  </td>
                </tr>
                <tr>
                  <th>Est. Listing Price</th>
                  <td>
                    <strong>₹{estListing}</strong>
                  </td>
                </tr>
                <tr>
                  <th>Last Updated</th>
                  <td>{ipo.gmpUpdated}</td>
                </tr>
              </tbody>
            </table>
          </section>
        </div>
      </div>

      {ipo.subscription && (
        <section className="detail-card section-gap">
          <h3>Subscription Status (Dummy Data)</h3>
          <div className="table-wrap">
            <table className="ipo-table">
              <thead>
                <tr>
                  <th>Investor Category</th>
                  <th>Subscription (Times)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Qualified Institutional Buyers (QIB)</td>
                  <td>{ipo.subscription.qib}x</td>
                </tr>
                <tr>
                  <td>Non-Institutional Investors (NII / HNI)</td>
                  <td>{ipo.subscription.nii}x</td>
                </tr>
                <tr>
                  <td>Retail Individual Investors (RII)</td>
                  <td>{ipo.subscription.retail}x</td>
                </tr>
                <tr>
                  <td>
                    <strong>Total Subscription</strong>
                  </td>
                  <td>
                    <strong>{ipo.subscription.total}x</strong>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      )}

      {listingMetrics && (
        <section className="detail-card section-gap">
          <h3>Listing Day Performance</h3>
          <div className="table-wrap">
            <table className="ipo-table">
              <thead>
                <tr>
                  <th>Issue Price</th>
                  <th>Listing Price</th>
                  <th>Listing Gain / Loss (₹)</th>
                  <th>Listing Gain / Loss (%)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>₹{ipo.issuePrice}</td>
                  <td>
                    <strong>₹{ipo.listingPrice}</strong>
                  </td>
                  <td className={listingMetrics.diff >= 0 ? 'text-gain' : 'text-loss'}>
                    {listingMetrics.diff >= 0
                      ? `+₹${listingMetrics.diff}`
                      : `-₹${Math.abs(listingMetrics.diff)}`}
                  </td>
                  <td className={listingMetrics.diff >= 0 ? 'text-gain' : 'text-loss'}>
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

      <section className="detail-card section-gap">
        <h3>Company Financial Summary (Dummy Figures)</h3>
        <div className="table-wrap">
          <table className="ipo-table">
            <thead>
              <tr>
                <th>Financial Year</th>
                <th>Total Revenue</th>
                <th>Profit After Tax (PAT)</th>
                <th>Net Worth</th>
              </tr>
            </thead>
            <tbody>
              {ipo.financials.map((row) => (
                <tr key={row.period}>
                  <td>{row.period}</td>
                  <td>{row.revenue}</td>
                  <td>{row.pat}</td>
                  <td>{row.netWorth}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="detail-grid section-gap">
        <section className="detail-card">
          <h3>Objects of the Issue</h3>
          <ul className="plain-list">
            {ipo.objectives.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="detail-card">
          <h3>Key Strengths &amp; Risks</h3>
          <div className="sub-heading">Strengths</div>
          <ul className="plain-list">
            {ipo.strengths.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <div className="sub-heading">Key Risks</div>
          <ul className="plain-list">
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
