import { useRef, useState } from 'react';
import useReveal from '../hooks/useReveal.js';
import AnimatedNumber from './AnimatedNumber.jsx';

const PLANS = [
  {
    name: 'Starter', desc: 'For individuals getting started.', monthly: 0, yearly: 0,
    features: [['Unlimited personal tasks', true], ['3 active projects', true], ['Basic reminders', true], ['Advanced insights', false]],
    cta: 'Get started', variant: 'outline'
  },
  {
    name: 'Pro', desc: 'For power users who want it all.', monthly: 12, yearly: 10, featured: true,
    features: [['Everything in Starter', true], ['Unlimited projects', true], ['Advanced insights', true], ['Priority support', true]],
    cta: 'Start free trial', variant: 'primary'
  },
  {
    name: 'Team', desc: 'For teams that move fast together.', monthly: 29, yearly: 23,
    features: [['Everything in Pro', true], ['Up to 20 members', true], ['Admin controls', true], ['Shared workspaces', true]],
    cta: 'Contact sales', variant: 'outline'
  }
];

export default function Pricing() {
  const root = useRef(null);
  const [yearly, setYearly] = useState(false);
  useReveal(root);

  return (
    <section className="section section--tint" id="pricing" ref={root}>
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow">Pricing</span>
          <h2>Simple, transparent pricing</h2>
          <p>Start for free and upgrade when you're ready. Cancel anytime.</p>

          <div className="billing-toggle" role="group" aria-label="Billing period">
            <button type="button" className={!yearly ? 'active' : ''} onClick={() => setYearly(false)}>Monthly</button>
            <button type="button" className={yearly ? 'active' : ''} onClick={() => setYearly(true)}>
              Yearly <small>-20%</small>
            </button>
          </div>
        </div>

        <div className="row g-4 justify-content-center align-items-stretch" data-stagger>
          {PLANS.map((p) => (
            <div className="col-md-6 col-lg-4" key={p.name}>
              <div className={`price-card ${p.featured ? 'price-card--featured' : ''}`}>
                {p.featured && <span className="price-ribbon">Most popular</span>}
                <h3>{p.name}</h3>
                <p className="price-desc">{p.desc}</p>
                <div className="price">
                  <sup>$</sup>
                  <span className="amount"><AnimatedNumber value={yearly ? p.yearly : p.monthly} /></span>
                  <small>/mo</small>
                </div>
                <ul>
                  {p.features.map(([label, on]) => (
                    <li key={label} className={on ? '' : 'off'}>
                      <i className={`bi ${on ? 'bi-check2' : 'bi-x'}`} /> {label}
                    </li>
                  ))}
                </ul>
                <a href="#download" className={`btn w-100 ${p.variant === 'primary' ? 'btn-sl-primary' : 'btn-sl-outline'}`}>
                  {p.cta}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}