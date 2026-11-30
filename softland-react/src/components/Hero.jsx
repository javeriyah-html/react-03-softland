import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import StoreButtons from './StoreButtons.jsx';
import AnimatedNumber from './AnimatedNumber.jsx';
import { Phone, DashboardScreen, InsightsScreen } from './PhoneScreens.jsx';

export default function Hero() {
  const root = useRef(null);

  // Entrance animations + floating loops
  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const ctx = gsap.context(() => {
      gsap.timeline({ defaults: { ease: 'power3.out' } })
        .from('.hero-anim', { y: 40, autoAlpha: 0, duration: 0.8, stagger: 0.12 })
        .from('.phone-wrap--front', { y: 90, autoAlpha: 0, duration: 1 }, 0.3)
        .from('.phone-wrap--back', { autoAlpha: 0, duration: 1.2 }, 0.5)
        .from('.chip', { scale: 0.6, autoAlpha: 0, duration: 0.6, stagger: 0.2, ease: 'back.out(1.8)' }, 1);

      // Float inner elements so loops never fight the entrance tweens
      const float = (sel, y, d) => gsap.to(sel, { y, duration: d, ease: 'sine.inOut', yoyo: true, repeat: -1 });
      float('.phone-wrap--front .phone', -14, 2.6);
      float('.phone-wrap--back .phone', 12, 3.2);
      float('.chip--a', -10, 2.2);
      float('.chip--b', 10, 2.8);
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section className="hero" id="home" ref={root}>
      <div className="hero__blob hero__blob--1" />
      <div className="hero__blob hero__blob--2" />

      <div className="container position-relative">
        <div className="row align-items-center gy-5">
          <div className="col-lg-6 text-center text-lg-start">
            <span className="hero-anim hero-badge"><i className="bi bi-stars me-1" /> New: SoftLand 3.0 is here</span>
            <h1 className="hero-anim hero-title">Organize your life with one <span>beautiful</span> app</h1>
            <p className="hero-anim hero-lead">
              Plan your day, track your goals and stay on top of what matters. SoftLand brings everything into a single, delightfully simple experience.
            </p>
            <p className="hero-anim hero-text">
              Trusted by over a million people around the world, with a 4.9 rating on both app stores.
            </p>

            <div className="hero-anim d-flex flex-column flex-sm-row gap-3 justify-content-center justify-content-lg-start">
              <StoreButtons />
            </div>

            <div className="hero-anim hero-stats d-flex gap-4 gap-md-5 justify-content-center justify-content-lg-start">
              <div>
                <strong><AnimatedNumber from={0} value={1} suffix="M+" duration={1.8} delay={0.8} /></strong>
                <span>Downloads</span>
              </div>
              <div>
                <strong>4.9<i className="bi bi-star-fill ms-1" /></strong>
                <span>App rating</span>
              </div>
              <div>
                <strong><AnimatedNumber from={0} value={120} suffix="+" duration={1.8} delay={0.8} /></strong>
                <span>Countries</span>
              </div>
            </div>
          </div>

          <div className="col-lg-6">
            <div className="hero-visual">
              <div className="phone-wrap phone-wrap--back">
                <Phone small><InsightsScreen /></Phone>
              </div>
              <div className="phone-wrap phone-wrap--front">
                <Phone><DashboardScreen /></Phone>
              </div>
              <div className="chip chip--a"><i className="bi bi-check-circle-fill" /> Task completed</div>
              <div className="chip chip--b"><i className="bi bi-star-fill" /> 4.9 · 50k reviews</div>
            </div>
          </div>
        </div>
      </div>

      <svg className="hero__wave" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0,40 C240,90 480,0 720,30 C960,60 1200,90 1440,40 L1440,80 L0,80 Z" fill="#ffffff" />
      </svg>
    </section>
  );
}