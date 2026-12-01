import React from 'react';
import { SITE_CONFIG } from '../constants/siteConfig';

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>
          <strong>{SITE_CONFIG.name}</strong> — Dummy IPO Information Portal
        </div>
        <div className="footer-note">{SITE_CONFIG.disclaimer}</div>
      </div>
    </footer>
  );
};

export default Footer;
