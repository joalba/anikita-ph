import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import ScreenShell from '../../components/ScreenShell.jsx';
import Button from '../../components/Button.jsx';
import { useAppState } from '../../state/AppContext.jsx';
import styles from '../../styles/done.module.css';

function firstName(fullName) {
  const parts = fullName.split(' ');
  if (parts[0] === 'Mang' || parts[0] === 'Aling') return parts.slice(0, 2).join(' ');
  return parts[0];
}

export default function CoopDone() {
  const { coop } = useAppState();
  const navigate = useNavigate();
  const listing = coop.posted[coop.posted.length - 1];

  useEffect(() => {
    if (!listing) navigate('/coop', { replace: true });
  }, [listing, navigate]);

  if (!listing) return null;
  const first = firstName(listing.memberName);

  return (
    <ScreenShell center>
      <div className={styles.check} aria-hidden="true">✓</div>
      <h1 className={styles.title}>Listed for {listing.memberName}</h1>
      <p className={styles.body}>
        {listing.name} at <b className={styles.accent}>₱{listing.pricePerKilo}/kilo</b>. Buyers see {first}'s name on the listing, and <b>₱{listing.total} goes to {first}</b> when it sells.
      </p>
      <Button variant="dark" onClick={() => navigate('/coop')} className={styles.cta}>Back to members</Button>
    </ScreenShell>
  );
}
