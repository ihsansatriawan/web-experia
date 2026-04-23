import styles from './Benefits.module.css';
import { benefits } from '../content/benefits';
import SectionLabel from '../components/SectionLabel';
import Reveal from '../components/Reveal';

export default function Benefits() {
  return (
    <section id="benefits" className={styles.benefits}>
      <div className="container">
        <div className={styles.grid}>
          <div>
            <Reveal>
              <SectionLabel>Untuk Sekolah &amp; Orang Tua</SectionLabel>
            </Reveal>
            <Reveal>
              <h2>
                Investasi Terbaik<br />untuk Masa Depan Anak
              </h2>
            </Reveal>
            <Reveal>
              <p className={styles.intro}>
                Experia bukan sekadar tambahan kurikulum — ini adalah transformasi cara belajar yang memberi keunggulan nyata bagi sekolah dan anak didik.
              </p>
            </Reveal>
            <div className={styles.list}>
              {benefits.map((b, i) => (
                <Reveal key={b.title} delay={(i + 1) as 1 | 2 | 3 | 4}>
                  <div className={styles.item}>
                    <div className={styles.check}>✓</div>
                    <div>
                      <h4>{b.title}</h4>
                      <p>{b.desc}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
          <Reveal delay={2}>
            <div className={styles.vis}>
              <div className={`${styles.stat} ${styles.hero}`}>
                <div className={styles.statLabelEyebrow}>Engagement Boost</div>
                <div className={styles.statNum}>87%</div>
                <div className={styles.statLabel}>
                  Peningkatan keterlibatan siswa setelah implementasi Experia
                </div>
              </div>
              <div className={`${styles.stat} ${styles.secondary}`}>
                <div className={styles.statNum}>500+</div>
                <div className={styles.statLabel}>Sekolah mitra aktif</div>
              </div>
              <div className={`${styles.stat} ${styles.secondary}`}>
                <div className={styles.statNum}>4.9★</div>
                <div className={styles.statLabel}>Rating orang tua</div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
