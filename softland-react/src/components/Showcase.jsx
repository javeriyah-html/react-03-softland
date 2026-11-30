import { useRef } from 'react';
import useReveal from '../hooks/useReveal.js';
import { Phone, TasksScreen, StatsScreen, ChatScreen } from './PhoneScreens.jsx';

// Each row alternates sides automatically (index 1 is reversed)
const ROWS = [
  {
    title: 'Plan your day in seconds',
    text: 'Drag, drop and done. The visual planner turns a messy to-do list into a clear, achievable schedule.',
    points: ['Drag-and-drop daily planner', 'Recurring tasks and routines', 'Calendar integration'],
    cta: { label: 'See plans', href: '#pricing' },
    Screen: TasksScreen
  },
  {
    title: 'Insights that keep you motivated',
    text: "Beautiful charts show your habits and streaks over time, so you can see exactly how far you've come.",
    points: ['Weekly and monthly progress reports', 'Habit streaks and achievements', 'Export your data anytime'],
    cta: { label: 'Learn more', href: '#faq' },
    Screen: StatsScreen
  },
  {
    title: 'Work together, stay aligned',
    text: 'Share projects with friends, family or your team. Comment, assign and celebrate wins in real time.',
    points: ['Shared lists and projects', 'In-app chat and mentions', 'Activity feed with live updates'],
    cta: { label: 'Try it free', href: '#download' },
    Screen: ChatScreen
  }
];

export default function Showcase() {
  const root = useRef(null);
  useReveal(root);

  return (
    <section className="section section--tint" id="showcase" ref={root}>
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow">Product showcase</span>
          <h2>Designed to feel effortless</h2>
          <p>Take a closer look at the screens people use every single day.</p>
        </div>

        {ROWS.map(({ title, text, points, cta, Screen }, i) => (
          <div className={`row align-items-center gy-5 showcase-row ${i % 2 ? 'flex-lg-row-reverse' : ''}`} key={title}>
            <div className="col-lg-6 reveal">
              <h3>{title}</h3>
              <p className="text-muted">{text}</p>
              <ul className="check-list">
                {points.map((p) => (
                  <li key={p}><i className="bi bi-check-circle-fill" /> {p}</li>
                ))}
              </ul>
              <a href={cta.href} className="btn btn-sl-outline">
                {cta.label} <i className="bi bi-arrow-right ms-1" />
              </a>
            </div>
            <div className="col-lg-6">
              <div className="showcase-visual">
                <div className="phone-wrap reveal-scale">
                  <Phone parallax><Screen /></Phone>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}