import { useState } from "react";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-8 md:px-14 lg:px-20 h-16 flex items-center justify-between">
        {/* Desktop Left: Logo + Dev Stack */}
        <div className="hidden md:flex items-center gap-2">
          <span className="w-8 h-8 rounded-lg bg-pink-600 text-white font-bold flex items-center justify-center text-sm">
            DS
          </span>
          <a href="#home" className="text-xl font-bold text-gray-900">
            Dev <span className="text-pink-600">Stack</span>
          </a>
        </div>

        {/* Mobile Left: Hamburger Menu Icon */}
        <div className="flex md:hidden items-center">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle Menu"
            className="text-gray-700 text-2xl leading-none"
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>

        {/* Desktop Center: Nav Links */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-600">
          <a href="#home" className="hover:text-gray-900">
            Home
          </a>
          <a href="#technologies" className="hover:text-gray-900">
            Technologies
          </a>
          <a href="#projects" className="hover:text-gray-900">
            Projects
          </a>
          <a href="#about" className="hover:text-gray-900">
            About
          </a>
          <a href="#contact" className="hover:text-gray-900">
            Contact
          </a>
        </nav>

        {/* Mobile Center: Brand Logo */}
        <div className="flex md:hidden items-center gap-1.5">
          <span className="w-7 h-7 rounded-lg bg-pink-600 text-white font-bold flex items-center justify-center text-xs">
            DS
          </span>
          <a href="#home" className="text-lg font-bold text-gray-900">
            Dev <span className="text-pink-600">Stack</span>
          </a>
        </div>

        {/* Right: Sign In & Sign Up (Desktop + Mobile) */}
        <div className="flex items-center gap-3">
          <button className="text-sm font-medium text-gray-700 hover:text-gray-900 px-2 py-1">
            Sign In
          </button>
          <button className="text-sm font-medium bg-pink-600 text-white px-4 py-1.5 rounded-full hover:bg-pink-700">
            Sign Up
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Links */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 px-8 py-4 flex flex-col gap-3 text-sm font-medium text-gray-600">
          <a
            href="#home"
            onClick={() => setMenuOpen(false)}
            className="hover:text-gray-900"
          >
            Home
          </a>
          <a
            href="#technologies"
            onClick={() => setMenuOpen(false)}
            className="hover:text-gray-900"
          >
            Technologies
          </a>
          <a
            href="#projects"
            onClick={() => setMenuOpen(false)}
            className="hover:text-gray-900"
          >
            Projects
          </a>
          <a
            href="#about"
            onClick={() => setMenuOpen(false)}
            className="hover:text-gray-900"
          >
            About
          </a>
          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="hover:text-gray-900"
          >
            Contact
          </a>
        </div>
      )}
    </header>
  );
};

export default Navbar;

