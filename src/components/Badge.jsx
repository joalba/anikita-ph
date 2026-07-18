import styles from './Badge.module.css';

// Accessibility rule from the brand: never signal status with color alone —
// always pair color with an icon/glyph and a text label.
export default function Badge({ children, tone = 'neutral', className = '' }) {
  return (
    <span className={[styles.badge, styles[tone] || styles.neutral, className].join(' ').trim()}>
      {children}
    </span>
  );
}
