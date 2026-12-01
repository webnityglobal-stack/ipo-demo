import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import MarketOverview from './MarketOverview';
import SearchAndFilter from './SearchAndFilter';
import OpenIpos from './OpenIpos';
import UpcomingIpos from './UpcomingIpos';
import ClosedIpos from './ClosedIpos';
import RecentlyListedIpos from './RecentlyListedIpos';
import IpoGmpSection from './IpoGmpSection';
import ListingPerformance from './ListingPerformance';

const Home = () => {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView();
      }
    }
  }, [hash]);

  return (
    <main className="flex-1 max-w-6xl w-full mx-auto px-4 pt-5 pb-10">
      {/* <MarketOverview /> */}
      <SearchAndFilter />
      <OpenIpos />
      <UpcomingIpos />
      <ClosedIpos />
      <RecentlyListedIpos />
      <IpoGmpSection />
      <ListingPerformance />
    </main>
  );
};

export default Home;
