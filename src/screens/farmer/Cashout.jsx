import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ScreenShell from '../../components/ScreenShell.jsx';
import BackLink from '../../components/BackLink.jsx';
import Button from '../../components/Button.jsx';
import SectionLabel from '../../components/SectionLabel.jsx';
import InfoNote from '../../components/InfoNote.jsx';
import { useAppState, useAppDispatch } from '../../state/AppContext.jsx';
import { cashoutMethods } from '../../data/mock.js';
import styles from './Cashout.module.css';

export default function Cashout() {
  const { wallet } = useAppState();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [method, setMethod] = useState(null);

  const confirm = () => {
    if (!method) return;
    dispatch({ type: 'CASH_OUT', method });
    navigate('/wallet/cashout/done');
  };

  return (
    <ScreenShell>
      <BackLink to="/wallet" />
      <h1 className={styles.title}>Cash out ₱{wallet.balance.toLocaleString()}</h1>
      <SectionLabel>Send it to</SectionLabel>
      {cashoutMethods.map((m) => {
        const selected = method === m.id;
        return (
          <button
            key={m.id}
            type="button"
            className={[styles.method, selected ? styles.selected : ''].join(' ')}
            onClick={() => setMethod(m.id)}
          >
            <span className={styles.chip} style={{ background: m.chip }}>{m.abbr}</span>
            <span className={styles.methodBody}>
              <span className={styles.methodName}>{m.name}</span>
              <span className={styles.methodSub}>{m.sub}</span>
            </span>
            <span className={[styles.dot, selected ? styles.dotOn : ''].join(' ')}>{selected ? '✓' : ''}</span>
          </button>
        );
      })}
      <InfoNote>No fee to cash out. Money usually arrives <b>within minutes</b>. If it's ever delayed, we'll text you — not go quiet.</InfoNote>
      <div className={styles.spacer} />
      <Button onClick={confirm} disabled={!method}>Send ₱{wallet.balance.toLocaleString()}</Button>
    </ScreenShell>
  );
}
