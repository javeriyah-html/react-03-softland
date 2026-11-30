import { useEffect, useMemo, useRef, useState } from 'react';
import useReveal from '../hooks/useReveal.js';

const REVIEWS = [
  { name: 'Sarah Johnson', role: 'Product Designer', img: 'https://i.pravatar.cc/120?img=47', stars: 5, text: 'SoftLand replaced three different apps for me. It is fast, beautiful and genuinely makes my mornings calmer.' },
  { name: 'Michael Chen', role: 'Software Engineer', img: 'https://i.pravatar.cc/120?img=12', stars: 5, text: 'The sync is flawless. I plan on my phone and everything is waiting on my laptop. Best productivity app I have used.' },
  { name: 'Amelia Rossi', role: 'Marketing Manager', img: 'https://i.pravatar.cc/120?img=32', stars: 5, text: 'Our whole team switched in a week. Shared lists and the activity feed keep every campaign on track.' },
  { name: 'David Okafor', role: 'Freelance Writer', img: 'https://i.pravatar.cc/120?img=15', stars: 4, text: 'Clean, simple and does exactly what I need. The weekly insights keep me motivated to hit my writing goals.' },
  { name: 'Priya Sharma', role: 'Startup Founder', img: 'https://i.pravatar.cc/120?img=45', stars: 5, text: 'I recommend SoftLand to every founder I meet. The Pro plan pays for itself in saved time within a week.' },
  { name: 'Lucas Martin', role: 'Student', img: 'https://i.pravatar.cc/120?img=33', stars: 5, text: 'Exams were so much easier to manage with reminders and streaks. And the dark theme is gorgeous.' }
];

const COL = { 1: 'col-12', 2: 'col-6', 3: 'col-4' };
const getPerView = () => (window.innerWidth >= 992 ? 3 : window.innerWidth >= 768 ? 2 : 1);

/** Cards per slide: 3 on desktop, 2 on tablet, 1 on mobile */
function usePerView() {
  const [pv, setPv] = useState(getPerView);
  useEffect(() => {
    let t;
    const onResize = () => {
      clearTimeout(t);
      t = setTimeout(() => setPv(getPerView()), 200);
    };
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('resize', onResize);
      clearTimeout(t);
    };
  }, []);
  return pv;
}

function Stars({ count }) {
  return (
    <div className="review-stars" aria-label={`${count} out of 5 stars`}>
      {[0, 1, 2, 3, 4].map((i) => (
        <i key={i} className={`bi ${i < count ? 'bi-star-fill' : 'bi-star'}`} />
      ))}
    </div>
  );
}

export default function Testimonials() {
  const root = useRef(null);
  const carouselRef = useRef(null);
  const [active, setActive] = useState(0);
  const perView = usePerView();
  useReveal(root);

  // Group reviews into slides
  const slides = useMemo(() => {
    const out = [];
    for (let i = 0; i < REVIEWS.length; i += perView) out.push(REVIEWS.slice(i, i + perView));
    return out;
  }, [perView]);

  // Start the Bootstrap carousel (re-created whenever the slide layout changes)
  useEffect(() => {
    const el = carouselRef.current;
    if (!el || !window.bootstrap) return undefined;

    setActive(0);
    const instance = new window.bootstrap.Carousel(el, { interval: 6000, ride: 'carousel', wrap: true, touch: true });
    const onSlide = (e) => setActive(e.to);
    el.addEventListener('slide.bs.carousel', onSlide);

    return () => {
      el.removeEventListener('slide.bs.carousel', onSlide);
      instance.dispose();
    };
  }, [perView]);

  return (
    <section className="section" id="testimonials" ref={root}>
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow">Testimonials</span>
          <h2>Loved by people around the world</h2>
          <p>Don't just take our word for it. Here's what our community has to say.</p>
        </div>

        <div className="reveal">
          <div id="reviewCarousel" className="carousel slide" aria-label="Customer reviews" ref={carouselRef}>
            <div className="carousel-inner">
              {slides.map((group, i) => (
                <div className={i === 0 ? 'carousel-item active' : 'carousel-item'} key={`${perView}-${i}`}>
                  <div className="row g-4">
                    {group.map((r) => (
                      <div className={COL[perView]} key={r.name}>
                        <article className="review-card">
                          <Stars count={r.stars} />
                          <p>&ldquo;{r.text}&rdquo;</p>
                          <div className="review-user">
                            <img src={r.img} alt={`Photo of ${r.name}`} width="52" height="52" loading="lazy" />
                            <div><h4>{r.name}</h4><span>{r.role}</span></div>
                          </div>
                        </article>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="d-flex align-items-center justify-content-center gap-3 mt-4">
            <button className="car-btn" type="button" data-bs-target="#reviewCarousel" data-bs-slide="prev" aria-label="Previous reviews">
              <i className="bi bi-arrow-left" />
            </button>
            <div className="car-dots">
              {slides.map((_, i) => (
                <button
                  key={`${perView}-dot-${i}`}
                  type="button"
                  className={i === active ? 'active' : ''}
                  data-bs-target="#reviewCarousel"
                  data-bs-slide-to={i}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>
            <button className="car-btn" type="button" data-bs-target="#reviewCarousel" data-bs-slide="next" aria-label="Next reviews">
              <i className="bi bi-arrow-right" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}