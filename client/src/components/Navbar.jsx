import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { HeartPulse, RefreshCw, Menu, X } from "lucide-react";
import { useCurrency } from "../context/CurrencyContext";

export default function Navbar() {
  const { currency, toggleCurrency } = useCurrency();
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <nav className={`navbar ${scrolled ? "navbar--scrolled" : ""}`} id="main-navbar">
      <div className="navbar-inner">
        <Link to="/" className="navbar-brand">
          <div className="logo-icon">
            <HeartPulse size={20} />
          </div>
          <span className="brand-text">Rogvedic</span>
        </Link>

        {/* Desktop nav */}
        <div className="navbar-links">
          <Link to="/" className={`navbar-link ${pathname === '/' ? 'active' : ''}`}>Home</Link>
          <Link to="/about" className={`navbar-link ${pathname === '/about' ? 'active' : ''}`}>About</Link>
          <Link to="/how-it-works" className={`navbar-link ${pathname === '/how-it-works' ? 'active' : ''}`}>How It Works</Link>
          <Link to="/contact" className={`navbar-link ${pathname === '/contact' ? 'active' : ''}`}>Contact</Link>

          <div className="navbar-divider" />

          <button className="currency-toggle" onClick={toggleCurrency}>
            <RefreshCw size={14} />
            {currency === "INR" ? "₹ INR" : "$ USD"}
          </button>

          <Link to="/get-quote" className="navbar-cta">Get Free Quote</Link>
        </div>

        {/* Mobile toggle */}
        <button
          className="navbar-mobile-toggle"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile drawer */}
      <div className={`navbar-mobile ${mobileOpen ? "navbar-mobile--open" : ""}`}>
        <Link to="/" className={`navbar-mobile-link ${pathname === '/' ? 'active' : ''}`}>Home</Link>
        <Link to="/about" className={`navbar-mobile-link ${pathname === '/about' ? 'active' : ''}`}>About</Link>
        <Link to="/how-it-works" className={`navbar-mobile-link ${pathname === '/how-it-works' ? 'active' : ''}`}>How It Works</Link>
        <Link to="/contact" className={`navbar-mobile-link ${pathname === '/contact' ? 'active' : ''}`}>Contact</Link>
        <div className="navbar-mobile-actions">
          <button className="currency-toggle" onClick={toggleCurrency}>
            <RefreshCw size={14} />
            {currency === "INR" ? "₹ INR" : "$ USD"}
          </button>
          <Link to="/get-quote" className="navbar-cta navbar-cta--mobile">Get Free Quote</Link>
        </div>
      </div>
    </nav>
  );
}
