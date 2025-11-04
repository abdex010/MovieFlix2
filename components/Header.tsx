import React, { useState } from 'react';

const Logo: React.FC = () => (
  <h1 className="text-2xl md:text-3xl font-extrabold text-white tracking-wider">
    <span className="text-red-600">Movie</span>Flix
  </h1>
);

const NavLink: React.FC<{ children: React.ReactNode; href: string, isSelected?: boolean }> = ({ children, href, isSelected = false }) => (
  <a href={href} className={`px-3 py-2 text-sm md:text-base font-medium transition-colors duration-200 ${isSelected ? 'text-white' : 'text-gray-400 hover:text-white'}`}>
    {children}
  </a>
);

const SearchIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
    </svg>
);

const CloseIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
    </svg>
);

const UserIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-gray-300 rounded-full" viewBox="0 0 24 24" fill="currentColor">
        <path fillRule="evenodd" d="M18.685 19.097A9.723 9.723 0 0021.75 12c0-5.385-4.365-9.75-9.75-9.75S2.25 6.615 2.25 12a9.723 9.723 0 003.065 7.097A9.716 9.716 0 0012 21.75a9.716 9.716 0 006.685-2.653zm-12.54-1.285A7.486 7.486 0 0112 15a7.486 7.486 0 015.855 2.812A8.224 8.224 0 0112 20.25a8.224 8.224 0 01-5.855-2.438zM15.75 9a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" clipRule="evenodd" />
    </svg>
);

interface HeaderProps {
    searchQuery: string;
    onSearchChange: (query: string) => void;
}

const Header: React.FC<HeaderProps> = ({ searchQuery, onSearchChange }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  return (
    <header className="bg-gradient-to-b from-[#141c24] to-[#0f171e] p-3 md:p-4 sticky top-0 z-50">
      <div className="container mx-auto flex items-center justify-between gap-4">
        <div className="flex items-center space-x-4 md:space-x-8">
          <Logo />
          <nav className={`hidden lg:flex items-center space-x-2 ${isSearchOpen ? 'hidden' : 'flex'}`}>
            <NavLink href="#" isSelected={true}>Accueil</NavLink>
            <NavLink href="#">Films</NavLink>
            <NavLink href="#">Séries</NavLink>
          </nav>
        </div>

        <div className="flex items-center flex-1 justify-end">
          {isSearchOpen ? (
            <div className="w-full max-w-sm sm:max-w-md ml-4 flex items-center bg-gray-800 rounded-md">
              <div className="pl-3 pointer-events-none text-gray-400">
                <SearchIcon />
              </div>
              <input
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="w-full bg-transparent p-2 text-white placeholder-gray-400 focus:outline-none"
                autoFocus
                aria-label="Search for movies"
              />
              <button
                onClick={() => {
                  setIsSearchOpen(false);
                  onSearchChange('');
                }}
                className="p-2 text-gray-400 hover:text-white"
                aria-label="Close search"
              >
                <CloseIcon />
              </button>
            </div>
          ) : (
            <div className="flex items-center space-x-3 md:space-x-5">
              <button onClick={() => setIsSearchOpen(true)} className="flex items-center space-x-2 p-2 rounded-md hover:bg-gray-700/50" aria-label="Open search">
                  <div className="text-gray-400"><SearchIcon /></div>
                  <span className="hidden sm:inline text-gray-400 text-sm md:text-base">Search</span>
              </button>
              <button className="hidden md:block bg-gray-700 hover:bg-gray-600 text-white font-semibold py-2 px-4 rounded-md text-sm transition-colors duration-200">
                  Try for free
              </button>
              <UserIcon />
              <button className="lg:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path></svg>
              </button>
            </div>
          )}
        </div>
      </div>
      {isMenuOpen && !isSearchOpen && (
          <nav className="lg:hidden mt-4 flex flex-col items-center space-y-2">
              <NavLink href="#" isSelected={true}>Accueil</NavLink>
              <NavLink href="#">Films</NavLink>
              <NavLink href="#">Séries</NavLink>
              <button className="bg-gray-700 hover:bg-gray-600 text-white font-semibold py-2 px-4 rounded-md text-sm transition-colors duration-200 w-full mt-2">
                Try for free
              </button>
          </nav>
      )}
    </header>
  );
};

export default Header;