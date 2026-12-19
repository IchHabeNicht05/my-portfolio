import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import InquiryModal from './InquiryModal';
import CommandPalette from '../ui/CommandPalette';
import './Navbar.css';
import { Github, Linkedin, ArrowUpRight, Menu, X, Search } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Domů', href: 'hero' },
  { label: 'O mně', href: 'about' },
  { label: 'Zkušenosti', href: 'experience' },
  { label: 'Projekty', href: 'projects' },
  { label: 'Služby', href: 'services' },
  { label: 'Workflow', href: 'workflow' },
  { label: 'FAQ', href: 'faq' },
  { label: 'Recenze', href: 'reviews' },
  { label: 'Kontakt', href: 'contact' },
];

const Navbar = () => {
  const [time, setTime] = useState(new Date());
  const [isInquiryOpen, setIsInquiryOpen] = useState(false);
  const [isCmdOpen, setIsCmdOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();

  // Aktualizace času každou minutu
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  // Globální klávesová zkratka Cmd+K / Ctrl+K pro Command Palette
  useEffect(() => {
    const handleGlobalKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCmdOpen((prev) => !prev);
      }
    };

    window.addEventListener('keydown', handleGlobalKey);
    return () => window.removeEventListener('keydown', handleGlobalKey);
  }, []);

  const formattedTime = time.toLocaleTimeString('cs-CZ', {
    timeZone: 'Europe/Prague',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });

  const handleNavClick = (e, targetId) => {
    e.preventDefault();
    setIsMobileMenuOpen(false); // Po kliknutí zavře mobilní nabídku

    if (location.pathname !== '/') {
      navigate('/', { state: { scrollTo: targetId } });
    } else {
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <header className="navbar-wrapper">
      <nav className="navbar-container">

        {/* LEVÁ ČÁST - LOGO + LOKACE */}
        <div className="nav-left">
          <a
            href="/"
            onClick={(e) => handleNavClick(e, 'hero')}
            className="nav-logo"
            aria-label="Přejít na hlavní stránku"
          >
            Martin<span className="highlight">.</span>dev
          </a>

          <div className="nav-location-divider"></div>
          <div className="nav-location">
            <span className="location-city">Prague</span>
            <span className="location-time">{formattedTime}</span>
          </div>
        </div>

        {/* PROSTŘEDNÍ ČÁST (DESKTOP) */}
        <div className="nav-center">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={`/#${item.href}`}
              onClick={(e) => handleNavClick(e, item.href)}
              className="nav-link"
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* PRAVÁ ČÁST - COMMAND PALETTE, SOCIÁLNÍ SÍTĚ, AKCE & HAMBURGER */}
        <div className="nav-right">
          <button
            type="button"
            onClick={() => setIsCmdOpen(true)}
            className="nav-cmd-btn"
            aria-label="Otevřít vyhledávání (Cmd+K)"
            title="Hledat (⌘K / Ctrl+K)"
          >
            <Search size={13} strokeWidth={2.2} />
            <kbd>⌘K</kbd>
          </button>

          <div className="social-icons">
            <a
              href="https://github.com/IchHabeNicht05"
              target="_blank"
              rel="noreferrer"
              className="nav-icon"
              aria-label="GitHub"
            >
              <Github size={17} strokeWidth={2} />
            </a>
            <a
              href="https://www.linkedin.com/in/martin-habenicht-bbb22a3a1/"
              target="_blank"
              rel="noreferrer"
              className="nav-icon"
              aria-label="LinkedIn"
            >
              <Linkedin size={17} strokeWidth={2} />
            </a>
          </div>

          <div className="divider"></div>

          <button
            onClick={() => setIsInquiryOpen(true)}
            className="nav-btn-contact"
            aria-label="Otevřít poptávkový formulář"
          >
            <span>Poptat</span>
            <ArrowUpRight size={15} strokeWidth={2.5} />
          </button>

          {/* HAMBURGER TLAČÍTKO */}
          <button
            className="mobile-toggle"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Přepnout menu"
          >
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

      </nav>

      {/* MOBILNÍ ROZBALOVACÍ MENU */}
      {isMobileMenuOpen && (
        <div className="mobile-menu">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={`/#${item.href}`}
              onClick={(e) => handleNavClick(e, item.href)}
              className="mobile-nav-link"
            >
              {item.label}
            </a>
          ))}
        </div>
      )}

      {/* POPTÁVKOVÝ MODAL */}
      <InquiryModal
        isOpen={isInquiryOpen}
        onClose={() => setIsInquiryOpen(false)}
      />

      {/* COMMAND PALETTE (⌘K / Ctrl+K) */}
      <CommandPalette
        isOpen={isCmdOpen}
        onClose={() => setIsCmdOpen(false)}
        onOpenInquiry={() => setIsInquiryOpen(true)}
      />
    </header>
  );
};

export default Navbar;