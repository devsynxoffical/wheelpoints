import { useState, useEffect } from 'react';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menu when clicking a link
  const handleLinkClick = () => setMenuOpen(false);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  return (
    <nav className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
      <div className="container navbar-container">
        <a href="#" className="navbar-logo">
          <span className="logo-icon">🚗</span>
          <span className="logo-text">Wheel<span className="logo-highlight">Points</span></span>
        </a>

        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
          <span className={`hamburger ${menuOpen ? 'open' : ''}`}></span>
        </button>

        {/* Overlay for mobile */}
        {menuOpen && <div className="nav-overlay" onClick={() => setMenuOpen(false)}></div>}

        <div className={`nav-menu ${menuOpen ? 'active' : ''}`}>
          <ul className="navbar-links">
            <li><a href="#home" className="active" onClick={handleLinkClick}>Home</a></li>
            <li><a href="#used-cars" onClick={handleLinkClick}>Used Cars</a></li>
            <li><a href="#new-cars" onClick={handleLinkClick}>New Cars</a></li>
            <li><a href="#bikes" onClick={handleLinkClick}>Bikes</a></li>
            <li><a href="#auto-parts" onClick={handleLinkClick}>Auto Parts</a></li>
            <li><a href="#blog" onClick={handleLinkClick}>Blog</a></li>
            <li><a href="#forums" onClick={handleLinkClick}>Forums</a></li>
          </ul>

          <div className="navbar-actions">
            <button className="btn btn-outline">Sign In</button>
            <button className="btn btn-primary">
              <span>+</span> Post an Ad
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
