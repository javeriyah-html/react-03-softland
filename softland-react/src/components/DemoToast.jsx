import { useEffect, useState } from 'react';

export default function DemoToast() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    let timer;
    const open = () => {
      setShow(true);
      clearTimeout(timer);
      timer = setTimeout(() => setShow(false), 2800);
    };
    window.addEventListener('softland:demo', open);
    return () => {
      window.removeEventListener('softland:demo', open);
      clearTimeout(timer);
    };
  }, []);

  return (
    <div className="toast-container position-fixed bottom-0 start-50 translate-middle-x p-3">
      <div className={`toast align-items-center text-bg-dark border-0 ${show ? 'show' : ''}`} role="status" aria-live="polite" aria-atomic="true">
        <div className="d-flex">
          <div className="toast-body">This is a demo link. Replace it with your real store or page URL.</div>
          <button type="button" className="btn-close btn-close-white me-2 m-auto" aria-label="Close" onClick={() => setShow(false)} />
        </div>
      </div>
    </div>
  );
}