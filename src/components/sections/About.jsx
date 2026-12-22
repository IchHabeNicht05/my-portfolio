import React, { useState, useEffect, useRef } from 'react';
import { STATS } from '../../data/statsData';
import ScrollReveal from '../ui/RevealOnScroll';
import './About.css';
import {
  ArrowRight,
  FileText,
  CheckCircle,
  Terminal,
  Globe,
  Gauge,
} from 'lucide-react';

// Pomocná komponenta pro animaci čísel při skrolování
const AnimatedNumber = ({ value, duration = 1800 }) => {
  const [displayValue, setDisplayValue] = useState('0');
  const ref = useRef(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);

          // Extrakce předpony, čísla a přípony (např. "> 99%" -> prefix: "> ", num: 99, suffix: "%")
          const match = String(value).match(/^([^0-9.,]*)([0-9.,]+)(.*)$/);
          if (!match) {
            setDisplayValue(value);
            return;
          }

          const prefix = match[1] || '';
          const rawNumStr = match[2].replace(',', '.');
          const suffix = match[3] || '';
          const targetNum = parseFloat(rawNumStr);
          const isDecimal = rawNumStr.includes('.');
          const decimalPlaces = isDecimal ? rawNumStr.split('.')[1].length : 0;

          let startTime = null;

          const animate = (currentTime) => {
            if (!startTime) startTime = currentTime;
            const progress = Math.min((currentTime - startTime) / duration, 1);

            // Easing funkce: easeOutExpo (rychlý start, jemný dojezd)
            const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
            const currentNum = targetNum * easeProgress;

            const formattedNum = isDecimal
              ? currentNum.toFixed(decimalPlaces)
              : Math.floor(currentNum).toLocaleString('cs-CZ');

            setDisplayValue(`${prefix}${formattedNum}${suffix}`);

            if (progress < 1) {
              requestAnimationFrame(animate);
            } else {
              setDisplayValue(value); // Na konci vždy přesný původní text
            }
          };

          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [value, duration, hasAnimated]);

  return <span ref={ref}>{displayValue}</span>;
};

const LIGHTHOUSE_METRICS = [
  { label: 'Performance', score: 100 },
  { label: 'Accessibility', score: 100 },
  { label: 'Best Practices', score: 100 },
  { label: 'SEO', score: 100 },
];

