import styles from './ScreenShell.module.css';

// Full-height mobile-first screen: safe-area padding, scrollable content,
// optional fixed bottom nav slot. Real full-screen PWA layout — no device bezel.
export default function ScreenShell({ children, nav, padded = true, center = false }) {
  return (
    <div className={styles.shell}>
      <div className={[styles.content, padded ? styles.padded : '', center ? styles.center : ''].join(' ')}>
        {children}
      </div>
      {nav}
    </div>
  );
}
