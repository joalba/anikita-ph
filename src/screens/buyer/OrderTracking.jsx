import { useNavigate, useParams, Navigate } from 'react-router-dom';
import ScreenShell from '../../components/ScreenShell.jsx';
import BackLink from '../../components/BackLink.jsx';
import Button from '../../components/Button.jsx';
import Badge from '../../components/Badge.jsx';
import SectionLabel from '../../components/SectionLabel.jsx';
import InfoNote from '../../components/InfoNote.jsx';
import { products, farmers, trackingOrder } from '../../data/mock.js';
import styles from './OrderTracking.module.css';

export default function OrderTracking() {
  const { id } = useParams();
  const navigate = useNavigate();
  if (id !== trackingOrder.id) return <Navigate to="/shop" replace />;
  const product = products.find((p) => p.id === trackingOrder.productId);
  const farmer = farmers[product.farmerId];

  return (
    <ScreenShell>
      <BackLink to="/shop">← Back to browse</BackLink>
      <div className={styles.headRow}>
        <h1 className={styles.title}>Order #{trackingOrder.id}</h1>
        <Badge tone="attention">{trackingOrder.status}</Badge>
      </div>
      <div className={styles.summary}>
        <div className={styles.summaryRow}><span>{product.name}</span><span>₱{product.price}</span></div>
        <div className={styles.summaryMeta}>{farmer.farmName}, {farmer.region} · ✓ Verified</div>
        <div className={styles.arriving}>Arriving {product.deliveryWindow}</div>
      </div>

      <SectionLabel>Farm to your door</SectionLabel>
      <div className={styles.timeline}>
        {trackingOrder.steps.map((step, i) => {
          const isLast = i === trackingOrder.steps.length - 1;
          const mark = step.done && !step.current ? '✓' : step.current ? '●' : '';
          return (
            <div className={styles.step} key={step.key}>
              <div className={styles.markCol}>
                <div className={[
                  styles.dot,
                  step.done && !step.current ? styles.dotDone : '',
                  step.current ? styles.dotCurrent : '',
                ].join(' ')}>{mark}</div>
                {!isLast && <div className={[styles.line, step.done && !step.current ? styles.lineDone : ''].join(' ')} />}
              </div>
              <div className={styles.stepBody}>
                <div className={[styles.stepTitle, step.done ? styles.stepTitleDone : ''].join(' ')}>{step.title}</div>
                <div className={styles.stepSub}>{step.sub}</div>
              </div>
            </div>
          );
        })}
      </div>

      <InfoNote>If anything slips, we'll tell you here and by text — <b>not go quiet</b>.</InfoNote>
      <Button variant="outline" onClick={() => navigate(`/orders/${trackingOrder.id}/chat`)}>💬 Message Mang Ric</Button>
      <Button onClick={() => navigate(`/orders/${trackingOrder.id}/rate`)}>★ Rate this order</Button>
    </ScreenShell>
  );
}
