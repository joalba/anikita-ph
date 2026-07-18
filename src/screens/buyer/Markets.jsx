import ScreenShell from '../../components/ScreenShell.jsx';
import BottomNav from '../../components/BottomNav.jsx';
import Badge from '../../components/Badge.jsx';
import InfoNote from '../../components/InfoNote.jsx';
import { useAppState, useAppDispatch } from '../../state/AppContext.jsx';
import { markets } from '../../data/mock.js';
import { BUYER_NAV } from './buyerNav.js';
import styles from './Markets.module.css';

export default function Markets() {
  const { followedMarkets } = useAppState();
  const dispatch = useAppDispatch();

  return (
    <ScreenShell nav={<BottomNav items={BUYER_NAV} />}>
      <h1 className={styles.title}>Markets near you</h1>
      <p className={styles.sub}>Prefer to pick, squeeze, and pay in person? These farmers sell at weekend markets too.</p>
      <div className={styles.map} role="img" aria-label="Map of Quezon City area">
        <span aria-hidden="true">📍</span>
        <span className={styles.mapLabel}>map — Quezon City area</span>
      </div>
      {markets.map((m) => {
        const following = followedMarkets.includes(m.id);
        return (
          <div key={m.id} className={styles.card}>
            <div className={styles.head}>
              <div>
                <div className={styles.name}>{m.name}</div>
                <div className={styles.where}>{m.where}</div>
              </div>
              <Badge tone="accent">{m.dist}</Badge>
            </div>
            <div className={styles.badges}>
              <Badge tone="attention">{m.when}</Badge>
              <Badge tone="neutral">{m.sellers}</Badge>
            </div>
            <button
              type="button"
              className={[styles.followBtn, following ? styles.following : ''].join(' ')}
              onClick={() => dispatch({ type: 'TOGGLE_FOLLOW_MARKET', marketId: m.id })}
            >
              {following ? '✓ Following — weekly digest on' : 'Follow this market'}
            </button>
          </div>
        );
      })}
      <InfoNote>Following a market means <b>one weekly digest</b> — dates, times, and who's selling. No per-event pings.</InfoNote>
    </ScreenShell>
  );
}
