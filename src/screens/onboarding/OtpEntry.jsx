import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ScreenShell from '../../components/ScreenShell.jsx';
import BackLink from '../../components/BackLink.jsx';
import NumberPad from '../../components/NumberPad.jsx';
import { useAppState, useAppDispatch, homeRouteFor } from '../../state/AppContext.jsx';
import styles from './OtpEntry.module.css';

function formatPhone(ph) {
  if (!ph.length) return '9•• ••• ••••';
  return ph.slice(0, 3) + (ph.length > 3 ? ' ' + ph.slice(3, 6) : '') + (ph.length > 6 ? ' ' + ph.slice(6) : '');
}

export default function OtpEntry() {
  const { phone, role } = useAppState();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [otp, setOtp] = useState('');

  useEffect(() => {
    if (!role || phone.length < 10) navigate('/', { replace: true });
  }, [role, phone, navigate]);

  useEffect(() => {
    if (otp.length === 4) {
      const t = setTimeout(() => {
        dispatch({ type: 'VERIFY_OTP' });
        navigate(homeRouteFor(role), { replace: true });
      }, 350);
      return () => clearTimeout(t);
    }
  }, [otp, dispatch, navigate, role]);

  const onKey = (d) => {
    if (d === 'del') setOtp((o) => o.slice(0, -1));
    else if (otp.length < 4) setOtp((o) => o + d);
  };

  return (
    <ScreenShell>
      <BackLink to="/phone" />
      <h1 className={styles.title}>Enter the code we texted you</h1>
      <p className={styles.sub}>
        Sent to +63 {formatPhone(phone)} · <button type="button" className={styles.resend}>Resend code</button>
      </p>
      <div className={styles.boxes}>
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className={[styles.box, otp.length === i ? styles.active : ''].join(' ')}>
            {otp[i] || ''}
          </div>
        ))}
      </div>
      <div className={styles.spacer} />
      <NumberPad onKey={onKey} />
    </ScreenShell>
  );
}
