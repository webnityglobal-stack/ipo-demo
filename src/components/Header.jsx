import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { SITE_CONFIG } from '../constants/siteConfig';

const Header = () => {
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <header className="bg-white border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 py-3.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-col">
          <Link to="/" className="text-xl font-bold text-slate-900 tracking-tight hover:text-blue-700">
            {SITE_CONFIG.name}
          </Link>
          <span className="text-xs text-slate-500">{SITE_CONFIG.tagline}</span>
        </div>

        <nav className="flex flex-wrap items-center gap-1.5" aria-label="Primary navigation">
          {SITE_CONFIG.navLinks.map((item) =>
            isHome ? (
              <a
                key={item.href}
                href={item.href}
                className="text-xs font-medium text-slate-600 hover:text-blue-700 hover:bg-slate-100 px-2.5 py-1.5 rounded"
              >
                {item.label}
              </a>
            ) : (
              <Link
                key={item.href}
                to={`/${item.href}`}
                className="text-xs font-medium text-slate-600 hover:text-blue-700 hover:bg-slate-100 px-2.5 py-1.5 rounded"
              >
                {item.label}
              </Link>
            )
          )}
        </nav>
      </div>
      <div className="bg-amber-50 border-t border-amber-200 text-amber-900 text-xs py-1.5">
        {/* <div className="max-w-6xl mx-auto px-4">{SITE_CONFIG.disclaimer}</div> */}
      </div>
    </header>
  );
};

export default Header;