const About = () => {
  const handleScrollToContact = (e) => {
    e.preventDefault();
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="about" className="about-section">
      <div className="about-ambient-glow" aria-hidden="true" />

      <ScrollReveal direction="up" delay={0.1}>
        <div className="container about-container">
          <div className="about-header-center">
            <h2 className="about-title-pro">
              Architektura. <span className="ember-text-gradient">Výkon. Spolehlivost.</span>
            </h2>
          </div>

          {/* BENTO GRID */}
          <div className="bento-grid">
            {/* KARTA 1: BIO (7 sloupců) */}
            <div className="bento-card bento-bio">
              <div>
                <h3 className="bento-card-title">Technické zázemí pro váš byznys</h3>
                <p className="about-desc-pro">
                  Pomáhám firmám a startupům stavět prémiové digitální produkty. Můj přístup stojí na maximální efektivitě, čisté architektuře a striktním dodržování moderních standardů. Tvořím škálovatelné nástroje, které mají reálný dopad na váš růst.
                </p>

                <div className="expertise-grid">
                  <div className="expertise-item-pro">
                    <CheckCircle size={15} className="check-icon" />
                    <span>Výkonné webové aplikace</span>
                  </div>
                  <div className="expertise-item-pro">
                    <CheckCircle size={15} className="check-icon" />
                    <span>E-shopy & Interní systémy</span>
                  </div>
                  <div className="expertise-item-pro">
                    <CheckCircle size={15} className="check-icon" />
                    <span>Škálovatelná architektura</span>
                  </div>
                  <div className="expertise-item-pro">
                    <CheckCircle size={15} className="check-icon" />
                    <span>Taktilní UX/UI design</span>
                  </div>
                </div>
              </div>

              <div className="about-buttons-pro">
                <a
                  href="#contact"
                  onClick={handleScrollToContact}
                  className="btn-raycast-primary"
                >
                  <span>Navázat spolupráci</span>
                  <ArrowRight size={15} />
                </a>
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-raycast-secondary"
                >
                  <FileText size={15} />
                  <span>Stáhnout CV</span>
                </a>
              </div>
            </div>

            {/* KARTA 2: TERMINAL SIMULATOR S LIGHTHOUSE SKÓRE (5 sloupců) */}
            <div className="bento-card bento-code">
              <div className="code-window">
                <div className="window-header">
                  <div className="window-dots">
                    <span className="dot dot-red" />
                    <span className="dot dot-yellow" />
                    <span className="dot dot-green" />
                  </div>
                  <div className="window-title">
                    <Terminal size={12} />
                    <span>audit.config.ts</span>
                  </div>
                </div>
                <div className="window-body">
                  <pre>
                    <code>
                      <span className="k code-bold">export const</span>{' '}
                      <span className="f">LighthouseScore</span> = <span className="b">{'{'}</span>
                      <span className="indent">
                        <span className="p">performance:</span>{' '}
                        <span className="s code-bold text-emerald">100</span>,
                      </span>
                      <span className="indent">
                        <span className="p">accessibility:</span>{' '}
                        <span className="s code-bold text-emerald">100</span>,
                      </span>
                      <span className="indent">
                        <span className="p">best_practices:</span>{' '}
                        <span className="s code-bold text-emerald">100</span>,
                      </span>
                      <span className="indent">
                        <span className="p">seo:</span>{' '}
                        <span className="s code-bold text-emerald">100</span>,
                      </span>
                      <span className="indent">
                        <span className="p">agentic_browsing:</span>{' '}
                        <span className="s">&apos;3/3&apos;</span>
                      </span>
                      <span className="b">{'}'}</span>;
                    </code>
                  </pre>
                </div>
              </div>
            </div>

            {/* KARTA 3: LOCATION & AVAILABILITY (5 sloupců) */}
            <div className="bento-card bento-location">
              <div className="location-content">
                <div className="globe-box">
                  <Globe size={20} />
                </div>
                <div>
                  <h4 className="card-sub-title">Česká republika & Remote</h4>
                  <p className="card-sub-desc">Dostupný pro klienty globálně (UTC+1).</p>
                </div>
              </div>
            </div>

            {/* KARTA 4: ZERO COMPROMISE + LIGHTHOUSE METRIKY (7 sloupců) */}
            <div className="bento-card bento-feature">
              <div className="lighthouse-icon-box">
                <Gauge size={20} />
              </div>
              <div className="feature-text-content">
                <div className="feature-title-row">
                  <h4 className="card-sub-title">Zero Compromise Standard</h4>
                  <span className="lighthouse-mini-pill">4× 100 Google Lighthouse</span>
                </div>
                <p className="card-sub-desc">
                  Rychlost načtení do 0.3s, 0ms render-blocking a maximální skóre přístupnosti i SEO.
                </p>
                <div className="lighthouse-badges-row">
                  {LIGHTHOUSE_METRICS.map((m) => (
                    <span key={m.label} className="lighthouse-metric-chip">
                      <span className="chip-score">{m.score}</span>
                      <span className="chip-label">{m.label}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* STATISTIKY S VYLEPŠENOU ANIMACÍ */}
          <div className="stats-wrapper-pro">
            <div className="stats-grid-pro">
              {STATS.map((stat, index) => (
                <div
                  key={stat.id}
                  className="stat-card-pro"
                  style={{ '--stagger': `${index * 0.08}s` }}
                >
                  <div className="stat-top-glow" aria-hidden="true" />
                  <h3 className="stat-num">
                    <AnimatedNumber value={stat.number} duration={1800} />
                  </h3>
                  <p className="stat-txt">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
};

export default About;