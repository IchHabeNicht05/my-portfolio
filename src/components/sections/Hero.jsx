import React from 'react';
import './Hero.css';
import ScrollReveal from '../ui/RevealOnScroll';
import { ArrowRight, Terminal, Sparkles } from 'lucide-react';

const Hero = ({ onOpenInquiry }) => {
  const isAvailable = true;

  const handleScrollToProjects = (e) => {
    e.preventDefault();
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="hero">
      {/* Živá jantaro-fialová aura v pozadí */}
      <div className="raycast-aura" aria-hidden="true" />
      <div className="grid-pattern" aria-hidden="true" />

      <ScrollReveal direction="up" delay={0.1}>
        <div className="container hero-content">
          {/* Status Badge */}
          <div className="raycast-badge-wrapper">
            <div className="raycast-badge">
              <span
                className={`live-dot ${isAvailable ? 'available' : 'busy'}`}
                aria-hidden="true"
              />
              <span className="badge-text">
                {isAvailable ? 'Volná kapacita' : 'Kapacita naplněna'}
              </span>
            </div>
          </div>

          {/* Hlavní Headline s ohnivým gradientem */}
          <h1 className="hero-title">
            Kóduji digitální produkty <br />
            <span className="ember-text">s&nbsp;duší a extrémním výkonem.</span>
          </h1>

          <p className="hero-text">
            Full-Stack vývojář se zaměřením na React, TypeScript a Node.js. Spojuji taktilní mikromoderní UI, bleskovou architekturu a nekompromisní smysl pro každý pixel.
          </p>

          {/* Taktilní tlačítka */}
          <div className="hero-buttons">
            <button
              type="button"
              onClick={onOpenInquiry}
              className="btn-raycast-primary"
            >
              <Sparkles size={16} className="sparkle-icon" />
              <span>Zahájit projekt</span>
              <ArrowRight size={16} />
            </button>

            <a
              href="#projects"
              onClick={handleScrollToProjects}
              className="btn-raycast-secondary"
            >
              <Terminal size={15} />
              <span>Prohlédnout práce</span>
            </a>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
};

export default Hero;