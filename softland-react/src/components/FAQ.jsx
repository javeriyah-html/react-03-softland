import { useRef } from 'react';
import useReveal from '../hooks/useReveal.js';

const FAQS = [
  { q: 'Is SoftLand really free to use?', a: 'Yes. The Starter plan is free forever and includes everything you need to get organized. You can upgrade to Pro or Team any time for advanced features.' },
  { q: 'Which devices are supported?', a: 'SoftLand runs on iOS 15+ and Android 9+, and also has a web app that works in all modern browsers. Your data syncs across all of them.' },
  { q: 'How is my data protected?', a: 'All data is encrypted in transit and at rest. You can also enable biometric lock, and you can export or delete your data whenever you like.' },
  { q: 'Can I cancel my subscription anytime?', a: "Absolutely. There are no contracts or hidden fees. Cancel in two taps from the settings screen and keep access until the end of your billing period." },
  { q: 'Does SoftLand work offline?', a: "Yes. You can create and edit tasks without a connection, and everything syncs automatically as soon as you're back online." }
];

export default function FAQ() {
  const root = useRef(null);
  useReveal(root);

  return (
    <section className="section" id="faq" ref={root}>
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow">FAQ</span>
          <h2>Frequently asked questions</h2>
          <p>Can't find the answer you're looking for? Reach out to our friendly team.</p>
        </div>

        <div className="row justify-content-center">
          <div className="col-lg-8 reveal">
            {/* Bootstrap accordion (behaviour comes from the Bootstrap JS bundle) */}
            <div className="accordion sl-accordion" id="faqAccordion">
              {FAQS.map((item, i) => {
                const id = `faq${i + 1}`;
                const first = i === 0;
                return (
                  <div className="accordion-item" key={id}>
                    <h3 className="accordion-header">
                      <button
                        className={first ? 'accordion-button' : 'accordion-button collapsed'}
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target={`#${id}`}
                        aria-expanded={first}
                        aria-controls={id}
                      >
                        {item.q}
                      </button>
                    </h3>
                    <div id={id} className={first ? 'accordion-collapse collapse show' : 'accordion-collapse collapse'} data-bs-parent="#faqAccordion">
                      <div className="accordion-body">{item.a}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}