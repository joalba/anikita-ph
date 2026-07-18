import { useNavigate, useParams, Navigate } from 'react-router-dom';
import ScreenShell from '../../components/ScreenShell.jsx';
import BackLink from '../../components/BackLink.jsx';
import Badge from '../../components/Badge.jsx';
import SectionLabel from '../../components/SectionLabel.jsx';
import InfoNote from '../../components/InfoNote.jsx';
import { farmers } from '../../data/mock.js';
import styles from './FarmerProfile.module.css';

export default function FarmerProfile() {
  const { id } = useParams();
  const navigate = useNavigate();
  const farmer = farmers[id];
  if (!farmer) return <Navigate to="/shop" replace />;

  return (
    <ScreenShell>
      <BackLink onClick={() => navigate(-1)} />
      <div className={styles.header}>
        <div className={styles.avatar} aria-hidden="true">👨‍🌾</div>
        <div className={styles.headerBody}>
          <h1 className={styles.name}>{farmer.farmName}</h1>
          <div className={styles.meta}>{farmer.ownerName} · {farmer.region} · {farmer.crops}</div>
          <div className={styles.badges}>
            <Badge tone="positive">✓ ID-verified farmer</Badge>
            <Badge tone="neutral">Since {farmer.since}</Badge>
          </div>
        </div>
      </div>

      <div className={styles.stats}>
        <div className={styles.stat}><div className={styles.statValue}>★ {farmer.rating}</div><div className={styles.statLabel}>{farmer.ratingsCount} ratings</div></div>
        <div className={styles.stat}><div className={styles.statValue}>{farmer.sales}</div><div className={styles.statLabel}>sales</div></div>
        <div className={styles.stat}><div className={[styles.statValue, styles.accent].join(' ')}>{farmer.avgToFarmerPct}%</div><div className={styles.statLabel}>avg. to farmer</div></div>
      </div>

      <InfoNote>"{farmer.note}"</InfoNote>

      <SectionLabel>Selling this week</SectionLabel>
      {farmer.listings.map((l) => (
        <button
          key={l.name}
          type="button"
          className={styles.listing}
          onClick={() => l.productId && navigate(`/product/${l.productId}`)}
        >
          <span className={styles.listingThumb} style={{ background: `repeating-linear-gradient(45deg, ${l.tint}, ${l.tint} 7px, var(--color-paper) 7px, var(--color-paper) 14px)` }}>{l.icon}</span>
          <span className={styles.listingBody}>
            <span className={styles.listingName}>{l.name}</span>
            <span className={styles.listingHarvest}>{l.harvest}</span>
          </span>
          <span className={styles.listingPrice}>{l.price}</span>
        </button>
      ))}

      <SectionLabel>What buyers say</SectionLabel>
      {farmer.reviews.map((r) => (
        <div key={r.who} className={styles.review}>
          <div className={styles.reviewHead}>
            <b>{r.who}</b>
            <span className={styles.stars}>{'★'.repeat(r.stars)}</span>
          </div>
          <div className={styles.reviewText}>{r.text}</div>
        </div>
      ))}
    </ScreenShell>
  );
}
