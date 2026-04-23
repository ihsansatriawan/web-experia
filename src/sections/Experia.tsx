import styles from './Experia.module.css';
import { traits } from '../content/traits';
import SectionLabel from '../components/SectionLabel';
import Reveal from '../components/Reveal';

export default function Experia() {
  return (
    <section id="experia" className={styles.experia}>
      <div className="container">
        <div className={styles.grid}>
          <Reveal>
            <div className={styles.img}>
              <img
                src="https://images.unsplash.com/photo-1588072432836-e10032774350?w=700&q=85&fit=crop"
                alt="Anak eksperimen sains"
              />
            </div>
          </Reveal>
          <div>
            <Reveal>
              <SectionLabel>Product Brand</SectionLabel>
            </Reveal>
            <Reveal>
              <h2 className={styles.heading}>
                Experia: Belajar<br />dengan <em>Melakukan</em>
              </h2>
            </Reveal>
            <Reveal>
              <p>
                Experia adalah produk unggulan Nalaria — program pembelajaran berbasis eksplorasi dan eksperimen langsung. Anak belajar bukan dengan mendengar, tapi dengan mencoba, menemukan, dan bertanya.
              </p>
            </Reveal>
            <div className={styles.traits}>
              {traits.map((t, i) => (
                <Reveal key={t.title} delay={(i + 1) as 1 | 2 | 3 | 4}>
                  <div className={styles.trait}>
                    <div
                      className={styles.tIco}
                      style={{ background: t.iconBg }}
                    >
                      {t.icon}
                    </div>
                    <div>
                      <div className={styles.tH}>{t.title}</div>
                      <div className={styles.tP}>{t.desc}</div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
