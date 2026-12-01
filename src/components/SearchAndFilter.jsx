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
    <section id="search-filter" className="mb-8">
      <div className="mb-3">
        <h2 className="text-lg font-bold text-slate-900">Search &amp; Filter IPOs</h2>
        <p className="text-xs text-slate-500">
          Search by company name, symbol, or sector and filter by IPO status or board.
        </p>
      </div>

      <div className="bg-white border border-slate-200 rounded-md p-4">
        <div className="flex flex-wrap items-center gap-2.5 mb-3">
          <div className="flex-1 min-w-[220px]">
            <label htmlFor="ipo-search" className="sr-only">
              Search IPO by company name
            </label>
            <input
              id="ipo-search"
              type="text"
              className="w-full px-3 py-1.5 text-sm border border-slate-300 rounded bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-600"
              placeholder="Search company name, symbol, or sector..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by IPO status">
            {STATUS_TABS.map((tab) => (
              <button
                key={tab.key}
                type="button"
                className={`px-2.5 py-1.5 text-xs font-medium rounded border cursor-pointer ${
                  statusFilter === tab.key
                    ? 'bg-blue-700 border-blue-700 text-white'
                    : 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200'
                }`}
                onClick={() => setStatusFilter(tab.key)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1.5">
            <label htmlFor="board-select" className="text-xs text-slate-600">
              Board:
            </label>
            <select
              id="board-select"
              className="px-2.5 py-1.5 text-xs border border-slate-300 rounded bg-white text-slate-900 focus:outline-none focus:border-blue-600"
              value={boardFilter}
              onChange={(e) => setBoardFilter(e.target.value)}
            >
              <option value="all">All Boards</option>
              <option value="Mainboard">Mainboard</option>
              <option value="SME">SME</option>
            </select>
          </div>

          {(query || statusFilter !== 'all' || boardFilter !== 'all') && (
            <button
              type="button"
              className="px-2.5 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-300 rounded hover:bg-slate-50 cursor-pointer"
              onClick={handleReset}
            >
              Reset
            </button>
          )}
        </div>

        <div className="text-xs text-slate-600 mb-2.5">
          Showing <strong className="text-slate-900">{filteredIpos.length}</strong> of{' '}
          {IPO_LIST.length} IPOs
        </div>

        <div className="overflow-x-auto border border-slate-200 rounded">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-600 text-xs">
                <th className="py-2.5 px-3 font-semibold">Company Name</th>
                <th className="py-2.5 px-3 font-semibold whitespace-nowrap">Board</th>
                <th className="py-2.5 px-3 font-semibold whitespace-nowrap">Status</th>
                <th className="py-2.5 px-3 font-semibold whitespace-nowrap">Offer Dates</th>
                <th className="py-2.5 px-3 font-semibold whitespace-nowrap">Price Band</th>
                <th className="py-2.5 px-3 font-semibold whitespace-nowrap">Issue Size</th>
                <th className="py-2.5 px-3 font-semibold whitespace-nowrap">GMP</th>
                <th className="py-2.5 px-3 font-semibold whitespace-nowrap">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              {filteredIpos.length === 0 ? (
                <tr>
                  <td colSpan="8" className="py-6 px-3 text-center text-slate-500">
                    No IPOs match your search or filter criteria.
                  </td>
                </tr>
              ) : (
                filteredIpos.map((ipo) => {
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
                        <div className="text-[11px] text-slate-500 mt-0.5">
                          {ipo.symbol} · {ipo.sector}
                        </div>
                      </td>
                      <td className="py-2.5 px-3 whitespace-nowrap text-slate-700">{ipo.board}</td>
                      <td className="py-2.5 px-3 whitespace-nowrap">
                        <StatusBadge status={ipo.status} />
                      </td>
                      <td className="py-2.5 px-3 whitespace-nowrap text-slate-700">
                        {ipo.openDate} - {ipo.closeDate}
                      </td>
                      <td className="py-2.5 px-3 whitespace-nowrap text-slate-700">
                        {formatPriceBand(ipo)}
                      </td>
                      <td className="py-2.5 px-3 whitespace-nowrap text-slate-700">
                        {ipo.issueSize}
                      </td>
                      <td
                        className={`py-2.5 px-3 whitespace-nowrap font-semibold ${
                          ipo.gmp >= 0 ? 'text-emerald-700' : 'text-red-700'
                        }`}
                      >
                        {ipo.gmp >= 0 ? `+₹${ipo.gmp}` : `-₹${Math.abs(ipo.gmp)}`} (
                        {gmpPercent >= 0 ? `+${gmpPercent}%` : `${gmpPercent}%`})
                      </td>
                      <td className="py-2.5 px-3 whitespace-nowrap">
                        <Link
                          to={`/ipo/${ipo.slug}`}
                          className="text-xs font-semibold text-blue-700 hover:underline"
                        >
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
