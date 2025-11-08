import React from 'react';
import { NavLink } from 'react-router-dom';

const navLinks = [
  { name: 'Dashboard', path: '/admin/dashboard', icon: 'dashboard' },
  { name: 'Shows', path: '/admin/shows', icon: 'event' },
  { name: 'Merchandise', path: '/admin/merch', icon: 'storefront' },
];

const Sidebar: React.FC = () => {
  return (
    <div className="flex flex-col w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700">
      <div className="flex items-center justify-center h-16 border-b border-gray-200 dark:border-gray-700">
        <h1 className="text-2xl font-black font-display text-primary-dark dark:text-primary tracking-tighter">
            ALEX CHUCKLES
        </h1>
      </div>
      <nav className="flex-1 px-2 py-4 space-y-2">
        {navLinks.map((link) => (
          <NavLink
            key={link.name}
            to={link.path}
            end={link.path === '/admin/dashboard'}
            className={({ isActive }) =>
              `flex items-center px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                isActive
                  ? 'bg-primary/10 text-primary-dark dark:bg-primary/20 dark:text-primary'
                  : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`
            }
          >
            <span className="material-icons mr-3">{link.icon}</span>
            {link.name}
          </NavLink>
        ))}
      </nav>
      <div className="px-4 py-4 border-t border-gray-200 dark:border-gray-700">
        <a href="/" target="_blank" rel="noopener noreferrer" className="flex items-center px-4 py-2 text-sm font-medium text-gray-600 dark:text-gray-300 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700">
            <span className="material-icons mr-3">public</span>
            View Live Site
        </a>
      </div>
    </div>
  );
};

export default Sidebar;
