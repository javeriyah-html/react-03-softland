import { useRef } from 'react';
import useReveal from '../hooks/useReveal.js';
import StoreButtons from './StoreButtons.jsx';

export default function Download() {
  const root = useRef(null);
  useReveal(root);

  return (
    <section className="cta" id="download" ref={root}>
      <div className="container">
        <div className="cta__box reveal">
          <div className="row align-items-center gy-4">
            <div className="col-lg-8 text-center text-lg-start">
              <h2>Ready to take control of your day?</h2>
              <p>Join over a million people who use SoftLand to plan smarter and achieve more. Download it today, it's free.</p>
            </div>
            <div className="col-lg-4">
              <div className="d-flex flex-column gap-3 align-items-center align-items-lg-end">
                <StoreButtons light />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}