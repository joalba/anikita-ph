import { useNavigate } from 'react-router-dom';
import ScreenShell from '../../components/ScreenShell.jsx';
import BottomNav from '../../components/BottomNav.jsx';
import Badge from '../../components/Badge.jsx';
import AccessibilityToggle from '../../components/AccessibilityToggle.jsx';
import { products } from '../../data/mock.js';
import { BUYER_NAV } from './buyerNav.js';
import styles from './Shop.module.css';

export default function Shop() {
  const navigate = useNavigate();
  return (
    <ScreenShell nav={<BottomNav items={BUYER_NAV} />}>
      <div className={styles.header}>
        <img src="/anikita-logo.svg" alt="anikita" className={styles.logo} />
        <AccessibilityToggle />
      </div>
      <h1 className={styles.headline}>This week's harvest, near you</h1>
      <div className={styles.search} role="search">
        <span aria-hidden="true">🔍</span>
        <span>Search produce or farms</span>
      </div>
      {products.map((p) => (
        <button key={p.id} type="button" className={styles.product} onClick={() => navigate(`/product/${p.id}`)}>
          <span className={styles.thumb} style={{ background: `repeating-linear-gradient(45deg, ${p.tint}, ${p.tint} 8px, var(--color-paper) 8px, var(--color-paper) 16px)` }}>
            {p.icon}
          </span>
          <span className={styles.body}>
            <span className={styles.row}>
              <span className={styles.name}>{p.name}</span>
              <span className={styles.price}>₱{p.price}</span>
            </span>
            <span className={styles.farmer}>{p.farmerLine}</span>
            <span className={styles.badges}>
              <Badge tone="positive">✓ Verified</Badge>
              <Badge tone="neutral">{p.harvest}</Badge>
            </span>
          </span>
        </button>
      ))}
    </ScreenShell>
  );
}
