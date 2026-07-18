import { useNavigate } from 'react-router-dom';
import ScreenShell from '../../components/ScreenShell.jsx';
import BottomNav from '../../components/BottomNav.jsx';
import Button from '../../components/Button.jsx';
import SectionLabel from '../../components/SectionLabel.jsx';
import { useAppState } from '../../state/AppContext.jsx';
import { FARMER_NAV } from './farmerNav.js';
import styles from './Wallet.module.css';

export default function Wallet() {
  const { wallet } = useAppState();
  const navigate = useNavigate();

  return (
    <ScreenShell nav={<BottomNav items={FARMER_NAV} />}>
      <h1 className={styles.title}>Wallet</h1>
      <div className={styles.balanceCard}>
        <div className={styles.balanceLabel}>Ready to cash out</div>
        <div className={styles.balanceAmount}>₱{wallet.balance.toLocaleString()}</div>
        <div className={styles.balanceNote}>Every peso below is traceable to an order.</div>
      </div>
      <Button onClick={() => navigate('/wallet/cashout')} disabled={wallet.balance <= 0}>Cash out</Button>
      <SectionLabel>Where it came from</SectionLabel>
      <div className={styles.ledger}>
        {wallet.ledger.map((t) => (
          <div key={t.id} className={styles.row}>
            <div>
              <div className={styles.what}>{t.what}</div>
              <div className={styles.meta}>{t.meta}</div>
            </div>
            <div className={[styles.amt, t.kind === 'in' ? styles.in : styles.out].join(' ')}>
              {t.kind === 'in' ? '+' : '−'} ₱{Math.abs(t.amount).toLocaleString()}
            </div>
          </div>
        ))}
      </div>
    </ScreenShell>
  );
}
