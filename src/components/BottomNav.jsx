import { NavLink } from 'react-router-dom';
import styles from './BottomNav.module.css';

// items: [{ to, icon, label, matchPrefix? }]
export default function BottomNav({ items }) {
  return (
    <nav className={styles.nav} aria-label="Primary">
      {items.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          end={!item.matchPrefix}
          className={({ isActive }) => [styles.item, isActive ? styles.active : ''].join(' ').trim()}
        >
          <span className={styles.icon} aria-hidden="true">{item.icon}</span>
          <span className={styles.label}>{item.label}</span>
        </NavLink>
      ))}
    </nav>
  );
}
