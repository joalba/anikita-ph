import { useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import ScreenShell from '../../components/ScreenShell.jsx';
import BackLink from '../../components/BackLink.jsx';
import Button from '../../components/Button.jsx';
import { useAppState, useAppDispatch } from '../../state/AppContext.jsx';
import { pickableMembers } from '../../data/mock.js';
import styles from './CoopListing.module.css';

const HEARD = { name: 'Red onions', qty: '12 kg', pricePerKilo: 55, kilos: 12 };

function firstName(fullName) {
  const parts = fullName.split(' ');
  if (parts[0] === 'Mang' || parts[0] === 'Aling') return parts.slice(0, 2).join(' ');
  return parts[0];
}

export default function CoopListing() {
  const { coop } = useAppState();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [captured, setCaptured] = useState(false);
  const [listening, setListening] = useState(false);

  const member = pickableMembers.find((m) => m.id === coop.pickedMemberId);
  if (!member) return <Navigate to="/coop/pick" replace />;
  const first = firstName(member.name);
  const total = HEARD.pricePerKilo * HEARD.kilos;

  const startCapture = () => {
    setListening(true);
    setTimeout(() => { setListening(false); setCaptured(true); }, 900);
  };

  const post = () => {
    dispatch({
      type: 'POST_COOP_LISTING',
      listing: { memberId: member.id, memberName: member.name, name: `${HEARD.name} · ${HEARD.qty}`, pricePerKilo: HEARD.pricePerKilo, total },
    });
    navigate('/coop/done');
  };

  return (
    <ScreenShell>
      <BackLink to="/coop/pick" />
      <h1 className={styles.title}>List for {member.name}</h1>
      <div className={styles.camera}>
        <span className={styles.cameraIcon} aria-hidden="true">📷</span>
        <span className={styles.cameraLabel}>camera capture — produce photo</span>
      </div>
      <button type="button" className={styles.mic} onClick={startCapture} disabled={listening}>
        🎙 {listening ? 'Listening…' : 'Hold to speak the listing'}
      </button>

      {captured && (
        <div className={styles.heardCard}>
          <div className={styles.heardLabel}>We heard — check before you post</div>
          <div className={styles.heardRow}>
            <span>{HEARD.name} · {HEARD.qty}</span>
            <span className={styles.heardPrice}>₱{HEARD.pricePerKilo}/kilo</span>
          </div>
          <div className={styles.tagRow}>
            <span className={styles.tag}>Member: {member.name}</span>
            <span>payout goes to {first}, not the co-op account</span>
          </div>
        </div>
      )}

      <div className={styles.spacer} />
      <Button variant="dark" onClick={post} disabled={!captured}>Post listing — price locks in</Button>
    </ScreenShell>
  );
}
