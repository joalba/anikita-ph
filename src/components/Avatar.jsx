import styles from './Avatar.module.css';

export default function Avatar({ emoji = '👤', size = 46, tint = 'var(--color-sage)' }) {
  return (
    <span
      className={styles.avatar}
      style={{ width: size, height: size, fontSize: size * 0.44, background: tint }}
      aria-hidden="true"
    >
      {emoji}
    </span>
  );
}
