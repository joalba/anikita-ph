import styles from './InfoNote.module.css';

export default function InfoNote({ children }) {
  return <div className={styles.note}>{children}</div>;
}
