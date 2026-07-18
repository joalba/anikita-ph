import { useNavigate, useParams, Navigate } from 'react-router-dom';
import ScreenShell from '../../components/ScreenShell.jsx';
import BackLink from '../../components/BackLink.jsx';
import Button from '../../components/Button.jsx';
import Badge from '../../components/Badge.jsx';
import InfoNote from '../../components/InfoNote.jsx';
import { products, farmers } from '../../data/mock.js';
import styles from './Product.module.css';

export default function Product() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find((p) => p.id === id);
  if (!product) return <Navigate to="/shop" replace />;
  const farmer = farmers[product.farmerId];

  return (
    <ScreenShell>
      <BackLink to="/shop">← Back to browse</BackLink>
      <div className={styles.hero} style={{ background: `repeating-linear-gradient(45deg, ${product.tint}, ${product.tint} 8px, var(--color-paper) 8px, var(--color-paper) 16px)` }}>
        <span className={styles.heroIcon} aria-hidden="true">{product.icon}</span>
        <span className={styles.heroLabel}>documentary produce photo</span>
      </div>
      <div className={styles.row}>
        <h1 className={styles.name}>{product.name}</h1>
        <div className={styles.price}>₱{product.price}</div>
      </div>
      <button type="button" className={styles.farmerCard} onClick={() => navigate(`/farmers/${farmer.id}`)}>
        <span className={styles.farmerAvatar} aria-hidden="true">👨‍🌾</span>
        <span className={styles.farmerBody}>
          <span className={styles.farmerName}>{farmer.farmName}</span>
          <span className={styles.farmerMeta}>{farmer.region} · ★ {farmer.rating} · {farmer.sales} sales</span>
        </span>
        <Badge tone="positive">✓ Verified</Badge>
        <span className={styles.arrow} aria-hidden="true">→</span>
      </button>
      <div className={styles.badges}>
        <Badge tone="neutral">{product.harvest}</Badge>
        <Badge tone="neutral">Picked · arrives {product.deliveryWindow.split(',')[0]}</Badge>
      </div>
      <InfoNote><b>₱{product.breakdown.farmer} of this goes to {farmer.ownerName.split(' ')[0]}'s farm.</b> You'll see the full breakdown before you pay — always.</InfoNote>
      <div className={styles.spacer} />
      <Button onClick={() => navigate(`/checkout/${product.id}`)}>Buy — see full breakdown</Button>
    </ScreenShell>
  );
}
