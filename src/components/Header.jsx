import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { SITE_CONFIG } from '../constants/siteConfig';

const Header = () => {
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <header className="site-header">
      <div className="container header-inner">
        <div className="brand-block">
          <Link to="/" className="brand-title">
            {SITE_CONFIG.name}
          </Link>
          <span className="brand-subtitle">{SITE_CONFIG.tagline}</span>
        </div>

        <nav className="main-nav" aria-label="Primary navigation">
          {SITE_CONFIG.navLinks.map((item) =>
            isHome ? (
              <a key={item.href} href={item.href} className="nav-link">
                {item.label}
              </a>
            ) : (
              <Link key={item.href} to={`/${item.href}`} className="nav-link">
                {item.label}
              </Link>
            )
          )}
        </nav>
      </div>
      <div className="disclaimer-bar">
        <div className="container">{SITE_CONFIG.disclaimer}</div>
      </div>
    </header>
  );
};

export default Header;
