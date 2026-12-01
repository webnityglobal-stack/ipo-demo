import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { IPO_LIST } from '../constants/ipoData';
import { formatPriceBand, getGmpMetrics } from '../constants/ipoHelpers';
import StatusBadge from './StatusBadge';

const STATUS_TABS = [
  { key: 'all', label: 'All' },
  { key: 'open', label: 'Open' },
  { key: 'upcoming', label: 'Upcoming' },
  { key: 'closed', label: 'Closed' },
  { key: 'listed', label: 'Recently Listed' },
];

const SearchAndFilter = () => {
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [boardFilter, setBoardFilter] = useState('all');

  const normalizedQuery = query.trim().toLowerCase();

  const filteredIpos = IPO_LIST.filter((ipo) => {
    const matchesStatus = statusFilter === 'all' || ipo.status === statusFilter;
    const matchesBoard = boardFilter === 'all' || ipo.board === boardFilter;
    const matchesQuery =
      !normalizedQuery ||
      ipo.companyName.toLowerCase().includes(normalizedQuery) ||
      ipo.symbol.toLowerCase().includes(normalizedQuery) ||
      ipo.sector.toLowerCase().includes(normalizedQuery);
    return matchesStatus && matchesBoard && matchesQuery;
  });

  const handleReset = () => {
    setQuery('');
    setStatusFilter('all');
    setBoardFilter('all');
  };

  return (
    <section id="search-filter" className="section-block">
      <div className="section-header">
        <h2>Search &amp; Filter IPOs</h2>
        <p className="section-desc">
          Search by company name, symbol, or sector and filter by IPO status or board.
        </p>
      </div>

      <div className="filter-panel">
        <div className="filter-controls">
          <div className="search-field">
            <label htmlFor="ipo-search" className="sr-only">
              Search IPO by company name
            </label>
            <input
              id="ipo-search"
              type="text"
              className="search-input"
              placeholder="Search company name, symbol, or sector..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          <div className="status-tabs" role="group" aria-label="Filter by IPO status">
            {STATUS_TABS.map((tab) => (
              <button
                key={tab.key}
                type="button"
                className={`filter-btn ${statusFilter === tab.key ? 'active' : ''}`}
                onClick={() => setStatusFilter(tab.key)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="board-select-wrap">
            <label htmlFor="board-select" className="filter-label">
              Board:
            </label>
            <select
              id="board-select"
              className="board-select"
              value={boardFilter}
              onChange={(e) => setBoardFilter(e.target.value)}
            >
              <option value="all">All Boards</option>
              <option value="Mainboard">Mainboard</option>
              <option value="SME">SME</option>
            </select>
          </div>

          {(query || statusFilter !== 'all' || boardFilter !== 'all') && (
            <button type="button" className="reset-btn" onClick={handleReset}>
              Reset
            </button>
          )}
        </div>

        <div className="results-meta">
          Showing <strong>{filteredIpos.length}</strong> of {IPO_LIST.length} IPOs
        </div>

        <div className="table-wrap">
          <table className="ipo-table">
            <thead>
              <tr>
                <th>Company Name</th>
                <th>Board</th>
                <th>Status</th>
                <th>Offer Dates</th>
                <th>Price Band</th>
                <th>Issue Size</th>
                <th>GMP</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredIpos.length === 0 ? (
                <tr>
                  <td colSpan="8" className="empty-row">
                    No IPOs match your search or filter criteria.
                  </td>
                </tr>
              ) : (
                filteredIpos.map((ipo) => {
                  const { gmpPercent } = getGmpMetrics(ipo);
                  return (
                    <tr key={ipo.id}>
                      <td>
                        <Link to={`/ipo/${ipo.slug}`} className="company-link">
                          {ipo.companyName}
                        </Link>
                        <div className="cell-sub">
                          {ipo.symbol} · {ipo.sector}
                        </div>
                      </td>
                      <td>{ipo.board}</td>
                      <td>
                        <StatusBadge status={ipo.status} />
                      </td>
                      <td>
                        {ipo.openDate} - {ipo.closeDate}
                      </td>
                      <td>{formatPriceBand(ipo)}</td>
                      <td>{ipo.issueSize}</td>
                      <td className={ipo.gmp >= 0 ? 'text-gain' : 'text-loss'}>
                        {ipo.gmp >= 0 ? `+₹${ipo.gmp}` : `-₹${Math.abs(ipo.gmp)}`} (
                        {gmpPercent >= 0 ? `+${gmpPercent}%` : `${gmpPercent}%`})
                      </td>
                      <td>
                        <Link to={`/ipo/${ipo.slug}`} className="view-link">
                          View Details
                        </Link>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default SearchAndFilter;
