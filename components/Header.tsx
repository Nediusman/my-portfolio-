
import React, { useState } from 'react';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { href: '#about', label: 'About' },
    { href: '#skills', label: 'Skills' },
    { href: '#projects', label: 'Projects' },
    { href: '#contact', label: 'Contact' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#0a192f]/80 backdrop-blur-md">
      <div className="container mx-auto px-6 md:px-12 py-4 flex justify-between items-center">
        <a href="#" className="text-xl font-bold text-[#64ffda]">
          NUH.
        </a>
        <nav className="hidden md:flex space-x-8 items-center">
          {navLinks.map((link, index) => (
            <a key={index} href={link.href} className="text-[#ccd6f6] hover:text-[#64ffda] transition-colors duration-300">
              <span className="text-[#64ffda]">0{index + 1}.</span> {link.label}
            </a>
          ))}
        </nav>
        <div className="md:hidden">
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-[#64ffda] focus:outline-none">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"}></path>
            </svg>
          </button>
        </div>
      </div>
      {isMenuOpen && (
        <div className="md:hidden bg-[#112240] flex flex-col items-center py-4">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setIsMenuOpen(false)} className="py-2 text-lg text-[#ccd6f6] hover:text-[#64ffda] transition-colors duration-300">
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
};

export default Header;
