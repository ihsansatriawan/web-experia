import type { ReactNode } from 'react';
import styles from './Button.module.css';

type ButtonVariant = 'primary' | 'ghost' | 'white' | 'outline-orange';

interface ButtonProps {
  variant: ButtonVariant;
  href?: string;
  onClick?: () => void;
  className?: string;
  children: ReactNode;
}

const variantClass: Record<ButtonVariant, string> = {
  primary: styles.primary,
  ghost: styles.ghost,
  white: styles.white,
  'outline-orange': styles.outlineOrange,
};

export default function Button({
  variant,
  href,
  onClick,
  className,
  children,
}: ButtonProps) {
  const cls = [styles.btn, variantClass[variant], className]
    .filter(Boolean)
    .join(' ');

  if (href) {
    return (
      <a href={href} className={cls} onClick={onClick}>
        {children}
      </a>
    );
  }
  return (
    <button type="button" className={cls} onClick={onClick}>
      {children}
    </button>
  );
}
