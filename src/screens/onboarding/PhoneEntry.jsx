import { Navigate, useNavigate } from 'react-router-dom';
import ScreenShell from '../../components/ScreenShell.jsx';
import BackLink from '../../components/BackLink.jsx';
import Button from '../../components/Button.jsx';
import NumberPad from '../../components/NumberPad.jsx';
import { useAppState, useAppDispatch } from '../../state/AppContext.jsx';
import styles from './PhoneEntry.module.css';

function formatPhone(ph) {
  if (!ph.length) return '9•• ••• ••••';
  return ph.slice(0, 3) + (ph.length > 3 ? ' ' + ph.slice(3, 6) : '') + (ph.length > 6 ? ' ' + ph.slice(6) : '');
}

export default function PhoneEntry() {
  const { phone, role } = useAppState();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  if (!role) {
    return <Navigate to="/" replace />;
  }

  const onKey = (d) => {
    if (d === 'del') dispatch({ type: 'SET_PHONE', phone: phone.slice(0, -1) });
    else if (phone.length < 10) dispatch({ type: 'SET_PHONE', phone: phone + d });
  };

  const canSubmit = phone.length >= 10;
  const submit = () => {
    if (canSubmit) navigate('/otp');
  };

  return (
    <ScreenShell>
      <BackLink to="/" />
      <h1 className={styles.title}>What's your mobile number?</h1>
      <p className={styles.sub}>We'll text you a 4-digit code. No password to remember.</p>
      <div className={styles.field}>
        <span className={styles.prefix}>+63</span>
        <span className={styles.value}>{formatPhone(phone)}</span>
      </div>
      <Button onClick={submit} disabled={!canSubmit}>Text me the code</Button>
      <div className={styles.spacer} />
      <NumberPad onKey={onKey} />
    </ScreenShell>
  );
}
