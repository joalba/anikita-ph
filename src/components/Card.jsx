import styles from './Card.module.css';

export default function Card({ children, as: Comp = 'div', className = '', padded = true, ...rest }) {
  return (
    <Comp className={[styles.card, padded ? styles.padded : '', className].join(' ').trim()} {...rest}>
      {children}
    </Comp>
  );
}
