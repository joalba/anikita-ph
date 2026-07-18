import styles from './NumberPad.module.css';

const DIGITS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', 'del'];

// Farmer-side onboarding avoids typing entirely — a big tappable number pad
// instead of a text keyboard, per the brand's non-tech-savvy-user constraint.
export default function NumberPad({ onKey }) {
  return (
    <div className={styles.grid}>
      {DIGITS.map((d, i) => (
        d === '' ? (
          <div key={i} aria-hidden="true" />
        ) : (
          <button
            key={i}
            type="button"
            className={styles.key}
            onClick={() => onKey(d)}
            aria-label={d === 'del' ? 'Delete' : d}
          >
            {d === 'del' ? '⌫' : d}
          </button>
        )
      ))}
    </div>
  );
}
