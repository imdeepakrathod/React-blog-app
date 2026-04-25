import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { SearchIcon, MenuIcon } from '../common/Icons';
import ThemeToggle from '../common/ThemeToggle';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
      setSearchQuery('');
    }
  };

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/categories', label: 'Categories' },
    { to: '/tags', label: 'Tags' },
    { to: '/about', label: 'About' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white dark:bg-gray-800 shadow-sm transition-colors duration-300">
      <div className="container mx-auto px-4">
        <nav className="flex items-center justify-between py-4">
          <Link to="/" className="text-2xl font-bold text-primary hover:text-secondary transition-colors">
            React Blog
          </Link>

          <button
            className="md:hidden p-2 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            <MenuIcon />
          </button>

          <ul className={`
            md:flex md:items-center md:space-x-6
            ${isMenuOpen
              ? 'fixed inset-x-0 top-16 bg-white dark:bg-gray-800 shadow-lg p-4 flex flex-col space-y-4 md:static md:shadow-none md:p-0 md:flex-row md:space-y-0'
              : 'hidden md:flex'
            }
          `}>
            {navLinks.map(({ to, label }) => (
              <li key={to}>
                <Link
                  to={to}
                  className="block text-gray-700 dark:text-gray-200 font-medium hover:text-primary dark:hover:text-primary transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <form className="hidden sm:flex items-center" onSubmit={handleSearch}>
              <input
                type="text"
                className="w-40 lg:w-48 px-3 py-2 rounded-l-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                placeholder="Search posts..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button
                type="submit"
                className="px-3 py-2 bg-primary text-white rounded-r-lg hover:bg-secondary transition-colors focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <SearchIcon />
              </button>
            </form>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;
