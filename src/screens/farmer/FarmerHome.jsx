import { useNavigate } from 'react-router-dom';
import ScreenShell from '../../components/ScreenShell.jsx';
import BottomNav from '../../components/BottomNav.jsx';
import Badge from '../../components/Badge.jsx';
import Card from '../../components/Card.jsx';
import SectionLabel from '../../components/SectionLabel.jsx';
import AccessibilityToggle from '../../components/AccessibilityToggle.jsx';
import { useAppState } from '../../state/AppContext.jsx';
import { FARMER_NAV } from './farmerNav.js';
import styles from './FarmerHome.module.css';

export default function FarmerHome() {
  const { wallet, listing } = useAppState();
  const navigate = useNavigate();

  return (
    <ScreenShell nav={<BottomNav items={FARMER_NAV} />}>
      <div className={styles.header}>
        <div>
          <div className={styles.greeting}>Good morning</div>
          <h1 className={styles.name}>Mang Ric</h1>
        </div>
        <div className={styles.headerRight}>
          <AccessibilityToggle />
        </div>
      </div>
      <Badge tone="positive">✓ Verified farmer</Badge>

      <button type="button" className={styles.earnings} onClick={() => navigate('/wallet')}>
        <div className={styles.earningsLabel}>Your earnings this week</div>
        <div className={styles.earningsAmount}>₱{wallet.balance.toLocaleString()}</div>
        <div className={styles.earningsCta}>Open wallet →</div>
      </button>

      <button type="button" className={styles.listCta} onClick={() => navigate('/farmer/list')}>
        <span className={styles.listIcon} aria-hidden="true">📷</span>
        <span>
          <span className={styles.listTitle}>List a harvest</span>
          <span className={styles.listSub}>Take a photo, speak the price — no typing</span>
        </span>
      </button>

      <button type="button" className={styles.rateCard} onClick={() => navigate('/farmer/rate-buyer')}>
        <span className={styles.rateStar} aria-hidden="true">★</span>
        <span className={styles.rateBody}>
          <span className={styles.rateTitle}>Rate your buyer — Andrea R.</span>
          <span className={styles.rateSub}>Order #1042 delivered Thursday</span>
        </span>
        <span className={styles.rateArrow} aria-hidden="true">→</span>
      </button>

      <SectionLabel>Your active listing</SectionLabel>
      <Card>
        <div className={styles.listingRow}>
          <div className={styles.listingName}>{listing.name}</div>
          <div className={styles.listingPrice}>₱{listing.pricePerKilo}/kilo</div>
        </div>
        <div className={styles.listingNote}>{listing.note}</div>
        <div className={styles.listingBadges}>
          {listing.newOrders > 0 && <Badge tone="attention">{listing.newOrders} new order{listing.newOrders > 1 ? 's' : ''}</Badge>}
          <Badge tone="neutral">{listing.harvested}</Badge>
        </div>
      </Card>
    </ScreenShell>
  );
}
