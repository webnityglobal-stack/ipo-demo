export const formatPriceBand = (ipo) => `₹${ipo.priceMin} - ₹${ipo.priceMax}`;

export const formatMinInvestment = (ipo) => {
  const amount = ipo.priceMax * ipo.lotSize;
  return `₹${amount.toLocaleString('en-IN')}`;
};

export const getGmpMetrics = (ipo) => {
  const estListing = ipo.priceMax + ipo.gmp;
  const gmpPercent = ((ipo.gmp / ipo.priceMax) * 100).toFixed(2);
  return {
    estListing,
    gmpPercent: Number(gmpPercent),
  };
};

export const getListingMetrics = (ipo) => {
  if (ipo.listingPrice == null) return null;
  const diff = ipo.listingPrice - ipo.issuePrice;
  const percent = ((diff / ipo.issuePrice) * 100).toFixed(2);
  return {
    diff,
    percent: Number(percent),
  };
};
