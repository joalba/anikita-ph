import { useNavigate } from 'react-router-dom';
import ScreenShell from '../../components/ScreenShell.jsx';
import Badge from '../../components/Badge.jsx';
import SectionLabel from '../../components/SectionLabel.jsx';
import AccessibilityToggle from '../../components/AccessibilityToggle.jsx';
import { useAppState } from '../../state/AppContext.jsx';
import { coopInfo } from '../../data/mock.js';
import styles from './CoopOverview.module.css';

const STATUS_TONE = { verified: 'positive', pending: 'attention' };

export default function CoopOverview() {
  const { coop } = useAppState();
  const navigate = useNavigate();

  return (
    <ScreenShell>
      <div className={styles.header}>
        <div>
          <div className={styles.coopName}>{coopInfo.name}</div>
          <h1 className={styles.title}>Member overview</h1>
        </div>
        <AccessibilityToggle />
      </div>
      <Badge tone="positive">✓ CDA-registered</Badge>

      <div className={styles.stats}>
        <div className={styles.stat}>
          <div className={styles.statLabel}>This week</div>
          <div className={styles.statValue}>₱{coopInfo.weekTotal.toLocaleString()}</div>
        </div>
        <div className={styles.stat}>
          <div className={styles.statLabel}>Orders</div>
          <div className={[styles.statValue, styles.statValuePlain].join(' ')}>{coopInfo.orders}</div>
        </div>
      </div>

      <SectionLabel>Members</SectionLabel>
      <div className={styles.members}>
        {coop.members.map((m) => (
          <div key={m.id} className={styles.memberRow}>
            <span className={styles.initials} aria-hidden="true">{m.init}</span>
            <span className={styles.memberBody}>
              <span className={styles.memberName}>{m.name}</span>
              <span className={styles.memberMeta}>{m.meta}</span>
            </span>
            <Badge tone={STATUS_TONE[m.status]}>{m.badge}</Badge>
          </div>
        ))}
      </div>

      <button type="button" className={styles.addBtn} onClick={() => navigate('/coop/pick')}>
        + List for a member
      </button>
    </ScreenShell>
  );
}
