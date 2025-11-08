import React from 'react';
import { Link } from 'react-router-dom';
import { comedianImageUrl } from '../data';
import ShowCard from '../components/ShowCard';
import TestimonialSlider from '../components/TestimonialSlider';
import Countdown from '../components/Countdown';
import SocialLinks from '../components/SocialLinks';
import AnimatedSection from '../components/AnimatedSection';
import { useData } from '../contexts/DataContext';

const Home: React.FC = () => {
  const { upcomingShows } = useData();
  const nextShow = upcomingShows[0];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-light-bg dark:bg-dark-bg"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="grid md:grid-cols-2 gap-12 items-center">
                <div className="text-center md:text-left">
                    <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter uppercase text-light-text dark:text-dark-text">
                        Alex <span className="text-primary">Chuckles</span>
                    </h1>
                    <p className="mt-4 text-xl md:text-2xl font-semibold text-gray-600 dark:text-gray-300">
                        Laughing My Way Through The Chaos
                    </p>
                    <Link to="/shows" className="mt-8 inline-block px-8 py-4 text-lg font-bold text-white bg-primary hover:bg-primary-dark rounded-full shadow-lg transition-transform transform hover:scale-105">
                        Book Tickets Now
                    </Link>
                </div>
                <div className="relative flex items-center justify-center">
                     <div className="absolute w-72 h-72 bg-primary/20 rounded-full -translate-x-10 -translate-y-10"></div>
                     <div className="absolute w-72 h-72 bg-primary/10 rounded-full translate-x-10 translate-y-10"></div>
                     <img 
                        src={comedianImageUrl} 
                        alt="Alex Chuckles" 
                        className="relative w-96 h-96 object-cover rounded-full shadow-2xl z-10"
                    />
                </div>
            </div>
        </div>
      </section>
      
      {/* Countdown Section */}
      {nextShow && (
        <AnimatedSection className="py-20 bg-light-card dark:bg-dark-card">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-base font-semibold text-primary uppercase tracking-wider">Next Show In</h2>
            <p className="mt-2 text-3xl font-extrabold font-display text-light-text dark:text-dark-text tracking-tight sm:text-4xl">
              {nextShow.venue}, {nextShow.city}
            </p>
            <div className="mt-8">
              <Countdown targetDate={nextShow.date} />
            </div>
          </div>
        </AnimatedSection>
      )}

      {/* About Section */}
      <AnimatedSection className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-16 items-center">
          <div className="order-2 md:order-1">
            <h2 className="text-3xl font-extrabold font-display tracking-tight sm:text-4xl">Meet Alex</h2>
            <p className="mt-4 text-lg text-gray-500 dark:text-gray-400">
              Alex Chuckles has been making audiences roar with laughter for over a decade. With a sharp wit and a relatable style, Alex turns everyday observations into comedic gold. From sold-out clubs to major festivals, Alex's unique voice in comedy is unforgettable.
            </p>
            <Link to="/about" className="mt-6 inline-block text-primary-dark dark:text-primary font-bold hover:underline">
              Read the full story &rarr;
            </Link>
          </div>
          <div className="order-1 md:order-2 w-full h-96 rounded-2xl overflow-hidden shadow-2xl">
            <img src="./assets/images/extra.png" alt="Alex Chuckles performing" className="w-full h-full object-cover"/>
          </div>
        </div>
      </AnimatedSection>

       {/* Video Highlight */}
       <AnimatedSection className="py-20 bg-light-card dark:bg-dark-card">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-extrabold font-display tracking-tight sm:text-4xl">Highlight Reel</h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-500 dark:text-gray-400">A taste of the live show experience. Warning: may cause uncontrollable laughter.</p>
            <div className="mt-8 aspect-w-16 aspect-h-9 rounded-2xl overflow-hidden shadow-2xl">
                <iframe 
                    className="w-full h-full"
                    src="https://www.youtube.com/embed/dQw4w9WgXcQ" 
                    title="YouTube video player" 
                    frameBorder="0" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                    allowFullScreen>
                </iframe>
            </div>
        </div>
      </AnimatedSection>

      {/* Upcoming Shows */}
      <AnimatedSection className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-extrabold font-display tracking-tight sm:text-4xl">Upcoming Shows</h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-500 dark:text-gray-400">Catch me live in a city near you!</p>
          </div>
          <div className="mt-12 space-y-8">
            {upcomingShows.slice(0, 3).map(show => <ShowCard key={show.id} show={show} />)}
          </div>
          <div className="text-center mt-12">
            <Link to="/shows" className="px-8 py-4 text-base font-semibold text-white bg-primary hover:bg-primary-dark rounded-full shadow-lg transition-transform transform hover:scale-105">
              View All Dates
            </Link>
          </div>
        </div>
      </AnimatedSection>

      {/* Testimonials Section */}
      <AnimatedSection className="py-20 bg-light-card dark:bg-dark-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
                <h2 className="text-3xl font-extrabold font-display tracking-tight sm:text-4xl">What They're Saying</h2>
            </div>
            <div className="mt-8">
                <TestimonialSlider />
            </div>
        </div>
      </AnimatedSection>

      {/* Social Media Section */}
      <AnimatedSection className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-extrabold font-display tracking-tight sm:text-4xl">Follow The Fun</h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-500 dark:text-gray-400">Don't miss a punchline. Follow me on social media for daily content and behind-the-scenes access.</p>
            <div className="mt-8 flex justify-center">
              <SocialLinks/>
            </div>
        </div>
      </AnimatedSection>
    </div>
  );
};

export default Home;
