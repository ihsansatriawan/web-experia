import styles from './Footer.module.css';
import { footerColumns } from '../content/footerLinks';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>
          <div>
            <div className={styles.brand}>
              Experia<span>.</span>
            </div>
            <div className={styles.by}>by Nalaria</div>
            <p className={styles.desc}>
              Program pembelajaran berbasis eksplorasi yang mengubah cara anak belajar — dari pasif menjadi aktif, dari menghafal menjadi menemukan.
            </p>
          </div>
          {footerColumns.map((col) => (
            <div key={col.heading}>
              <div className={styles.heading}>{col.heading}</div>
              <ul className={styles.links}>
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a href={l.href}>{l.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className={styles.bot}>
          <span className={styles.copy}>
            © 2025 Nalaria. All rights reserved. Experia is a product brand of PT Nalaria Edukasi Indonesia.
          </span>
          <span className={styles.copy}>Made with 💙 for Indonesian kids</span>
        </div>
      </div>
    </footer>
  );
}
