import { useRef } from 'react';
import useReveal from '../hooks/useReveal.js';

const FEATURES = [
  { icon: 'speedometer2', title: 'Lightning fast', text: 'Open, capture and organize in milliseconds. SoftLand is optimized for speed on every device.' },
  { icon: 'shield-lock', title: 'Private & secure', text: 'End-to-end encryption and biometric lock keep your data safe and visible only to you.' },
  { icon: 'arrow-repeat', title: 'Instant sync', text: 'Start on your phone and continue on your tablet or laptop. Everything stays in perfect sync.' },
  { icon: 'bell', title: 'Smart reminders', text: 'Gentle nudges at the right time and place, so nothing important ever slips through.' },
  { icon: 'people', title: 'Team collaboration', text: 'Share lists, assign tasks and chat with teammates without leaving the app.' },
  { icon: 'palette', title: 'Beautiful themes', text: 'Switch between light, dark and custom accent colors to make SoftLand truly yours.' }
];

export default function Features() {
  const root = useRef(null);
  useReveal(root);

  return (
    <section className="section" id="features" ref={root}>
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow">Features</span>
          <h2>Everything you need, nothing you don't</h2>
          <p>Powerful tools wrapped in a clean interface, designed to help you get more done with less effort.</p>
        </div>

        <div className="row g-4" data-stagger>
          {FEATURES.map((f) => (
            <div className="col-md-6 col-lg-4" key={f.title}>
              <div className="feature-card">
                <span className="feature-icon"><i className={`bi bi-${f.icon}`} /></span>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}