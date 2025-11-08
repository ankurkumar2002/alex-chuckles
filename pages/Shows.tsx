import React, { useState } from 'react';
import ShowCard from '../components/ShowCard';
import AnimatedSection from '../components/AnimatedSection';
import { useData } from '../contexts/DataContext';
import PaginationControls from '../components/PaginationControls';

const SHOWS_PER_PAGE = 5;

const Shows: React.FC = () => {
  const { upcomingShows, pastShows } = useData();
  const [currentPages, setCurrentPages] = useState({ upcoming: 1, past: 1 });

  // Upcoming shows pagination
  const totalUpcomingPages = Math.ceil(upcomingShows.length / SHOWS_PER_PAGE);
  const displayedUpcomingShows = upcomingShows.slice(
    (currentPages.upcoming - 1) * SHOWS_PER_PAGE,
    currentPages.upcoming * SHOWS_PER_PAGE
  );
  const handleUpcomingPageChange = (page: number) => {
    setCurrentPages(p => ({ ...p, upcoming: page }));
  };

  // Past shows pagination
  const totalPastPages = Math.ceil(pastShows.length / SHOWS_PER_PAGE);
  const displayedPastShows = pastShows.slice(
    (currentPages.past - 1) * SHOWS_PER_PAGE,
    currentPages.past * SHOWS_PER_PAGE
  );
  const handlePastPageChange = (page: number) => {
    setCurrentPages(p => ({ ...p, past: page }));
  };

  return (
    <div className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center">
          <h1 className="text-4xl font-extrabold font-display tracking-tight sm:text-5xl lg:text-6xl">Tour Dates</h1>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500 dark:text-gray-400">
            Find out when Alex is performing in a city near you.
          </p>
        </AnimatedSection>

        <AnimatedSection className="mt-16">
          <h2 className="text-3xl font-extrabold font-display tracking-tight text-center sm:text-4xl">Upcoming Shows</h2>
          <div className="mt-12 space-y-8">
            {displayedUpcomingShows.length > 0 ? (
              displayedUpcomingShows.map(show => <ShowCard key={show.id} show={show} />)
            ) : (
              <p className="text-center text-gray-500 dark:text-gray-400">No new shows scheduled. Check back soon!</p>
            )}
          </div>
          <PaginationControls
            currentPage={currentPages.upcoming}
            totalPages={totalUpcomingPages}
            onPageChange={handleUpcomingPageChange}
          />
        </AnimatedSection>

        <AnimatedSection className="mt-24">
            <h2 className="text-3xl font-extrabold font-display tracking-tight text-center sm:text-4xl">Past Shows</h2>
            <div className="mt-12 space-y-8">
                 {displayedPastShows.map(show => <ShowCard key={show.id} show={show} />)}
            </div>
             <PaginationControls
              currentPage={currentPages.past}
              totalPages={totalPastPages}
              onPageChange={handlePastPageChange}
            />
        </AnimatedSection>
      </div>
    </div>
  );
};

export default Shows;
