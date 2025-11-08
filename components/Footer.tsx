import React from 'react';
import SocialLinks from './SocialLinks';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  const handleNewsletterSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    alert('Thank you for subscribing!');
    (e.target as HTMLFormElement).reset();
  };

  return (
    <footer className="bg-light-card dark:bg-dark-card border-t border-light-border dark:border-dark-border">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="xl:grid xl:grid-cols-3 xl:gap-8">
          <div className="space-y-8 xl:col-span-1">
            <h2 className="text-2xl font-black font-display text-primary-dark dark:text-primary tracking-tighter">ALEX CHUCKLES</h2>
            <p className="text-gray-500 dark:text-gray-400 text-base">
              Bringing laughter to a city near you. Follow me for updates and daily jokes!
            </p>
            <SocialLinks />
          </div>
          <div className="mt-12 grid grid-cols-1 gap-8 xl:mt-0 xl:col-span-2">
            <div className="md:grid md:grid-cols-2 md:gap-8">
              <div>
                <h3 className="text-sm font-semibold text-gray-400 tracking-wider uppercase">Quick Links</h3>
                <ul className="mt-4 space-y-4">
                  <li><Link to="/about" className="text-base text-gray-500 dark:text-gray-400 hover:text-primary-dark dark:hover:text-primary">About</Link></li>
                  <li><Link to="/shows" className="text-base text-gray-500 dark:text-gray-400 hover:text-primary-dark dark:hover:text-primary">Shows</Link></li>
                  <li><Link to="/store" className="text-base text-gray-500 dark:text-gray-400 hover:text-primary-dark dark:hover:text-primary">Store</Link></li>
                </ul>
              </div>
              <div className="mt-8 md:mt-0">
                <h3 className="text-sm font-semibold text-gray-400 tracking-wider uppercase">Legal</h3>
                <ul className="mt-4 space-y-4">
                  <li><a href="#" className="text-base text-gray-500 dark:text-gray-400 hover:text-primary-dark dark:hover:text-primary">Privacy Policy</a></li>
                  <li><a href="#" className="text-base text-gray-500 dark:text-gray-400 hover:text-primary-dark dark:hover:text-primary">Terms of Service</a></li>
                </ul>
              </div>
            </div>
            <div className="md:col-span-2">
              <h3 className="text-sm font-semibold text-gray-400 tracking-wider uppercase">
                Subscribe to the newsletter
              </h3>
              <p className="mt-4 text-base text-gray-500 dark:text-gray-400">
                Get the latest news, tour dates, and exclusive content straight to your inbox.
              </p>
              <form className="mt-4 sm:flex sm:max-w-md" onSubmit={handleNewsletterSubmit}>
                <label htmlFor="email-address" className="sr-only">
                  Email address
                </label>
                <input
                  type="email"
                  name="email-address"
                  id="email-address"
                  autoComplete="email"
                  required
                  className="appearance-none min-w-0 w-full bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm py-2 px-4 text-base text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-primary-dark focus:border-primary-dark"
                  placeholder="Enter your email"
                />
                <div className="mt-3 rounded-md sm:mt-0 sm:ml-3 sm:flex-shrink-0">
                  <button
                    type="submit"
                    className="w-full bg-primary hover:bg-primary-dark flex items-center justify-center rounded-full shadow-lg border border-transparent px-5 py-2.5 text-base font-semibold text-white transition-transform transform hover:scale-105"
                  >
                    Subscribe
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
        <div className="mt-12 border-t border-light-border dark:border-dark-border pt-8 flex flex-col sm:flex-row items-center justify-between">
          <p className="text-base text-gray-400 dark:text-gray-500">
            &copy; {new Date().getFullYear()} Alex Chuckles. All rights reserved.
          </p>
          <Link
            to="/admin/login"
            className="mt-4 sm:mt-0 px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-200 bg-gray-100 dark:bg-gray-700 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
          >
            Admin Panel
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
