import styles from './Hero.module.css';
import { heroStats } from '../content/heroStats';
import Button from '../components/Button';
import Reveal from '../components/Reveal';

export default function Hero() {
  return (
    <section id="hero" className={styles.hero}>
      <div className={`${styles.blob} ${styles.hb1}`}></div>
      <div className={`${styles.blob} ${styles.hb2}`}></div>
      <div className={`${styles.blob} ${styles.hb3}`}></div>
      <div className="container">
        <div className={styles.grid}>
          <Reveal>
            <div className={styles.text}>
              <div className={styles.badge}>Program Unggulan 2025</div>
              <h1>
                Belajar Bukan<br />Duduk Diam.<br />
                <em>Belajar Adalah<br />Eksplorasi.</em>
              </h1>
              <p className={styles.subEn}>
                Learning is not sitting still. Learning is exploration.
              </p>
              <p>
                Experia by Nalaria menghadirkan program belajar berbasis eksplorasi — dirancang untuk menumbuhkan rasa ingin tahu, kemampuan berpikir, dan semangat belajar anak sejak dini.
              </p>
              <div className={styles.btns}>
                <Button variant="primary" href="#cta">
                  Mulai Kolaborasi →
                </Button>
                <Button variant="ghost" href="#programs">
                  Lihat Program
                </Button>
              </div>
              <div className={styles.divider}></div>
              <div className={styles.stats}>
                {heroStats.map((s) => (
                  <div key={s.label}>
                    <div className={styles.statN}>
                      {s.value}
                      <span>{s.suffix}</span>
                    </div>
                    <div className={styles.statL}>{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
          <Reveal delay={2}>
            <div className={styles.visual}>
              <div className={styles.frame}>
                <img
                  src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=700&q=85&fit=crop&crop=faces"
                  alt="Anak belajar eksplorasi"
                />
              </div>
              <div className={`${styles.floatCard} ${styles.fc1}`}>
                <div className={styles.fcIcon}>🔬</div>
                <div className={styles.fcNum}>120+</div>
                <div className={styles.fcTxt}>Modul Eksperimen</div>
              </div>
              <div className={`${styles.floatCard} ${styles.fc2}`}>
                <div className={styles.fcIcon}>⭐</div>
                <div className={styles.fcNum}>4.9/5</div>
                <div className={styles.fcTxt}>Rating Orang Tua</div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
