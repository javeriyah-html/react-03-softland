import { FaApple, FaGooglePlay } from 'react-icons/fa';
import DemoLink from './DemoLink.jsx';

/** Google Play + App Store buttons. `light` gives the white variant for dark backgrounds. */
export default function StoreButtons({ light = false }) {
  const cls = `store-btn ${light ? 'store-btn--light' : ''}`;
  return (
    <>
      <DemoLink className={cls}>
        <FaGooglePlay size={28} />
        <span><small>Get it on</small>Google Play</span>
      </DemoLink>
      <DemoLink className={cls}>
        <FaApple size={30} />
        <span><small>Download on the</small>App Store</span>
      </DemoLink>
    </>
  );
}