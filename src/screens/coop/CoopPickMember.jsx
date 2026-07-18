import { useNavigate } from 'react-router-dom';
import ScreenShell from '../../components/ScreenShell.jsx';
import BackLink from '../../components/BackLink.jsx';
import Button from '../../components/Button.jsx';
import InfoNote from '../../components/InfoNote.jsx';
import { useAppState, useAppDispatch } from '../../state/AppContext.jsx';
import { pickableMembers } from '../../data/mock.js';
import styles from './CoopPickMember.module.css';

export default function CoopPickMember() {
  const { coop } = useAppState();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const picked = coop.pickedMemberId;

  const next = () => {
    if (picked) navigate('/coop/listing');
  };

  return (
    <ScreenShell>
      <BackLink to="/coop" />
      <h1 className={styles.title}>Whose harvest is this?</h1>
      <p className={styles.sub}>The listing carries the member's name and photo — the buyer sees who grew it, and the payout goes to them.</p>
      {pickableMembers.map((m) => {
        const selected = picked === m.id;
        return (
          <button
            key={m.id}
            type="button"
            className={[styles.row, selected ? styles.selected : ''].join(' ')}
            onClick={() => dispatch({ type: 'PICK_COOP_MEMBER', memberId: m.id })}
          >
            <span className={styles.initials} aria-hidden="true">{m.init}</span>
            <span className={styles.body}>
              <span className={styles.name}>{m.name}</span>
              <span className={styles.meta}>{m.meta}</span>
            </span>
            <span className={[styles.dot, selected ? styles.dotOn : ''].join(' ')}>{selected ? '✓' : ''}</span>
          </button>
        );
      })}
      <InfoNote>Members with a <b>Pending ID</b> badge can still be listed — their payout is held until verification clears.</InfoNote>
      <div className={styles.spacer} />
      <Button onClick={next} disabled={!picked}>Next — add the harvest</Button>
    </ScreenShell>
  );
}
