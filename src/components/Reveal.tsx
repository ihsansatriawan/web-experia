import { useRef, type ReactNode } from 'react';
import { useReveal } from '../hooks/useReveal';

interface RevealProps {
  children: ReactNode;
  delay?: 1 | 2 | 3 | 4;
}

export default function Reveal({ children, delay }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useReveal(ref);

  const className = [
    'reveal',
    visible ? 'vis' : '',
    delay ? `d${delay}` : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
