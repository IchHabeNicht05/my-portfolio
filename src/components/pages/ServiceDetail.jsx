import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';
import { ArrowLeft, Check, Mail, Loader2, Sparkles, AlertCircle } from 'lucide-react';
import { ServicesData } from '../../data/servicesData';
import { sendToDiscord } from '../../utils/sendToDiscord';
import './ServiceDetail.css';

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] }
  }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.05 }
  }
};

const ServiceDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const service = ServicesData.find((s) => s.id === id);

  const [userName, setUserName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [emailStatus, setEmailStatus] = useState('idle'); // idle | sending | success | error
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  const handleBackToServices = () => {
    navigate('/', { state: { scrollTo: 'services' } });
  };

  if (!service) {
    return (
      <div className="sd-not-found">
        <h2 className="sd-title">Služba nenalezena</h2>
        <button type="button" onClick={handleBackToServices} className="btn-back-ghost">
          <ArrowLeft size={16} /> Zpět na služby
        </button>
      </div>
    );
  }

  const handleSendInquiry = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (!userName.trim()) {
      setErrorMsg('Prosím vyplňte vaše jméno.');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setErrorMsg('Prosím vyplňte platný e-mail.');
      return;
    }
    if (!message.trim()) {
      setErrorMsg('Prosím napište zprávu s detaily projektu.');
      return;
    }

    setEmailStatus('sending');

    try {
      await sendToDiscord({
        title: `🛠️ Poptávka služby: ${service.title}`,
        color: 3891199,
        fields: [
          { name: '👤 Jméno', value: userName, inline: true },
          { name: '✉️ Email', value: `\`${email}\``, inline: true },
          { name: '💰 Cena služby', value: service.price || 'Neuvedena', inline: true },
          { name: '📝 Zpráva', value: `>>> ${message}` },
          { name: '⚡ Rychlá akce', value: `[Napsat odpověď na e-mail](mailto:${email})` },
        ],
        footer: `Zdroj: ServiceDetail (${service.id})`,
      });

      setEmailStatus('success');
      setErrorMsg('');
    } catch (error) {
      console.error('Discord Error:', error);
      setEmailStatus('error');
      setErrorMsg('Nepodařilo se odeslat zprávu. Zkuste to prosím znovu.');
      setTimeout(() => setEmailStatus('idle'), 4000);
    }
  };

  const isDisabled = emailStatus === 'success' || emailStatus === 'sending';

  return (
    <section className="sd-section">
      <div className="sd-bg-glow" />

      <motion.div
        className="sd-container relative-z"
        initial="hidden"
        animate="visible"
        variants={staggerContainer}
      >
        <motion.div className="sd-top-bar" variants={fadeInUp}>
          <button type="button" onClick={handleBackToServices} className="btn-back-ghost">
            <ArrowLeft size={16} /> Zpět na služby
          </button>
        </motion.div>

        <div className="sd-layout-grid">
          <motion.div className="sd-content-column" variants={fadeInUp}>
            <div className="sd-header-badge">
              <service.icon size={18} className="sd-badge-icon" />
              <span>Detail služby</span>
            </div>

            <h1 className="sd-title">{service.title}</h1>
            <p className="sd-subtitle">{service.desc}</p>

            <div className="sd-divider" />

            <div className="sd-text-content">
              <h3>O co přesně jde?</h3>
              <p className="sd-long-desc">{service.longDesc}</p>
            </div>

            <div className="sd-features-section">
              <h3 className="sd-section-title">
                <Sparkles size={20} className="sparkle-icon" /> Co je zahrnuto v ceně:
              </h3>
              <div className="sd-features-grid">
                {service.features.map((feature, i) => (
                  <motion.div
                    key={i}
                    className="sd-feature-card"
                    whileHover={{ y: -3, transition: { duration: 0.2 } }}
                  >
                    <div className="sd-check-circle">
                      <Check size={14} />
                    </div>
                    <span>{feature}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div className="sd-sidebar-column" variants={fadeInUp}>
            <div className="sd-sticky-card">
              <div className="sd-price-banner">
                <span className="sd-price-label">Předpokládaná cena</span>
                <span className="sd-price">{service.price}</span>
              </div>

              <form className="sd-form-wrapper" onSubmit={handleSendInquiry} noValidate>
                <h3 className="sd-form-title">Poptat tuto službu</h3>
                <p className="sd-form-subtitle">
                  Napište mi detaily a obratem se vám ozvu s dalším postupem.
                </p>

                <div className="sd-form-group">
                  <label htmlFor="sd_name">Vaše Jméno</label>
                  <input
                    id="sd_name"
                    name="user_name"
                    type="text"
                    placeholder="Jan Novák"
                    className="sd-input"
                    value={userName}
                    onChange={(e) => {
                      setUserName(e.target.value);
                      if (errorMsg) setErrorMsg('');
                    }}
                    disabled={isDisabled}
                  />
                </div>

                <div className="sd-form-group">
                  <label htmlFor="sd_email">Váš Email</label>
                  <input
                    id="sd_email"
                    name="user_email"
                    type="email"
                    placeholder="vas@email.cz"
                    className="sd-input"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errorMsg) setErrorMsg('');
                    }}
                    disabled={isDisabled}
                  />
                </div>

                <div className="sd-form-group">
                  <label htmlFor="sd_message">Detail projektu / Zpráva</label>
                  <textarea
                    id="sd_message"
                    name="message"
                    rows="4"
                    placeholder={`Dobrý den, mám zájem o ${service.title}...`}
                    className="sd-textarea"
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (errorMsg) setErrorMsg('');
                    }}
                    disabled={isDisabled}
                  />
                </div>

                {errorMsg && (
                  <div className="sd-error-banner" role="alert">
                    <AlertCircle size={15} />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <motion.button
                  type="submit"
                  className={`btn-submit ${emailStatus}`}
                  disabled={isDisabled}
                  whileTap={{ scale: 0.98 }}
                >
                  {emailStatus === 'idle' && (
                    <>
                      <span>Odeslat poptávku</span> <Mail size={18} />
                    </>
                  )}
                  {emailStatus === 'sending' && (
                    <>
                      <span>Odesílám...</span> <Loader2 size={18} className="sd-spin" />
                    </>
                  )}
                  {emailStatus === 'success' && (
                    <>
                      <span>Odesláno</span> <Check size={18} />
                    </>
                  )}
                  {emailStatus === 'error' && (
                    <>
                      <span>Chyba, zkuste to znovu</span>
                    </>
                  )}
                </motion.button>
              </form>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default ServiceDetail;