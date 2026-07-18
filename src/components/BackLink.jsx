import { useNavigate } from 'react-router-dom';
import styles from './BackLink.module.css';

export default function BackLink({ to, onClick, children = '← Back' }) {
  const navigate = useNavigate();
  const handleClick = onClick || (() => (to ? navigate(to) : navigate(-1)));
  return (
    <button type="button" className={styles.back} onClick={handleClick}>
      {children}
    </button>
  );
}
