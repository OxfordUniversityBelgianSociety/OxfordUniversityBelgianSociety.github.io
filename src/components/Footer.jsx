import React, { useEffect, useState } from 'react';
import { SOCIETY_DATA } from '../data/societyData';

const archiveDateFormat = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'short',
  timeZone: 'Europe/London',
});

export default function Footer() {
  const { links } = SOCIETY_DATA.society;
  const previousTermCards = SOCIETY_DATA.previousTermCards || [];
  const [archiveOpen, setArchiveOpen] = useState(false);

  useEffect(() => {
    if (window.location.hash === '#previous-term-cards') {
      setArchiveOpen(true);
    }
    const handleHashChange = () => {
      if (window.location.hash === '#previous-term-cards') {
        setArchiveOpen(true);
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    if (!archiveOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setArchiveOpen(false);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [archiveOpen]);

  return (
    <footer className="site-footer">
      <div className="footer-container">
        <div className="footer-brand">
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
            <img src="/logos/logo-principal-avatar.png" alt="OUBS Logo" width="44" height="44" style={{ borderRadius: '8px', border: '1px solid rgba(255,255,255,0.2)', filter: 'drop-shadow(0 2px 6px rgba(0,0,0,0.3))' }} />
            <h3 style={{ margin: 0 }}>Oxford University Belgian Society (OUBS)</h3>
          </div>
          <p>
            Fostering cultural affinity, friendship, and academic connections between Belgium and the University of Oxford.
          </p>
          <div className="footer-motto">
            "L'union fait la force • Eendracht maakt macht"
          </div>
        </div>

        <div className="footer-col">
          <h4>Navigation</h4>
          <ul className="footer-links">
            <li><a href="#intro">Intro</a></li>
            <li><a href="#events">Events</a></li>
            <li><a href="#membership">Membership</a></li>
            <li><a href="#committee">Committee</a></li>
            <li><a href="#term-card">Term Card</a></li>
            <li><a href="#contacts">Contacts</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Key Links</h4>
          <ul className="footer-links">
            <li><a href={links.membershipForm} target="_blank" rel="noopener noreferrer">Membership Sign-Up</a></li>
            <li><a href={links.emailList} target="_blank" rel="noopener noreferrer">Newsletter Mailchimp</a></li>
            <li><a href={links.linktree} target="_blank" rel="noopener noreferrer">Official Linktree</a></li>
            {previousTermCards.length > 0 && (
              <li>
                <button
                  type="button"
                  className="footer-link-btn"
                  onClick={() => setArchiveOpen(true)}
                >
                  Previous Term Cards
                </button>
              </li>
            )}
          </ul>
        </div>

        <div className="footer-col">
          <h4>Social & Contact</h4>
          <ul className="footer-links">
            <li><a href={links.instagram} target="_blank" rel="noopener noreferrer">Instagram</a></li>
            <li><a href={links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn Page</a></li>
            <li><a href={links.facebook} target="_blank" rel="noopener noreferrer">Facebook Page</a></li>
            <li><a href={`mailto:${links.contactEmail}`}>{links.contactEmail}</a></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div>&copy; 2026 Oxford University Belgian Society (OUBS). All rights reserved.</div>
        <div>Designed for the Belgian student, researcher, and alumni community at Oxford.</div>
      </div>

      {archiveOpen && (
        <div
          className="archive-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="archive-modal-title"
          onClick={() => setArchiveOpen(false)}
        >
          <div className="archive-modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="archive-modal-header">
              <div>
                <span className="termcard-sub-header">OUBS Archive</span>
                <h3 id="archive-modal-title" className="archive-modal-title">Previous Term Cards</h3>
              </div>
              <button
                type="button"
                className="archive-modal-close"
                aria-label="Close previous term cards"
                onClick={() => setArchiveOpen(false)}
              >
                &times;
              </button>
            </div>

            <div className="archive-modal-body">
              {previousTermCards.map((card) => (
                <div key={card.id} className="archive-term-block">
                  <div className="archive-term-heading">
                    <h4>{card.term}</h4>
                    {card.description && <p>{card.description}</p>}
                  </div>

                  <div className="archive-events-list">
                    {card.events.map((evt) => (
                      <div key={evt.id} className="termcard-event-row archive-event-row">
                        <time className="termcard-event-date" dateTime={evt.date}>
                          {archiveDateFormat.formatToParts(new Date(`${evt.date}T12:00:00Z`)).map(({ type, value }) => (
                            type === 'day' || type === 'month' ? <span key={type} className={`termcard-date-${type}`}>{value}</span> : null
                          ))}
                        </time>
                        <div className="termcard-event-info">
                          <h4>{evt.title}</h4>
                          {evt.desc && <p>{evt.desc}</p>}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
