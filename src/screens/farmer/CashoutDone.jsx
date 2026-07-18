import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import ScreenShell from '../../components/ScreenShell.jsx';
import Button from '../../components/Button.jsx';
import { useAppState } from '../../state/AppContext.jsx';
import { methodNames, cashoutMethods } from '../../data/mock.js';
import styles from '../../styles/done.module.css';

export default function CashoutDone() {
  const { lastCashout } = useAppState();
  const navigate = useNavigate();

  useEffect(() => {
    if (!lastCashout) navigate('/wallet', { replace: true });
  }, [lastCashout, navigate]);

  if (!lastCashout) return null;

  const methodDef = cashoutMethods.find((m) => m.id === lastCashout.method);
  const tail = methodDef?.sub.match(/•• \d+/)?.[0] ?? '•• 8123';

  return (
    <ScreenShell center>
      <div className={styles.check} aria-hidden="true">✓</div>
      <h1 className={styles.title}>₱{lastCashout.amount.toLocaleString()} sent to {methodNames[lastCashout.method]}</h1>
      <p className={styles.body}>
        To the account ending in <b>{tail}</b>.<br />
        It should arrive within minutes. We texted you a receipt.
      </p>
      <Button variant="dark" onClick={() => navigate('/wallet')} className={styles.cta}>Back to wallet</Button>
    </ScreenShell>
  );
}
