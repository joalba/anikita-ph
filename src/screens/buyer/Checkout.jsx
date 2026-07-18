import { useNavigate, useParams, Navigate } from 'react-router-dom';
import ScreenShell from '../../components/ScreenShell.jsx';
import BackLink from '../../components/BackLink.jsx';
import Button from '../../components/Button.jsx';
import Card from '../../components/Card.jsx';
import SectionLabel from '../../components/SectionLabel.jsx';
import InfoNote from '../../components/InfoNote.jsx';
import { products, farmers } from '../../data/mock.js';
import styles from './Checkout.module.css';

export default function Checkout() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find((p) => p.id === id);
  if (!product) return <Navigate to="/shop" replace />;
  const farmer = farmers[product.farmerId];
  const { farmer: farmerCut, delivery, fee } = product.breakdown;

  return (
    <ScreenShell>
      <BackLink to={`/product/${product.id}`} />
      <h1 className={styles.title}>Order summary</h1>
      <Card>
        <div className={styles.summaryRow}>
          <span>{product.name}</span>
          <span>₱{product.price}</span>
        </div>
        <div className={styles.summaryMeta}>{farmer.farmName}, {farmer.region} · ✓ Verified · {product.harvest}</div>
      </Card>

      <SectionLabel>Where your ₱{product.price} goes</SectionLabel>
      <Card>
        <div className={styles.line}><span className={styles.lineLabel}>Goes to the farmer</span><span className={styles.lineAmountAccent}>₱{farmerCut}</span></div>
        <div className={styles.line}><span className={styles.lineLabel}>Delivery</span><span className={styles.lineAmount}>₱{delivery}</span></div>
        <div className={styles.line}><span className={styles.lineLabel}>anikita fee</span><span className={styles.lineAmount}>₱{fee}</span></div>
        <div className={styles.total}><span className={styles.totalLabel}>Total</span><span className={styles.totalAmount}>₱{product.price}</span></div>
      </Card>

      <InfoNote>Delivery <b>{product.deliveryWindow}</b> · {product.pickedNote}</InfoNote>
      <div className={styles.spacer} />
      <Button onClick={() => navigate(`/order-confirmed/${product.id}`)}>Pay ₱{product.price}</Button>
    </ScreenShell>
  );
}
