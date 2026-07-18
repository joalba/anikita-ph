import styles from './Button.module.css';

const variants = {
  primary: styles.primary,
  dark: styles.dark,
  outline: styles.outline,
  ghost: styles.ghost,
};

export default function Button({
  as: Comp = 'button', variant = 'primary', disabled = false, children, className = '', ...rest
}) {
  const cls = [styles.btn, variants[variant] || variants.primary, disabled ? styles.disabled : '', className].join(' ').trim();
  return (
    <Comp className={cls} disabled={Comp === 'button' ? disabled : undefined} aria-disabled={disabled || undefined} {...rest}>
      {children}
    </Comp>
  );
}
