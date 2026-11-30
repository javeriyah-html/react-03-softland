/**
 * Phone mockup frame + the mini app screens drawn inside it.
 * Everything is HTML/CSS (no image files), so it stays sharp at any size.
 * To use real screenshots, render <img> inside <Phone> instead of a screen.
 */

export function Phone({ small = false, parallax = false, children }) {
  const cls = ['phone', small && 'phone--sm', parallax && 'phone--parallax'].filter(Boolean).join(' ');
  return (
    <div className={cls}>
      <div className="phone__screen">{children}</div>
    </div>
  );
}

const Row = ({ icon, bg, title, sub }) => (
  <div className="ui-row">
    <span className={`ui-ico ${bg}`}><i className={`bi bi-${icon}`} /></span>
    <div><b>{title}</b><em>{sub}</em></div>
  </div>
);

const Bars = ({ heights }) => (
  <div className="ui-chart">
    {heights.map((h, i) => <i key={i} style={{ height: `${h}%` }} />)}
  </div>
);

export function DashboardScreen() {
  return (
    <>
      <div className="ui-top">
        <div><em>Good morning</em><span className="ui-title">Alex Morgan</span></div>
        <span className="ui-avatar">A</span>
      </div>
      <div className="ui-balance">
        <em>Today's progress</em>
        <strong>8 of 12 tasks</strong>
        <div className="ui-progress"><i style={{ width: '66%' }} /></div>
      </div>
      <div className="ui-actions">
        <span><i className="bi bi-plus-lg" />New</span>
        <span><i className="bi bi-calendar3" />Plan</span>
        <span><i className="bi bi-bullseye" />Goals</span>
        <span><i className="bi bi-chat-dots" />Team</span>
      </div>
      <div className="ui-section">Up next</div>
      <Row icon="camera-video" bg="bg-1" title="Design review" sub="10:00 – 11:00" />
      <Row icon="cup-hot" bg="bg-3" title="Coffee with Sam" sub="12:30 – 13:00" />
      <Row icon="rocket-takeoff" bg="bg-2" title="Launch checklist" sub="15:00 – 16:00" />
    </>
  );
}

export function InsightsScreen() {
  return (
    <>
      <div className="ui-top"><span className="ui-title">Insights</span><i className="bi bi-bell" /></div>
      <Bars heights={[40, 65, 50, 85, 60, 95, 70]} />
      <div className="ui-pill-row"><span className="on">Week</span><span>Month</span><span>Year</span></div>
      <Row icon="graph-up-arrow" bg="bg-1" title="Productivity" sub="+24% this week" />
      <Row icon="clock-history" bg="bg-2" title="Focus time" sub="18h 20m" />
    </>
  );
}

const Task = ({ done, title, sub }) => (
  <div className={`ui-task ${done ? 'done' : ''}`}>
    <i className={`bi ${done ? 'bi-check-circle-fill' : 'bi-circle'}`} />
    <div><b>{title}</b><em>{sub}</em></div>
  </div>
);

export function TasksScreen() {
  return (
    <>
      <div className="ui-top"><span className="ui-title">Today</span><i className="bi bi-three-dots" /></div>
      <div className="ui-pill-row"><span className="on">All</span><span>Work</span><span>Home</span></div>
      <Task done title="Send weekly report" sub="Work" />
      <Task done title="Morning workout" sub="Health" />
      <Task title="Review pull requests" sub="Work · 11:00" />
      <Task title="Grocery shopping" sub="Home · 18:00" />
      <Task title="Read 20 pages" sub="Personal" />
      <span className="ui-fab"><i className="bi bi-plus-lg" /></span>
    </>
  );
}

export function StatsScreen() {
  return (
    <>
      <div className="ui-top"><span className="ui-title">Statistics</span><i className="bi bi-calendar-week" /></div>
      <div className="ui-balance ui-balance--alt">
        <em>Completion rate</em>
        <strong>92%</strong>
        <div className="ui-progress"><i style={{ width: '92%' }} /></div>
      </div>
      <Bars heights={[55, 35, 80, 60, 90, 45, 75]} />
      <Row icon="fire" bg="bg-2" title="12 day streak" sub="Personal best!" />
      <Row icon="trophy" bg="bg-1" title="Goal reached" sub="Read 10 books" />
    </>
  );
}

const Msg = ({ me, initial, bg, children }) => (
  <div className={`ui-chat ${me ? 'me' : ''}`}>
    {!me && <span className={`ui-avatar sm ${bg}`}>{initial}</span>}
    <p>{children}</p>
  </div>
);

export function ChatScreen() {
  return (
    <>
      <div className="ui-top"><span className="ui-title">Team space</span><i className="bi bi-search" /></div>
      <Msg initial="S" bg="bg-1">Just pushed the new designs. Can you take a look?</Msg>
      <Msg me>On it! Reviewing now 👀</Msg>
      <Msg initial="J" bg="bg-2">Looks great. Marking this task as done ✅</Msg>
      <Msg me>Perfect, ship it 🚀</Msg>
      <div className="ui-input"><span>Write a message…</span><i className="bi bi-send-fill" /></div>
    </>
  );
}