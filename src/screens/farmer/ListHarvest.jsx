import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ScreenShell from '../../components/ScreenShell.jsx';
import BackLink from '../../components/BackLink.jsx';
import Button from '../../components/Button.jsx';
import { useAppDispatch } from '../../state/AppContext.jsx';
import styles from './ListHarvest.module.css';

const HEARD = { name: 'Tomatoes · 5 kg', pricePerKilo: 24, payout: 120 };

export default function ListHarvest() {
  const [captured, setCaptured] = useState(false);
  const [listening, setListening] = useState(false);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const startCapture = () => {
    setListening(true);
    setTimeout(() => {
      setListening(false);
      setCaptured(true);
    }, 900);
  };

  const post = () => {
    dispatch({
      type: 'POST_LISTING',
      listing: {
        name: HEARD.name,
        pricePerKilo: HEARD.pricePerKilo,
        note: "Price locked · You'll be paid within 2 days of delivery",
        newOrders: 0,
        harvested: 'Harvested just now',
      },
    });
    navigate('/farmer');
  };

  return (
    <ScreenShell>
      <BackLink to="/farmer" />
      <h1 className={styles.title}>List a harvest</h1>
      <div className={styles.camera}>
        <span className={styles.cameraIcon} aria-hidden="true">📷</span>
        <span className={styles.cameraLabel}>camera capture — produce photo</span>
      </div>
      <button
        type="button"
        className={styles.mic}
        onClick={startCapture}
        disabled={listening}
        aria-live="polite"
      >
        🎙 {listening ? 'Listening…' : 'Hold to speak your listing'}
      </button>
      <div className={styles.example}>"Five kilos of tomatoes, twenty-four pesos per kilo"</div>

      {captured && (
        <div className={styles.heardCard}>
          <div className={styles.heardLabel}>We heard — check before you post</div>
          <div className={styles.heardRow}>
            <span>{HEARD.name}</span>
            <span className={styles.heardPrice}>₱{HEARD.pricePerKilo}/kilo</span>
          </div>
          <div className={styles.heardPayout}>
            You'll receive <b>₱{HEARD.payout}</b> when it sells. Paid within 2 days of delivery.
          </div>
        </div>
      )}

      <div className={styles.spacer} />
      <Button variant="dark" onClick={post} disabled={!captured}>Post listing — price locks in</Button>
    </ScreenShell>
  );
}
