import { useNavigate, useParams, Navigate } from 'react-router-dom';
import ScreenShell from '../../components/ScreenShell.jsx';
import Button from '../../components/Button.jsx';
import { products, farmers, trackingOrder } from '../../data/mock.js';
import styles from '../../styles/done.module.css';

export default function OrderConfirmed() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find((p) => p.id === id);
  if (!product) return <Navigate to="/shop" replace />;
  const farmer = farmers[product.farmerId];

  return (
    <ScreenShell center>
      <div className={styles.check} aria-hidden="true">✓</div>
      <h1 className={styles.title}>Order confirmed</h1>
      <p className={styles.body}>
        <b className={styles.accent}>₱{product.breakdown.farmer} goes to {farmer.farmName}</b> in {farmer.region}, paid within 2 days of delivery. Arrives <b>{product.deliveryWindow}</b>.
      </p>
      <Button variant="primary" onClick={() => navigate(`/orders/${trackingOrder.id}`)} className={styles.cta}>Track this order</Button>
      <Button variant="ghost" onClick={() => navigate('/shop')}>Keep browsing</Button>
    </ScreenShell>
  );
}
