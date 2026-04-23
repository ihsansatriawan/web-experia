import type { ReactNode } from 'react';
import styles from './SectionLabel.module.css';

interface SectionLabelProps {
  children: ReactNode;
  color?: string;
}

export default function SectionLabel({ children, color }: SectionLabelProps) {
  return (
    <p className={styles.label} style={color ? { color } : undefined}>
      {children}
    </p>
  );
}
