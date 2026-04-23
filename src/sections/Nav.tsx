import { useEffect, useState } from 'react';
import styles from './Nav.module.css';
import { navLinks } from '../content/navLinks';
import { useScrolled } from '../hooks/useScrolled';
import Button from '../components/Button';

export default function Nav() {
  const scrolled = useScrolled(48);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  const navCls = `${styles.nav} ${scrolled ? styles.scrolled : ''}`;
  const hamCls = `${styles.ham} ${open ? styles.open : ''}`;
  const mobileCls = `${styles.mobile} ${open ? styles.open : ''}`;

  return (
    <>
      <nav className={navCls}>
        <div className="container">
          <div className={styles.inner}>
            <div className={styles.logoWrap}>
              <div className={styles.experia}>
                Experia<span>.</span>
              </div>
              <div className={styles.by}>by Nalaria</div>
            </div>
            <ul className={styles.links}>
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href}>{l.label}</a>
                </li>
              ))}
            </ul>
            <span className={styles.cta}>
              <Button variant="primary" href="#cta">
                Kolaborasi Sekarang
              </Button>
            </span>
            <button
              className={hamCls}
              aria-label="Menu"
              onClick={() => setOpen((o) => !o)}
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
      </nav>
      <div className={mobileCls}>
        {navLinks.map((l) => (
          <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
            {l.label}
          </a>
        ))}
        <a
          href="#cta"
          className={styles.mobCta}
          onClick={() => setOpen(false)}
        >
          Kolaborasi Sekarang →
        </a>
      </div>
    </>
  );
}
