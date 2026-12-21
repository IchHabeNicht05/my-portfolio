import React, { useState, useEffect, useMemo, useRef } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  Search,
  FolderGit2,
  ArrowRight,
  Compass,
  Send,
  Layers,
  CornerDownLeft,
} from 'lucide-react';
import { ProjectsData } from '../../data/projectsData';
import './CommandPalette.css';

const SECTIONS = [
  { id: 'hero', label: 'Domů', group: 'Navigace' },
  { id: 'about', label: 'O mně', group: 'Navigace' },
  { id: 'experience', label: 'Zkušenosti', group: 'Navigace' },
  { id: 'projects', label: 'Projekty', group: 'Navigace' },
  { id: 'services', label: 'Služby', group: 'Navigace' },
  { id: 'workflow', label: 'Workflow', group: 'Navigace' },
  { id: 'faq', label: 'FAQ', group: 'Navigace' },
  { id: 'contact', label: 'Kontakt', group: 'Navigace' },
];

const FILTERS = [
  { id: 'all', label: 'Všechny projekty' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'backend', label: 'Backend' },
  { id: 'saas', label: 'SaaS aplikace' },
  { id: 'ecommerce', label: 'E-commerce' },
  { id: 'security', label: 'Bezpečnost & Auth' },
  { id: 'video', label: 'Video & Motion' },
];

const CommandPalette = ({ isOpen, onClose, onOpenInquiry }) => {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef(null);
  const listRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  // Focus na input a reset při otevření
  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [isOpen]);

  // Zamknout scroll stránky na pozadí (včetně kolečka myši a dotyku mimo seznam)
  useEffect(() => {
    if (!isOpen) return;

    const originalBodyOverflow = document.body.style.overflow;
    const originalHtmlOverflow = document.documentElement.style.overflow;

    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    const preventBackgroundScroll = (e) => {
      // Povolíme scrollování jen uvnitř samotného seznamu (.cmd-list)
      if (listRef.current && listRef.current.contains(e.target)) {
        return;
      }
      e.preventDefault();
    };

    window.addEventListener('wheel', preventBackgroundScroll, { passive: false });
    window.addEventListener('touchmove', preventBackgroundScroll, { passive: false });

    return () => {
      document.body.style.overflow = originalBodyOverflow;
      document.documentElement.style.overflow = originalHtmlOverflow;
      window.removeEventListener('wheel', preventBackgroundScroll);
      window.removeEventListener('touchmove', preventBackgroundScroll);
    };
  }, [isOpen]);

  // Při posouvání šipkami (↑/↓) udržet aktivní položku viditelnou uvnitř seznamu
  useEffect(() => {
    if (!isOpen || !listRef.current) return;
    const activeEl = listRef.current.querySelector('.cmd-item.active');
    if (activeEl) {
      activeEl.scrollIntoView({ block: 'nearest' });
    }
  }, [activeIndex, isOpen]);

  // Vyhledávání v akcích, sekcích, filtrech i projektech
  const results = useMemo(() => {
    const q = query.trim().toLowerCase();

    const quickActions = [
      {
        id: 'action-inquiry',
        label: 'Otevřít poptávkový formulář',
        sub: 'Nová zakázka / konzultace',
        icon: Send,
        group: 'Akce',
        action: () => onOpenInquiry?.(),
      },
    ];

    const projectItems = ProjectsData.map((p) => ({
      id: `proj-${p.id}`,
      label: p.title,
      sub: `${p.category} • ${(p.tech || []).slice(0, 3).join(', ')}`,
      icon: FolderGit2,
      group: 'Projekty',
      searchText: `${p.title} ${p.category} ${(p.tech || []).join(' ')}`.toLowerCase(),
      action: () => navigate(`/project/${p.slug || p.id}`),
    }));

    const filterItems = FILTERS.map((f) => ({
      id: `filter-${f.id}`,
      label: `Filtrovat: ${f.label}`,
      sub: 'Přejít na sekci Projekty',
      icon: Layers,
      group: 'Kategorie',
      searchText: `${f.label} ${f.id} filtr kategorie`.toLowerCase(),
      action: () => {
        navigate(`/?category=${f.id}#projects`);
        setTimeout(() => {
          document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
        }, 60);
      },
    }));

    const navItems = SECTIONS.map((s) => ({
      id: `nav-${s.id}`,
      label: s.label,
      sub: 'Sekce na stránce',
      icon: Compass,
      group: 'Navigace',
      searchText: `${s.label} ${s.id}`.toLowerCase(),
      action: () => {
        if (location.pathname !== '/') {
          navigate('/', { state: { scrollTo: s.id } });
        } else {
          document.getElementById(s.id)?.scrollIntoView({ behavior: 'smooth' });
        }
      },
    }));

    const all = [...quickActions, ...projectItems, ...filterItems, ...navItems];
    if (!q) {
      return [
        ...quickActions,
        ...projectItems.slice(0, 5),
        ...filterItems.slice(0, 4),
        ...navItems.slice(0, 4),
      ];
    }

    return all.filter((item) =>
      (item.searchText || item.label.toLowerCase()).includes(q)
    );
  }, [query, navigate, location.pathname, onOpenInquiry]);

  // Ovládání klávesnicí (ArrowUp, ArrowDown, Enter, Escape)
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (prev + 1) % Math.max(results.length, 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) => (prev - 1 + results.length) % Math.max(results.length, 1));
      } else if (e.key === 'Enter' && results[activeIndex]) {
        e.preventDefault();
        results[activeIndex].action();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, results, activeIndex, onClose]);

  if (!isOpen) return null;

  return createPortal(
    <div
      className="cmd-overlay"
      style={{
        backdropFilter: 'blur(14px)',
        WebkitBackdropFilter: 'blur(14px)',
      }}
      onClick={onClose}
    >
      <div
        className="cmd-container"
        onClick={(e) => e.stopPropagation()}
        data-lenis-prevent
      >
        <div className="cmd-search-bar">
          <Search size={18} className="cmd-search-icon" />
          <input
            ref={inputRef}
            type="text"
            placeholder="Hledat projekty (např. Prisma, Security), sekce nebo akce..."
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
          />
          <kbd className="cmd-kbd-esc">ESC</kbd>
        </div>

        <div className="cmd-list" ref={listRef} data-lenis-prevent>
          {results.length === 0 ? (
            <div className="cmd-empty">Nic nenalezeno pro „{query}“.</div>
          ) : (
            results.map((item, idx) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`cmd-item ${idx === activeIndex ? 'active' : ''}`}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => {
                    item.action();
                    onClose();
                  }}
                >
                  <div className="cmd-item-left">
                    <div className="cmd-icon-box">
                      <Icon size={15} />
                    </div>
                    <div className="cmd-item-text">
                      <span className="cmd-item-label">{item.label}</span>
                      <span className="cmd-item-sub">{item.sub}</span>
                    </div>
                  </div>
                  <div className="cmd-item-right">
                    <span className="cmd-group-pill">{item.group}</span>
                    <ArrowRight size={14} className="cmd-arrow" />
                  </div>
                </button>
              );
            })
          )}
        </div>

        <div className="cmd-footer">
          <span><kbd>↑</kbd><kbd>↓</kbd> pohyb</span>
          <span><kbd><CornerDownLeft size={11} /></kbd> otevřít</span>
          <span><kbd>ESC</kbd> zavřít</span>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default CommandPalette;