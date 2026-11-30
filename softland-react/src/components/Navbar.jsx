import { useEffect, useState } from 'react';

const LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'features', label: 'Features' },
  { id: 'showcase', label: 'Showcase' },
  { id: 'testimonials', label: 'Reviews' },
  { id: 'pricing', label: 'Pricing' },
  { id: 'faq', label: 'FAQ' }
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');

  // Sticky navbar: solid background after scrolling
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Highlight the link of the section currently in view
  useEffect(() => {
    const ids = [...LINKS.map((l) => l.id), 'download'];
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-35% 0px -60% 0px' }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const close = () => setOpen(false);

  return (
    <nav className={`navbar navbar-expand-lg fixed-top sl-navbar ${scrolled || open ? 'is-scrolled' : ''}`}>
      <div className="container">
        <a className="navbar-brand sl-brand" href="#home" onClick={close}>
          <span className="sl-brand__icon"><i className="bi bi-lightning-charge-fill" /></span>SoftLand
        </a>

        <button
          className="navbar-toggler"
          type="button"
          aria-controls="navMenu"
          aria-expanded={open}
          aria-label="Toggle navigation"
          onClick={() => setOpen((o) => !o)}
        >
          <span className="navbar-toggler-icon" />
        </button>

        <div className={`collapse navbar-collapse ${open ? 'show' : ''}`} id="navMenu">
          <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-1">
            {LINKS.map((l) => (
              <li className="nav-item" key={l.id}>
                <a className={`nav-link ${active === l.id ? 'active' : ''}`} href={`#${l.id}`} onClick={close}>
                  {l.label}
                </a>
              </li>
            ))}
            <li className="nav-item ms-lg-3 mt-3 mt-lg-0">
              <a className="btn btn-sl-nav" href="#download" onClick={close}>Get the App</a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}