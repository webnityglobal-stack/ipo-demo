import React from 'react';
import { SITE_CONFIG } from '../constants/siteConfig';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-slate-200 py-4 text-xs text-slate-600">
      <div className="max-w-6xl mx-auto px-4 flex flex-col gap-1">
        <div className="font-semibold text-slate-800">
          {SITE_CONFIG.name} — Dummy IPO Information Portal
        </div>
        {/* <div className="text-slate-500">{SITE_CONFIG.disclaimer}</div> */}
      </div>
    </footer>
  );
};

export default Footer;
