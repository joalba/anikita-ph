import { useNavigate } from 'react-router-dom';
import ScreenShell from '../../components/ScreenShell.jsx';
import { useAppDispatch } from '../../state/AppContext.jsx';
import styles from './Welcome.module.css';

const ROLES = [
  { id: 'farmer', emoji: '🌾', title: 'Farmer', sub: 'Sell your harvest, get paid fairly', primary: true },
  { id: 'consumer', emoji: '🧺', title: 'Buyer', sub: 'Fresh produce, straight from the farm' },
  { id: 'coop', emoji: '🤝', title: 'Cooperative rep', sub: 'List and manage for your members' },
];

export default function Welcome() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const pick = (role) => {
    dispatch({ type: 'SELECT_ROLE', role });
    navigate('/phone');
  };

  return (
    <ScreenShell>
      <div className={styles.hero}>
        <img src="/anikita-logo.svg" alt="anikita" className={styles.logo} />
        <h1 className={styles.headline}>Your harvest, your profit — that's the whole idea.</h1>
        <p className={styles.sub}>Buy straight from a verified farmer. See exactly what they get paid.</p>
      </div>
      <div className={styles.label}>I am a…</div>
      {ROLES.map((r) => (
        <button
          key={r.id}
          type="button"
          onClick={() => pick(r.id)}
          className={[styles.roleBtn, r.primary ? styles.primary : ''].join(' ')}
        >
          <span className={styles.emoji} aria-hidden="true">{r.emoji}</span>
          <span>
            <span className={styles.title}>{r.title}</span>
            <span className={styles.roleSub}>{r.sub}</span>
          </span>
        </button>
      ))}
    </ScreenShell>
  );
}
