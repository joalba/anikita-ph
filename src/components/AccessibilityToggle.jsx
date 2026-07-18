import { useAppState, useAppDispatch } from '../state/AppContext.jsx';
import styles from './AccessibilityToggle.module.css';

export default function AccessibilityToggle() {
  const { largeText } = useAppState();
  const dispatch = useAppDispatch();
  return (
    <button
      type="button"
      className={[styles.toggle, largeText ? styles.on : ''].join(' ').trim()}
      onClick={() => dispatch({ type: 'TOGGLE_LARGE_TEXT' })}
      aria-pressed={largeText}
      aria-label={largeText ? 'Turn off large text' : 'Turn on large text'}
      title="Large text"
    >
      Aa
    </button>
  );
}
