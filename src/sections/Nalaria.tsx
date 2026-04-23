import styles from './Nalaria.module.css';
import { pillars } from '../content/pillars';
import SectionLabel from '../components/SectionLabel';
import Reveal from '../components/Reveal';

export default function Nalaria() {
  return (
    <section id="nalaria" className={styles.nalaria}>
      <div className="container">
        <div className={styles.grid}>
          <div>
            <Reveal>
              <SectionLabel>Master Brand</SectionLabel>
            </Reveal>
            <Reveal>
              <h2>
                Nalaria: Fondasi<br />Berpikir Jernih
              </h2>
            </Reveal>
            <Reveal>
              <p className={styles.intro}>
                Nalaria adalah platform pendidikan yang percaya bahwa setiap anak memiliki kapasitas luar biasa untuk berpikir, bernalar, dan memahami dunia. Kami membangun fondasi intelektual yang kuat — bukan sekadar hafalan.
              </p>
            </Reveal>
            <Reveal>
              <p className={styles.introItalic}>
                Nalaria is an education platform that believes every child has an extraordinary capacity for thinking, reasoning, and understanding their world.
              </p>
            </Reveal>
            <div className={styles.pillars}>
              {pillars.map((p, i) => (
                <Reveal key={p.title} delay={(i + 1) as 1 | 2 | 3 | 4}>
                  <div className={styles.card}>
                    <div className={styles.icon}>{p.icon}</div>
                    <div className={styles.title}>{p.title}</div>
                    <div className={styles.desc}>{p.desc}</div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
          <Reveal delay={2}>
            <div className={styles.quote}>
              <div className={styles.qText}>
                "Setiap anak adalah ilmuwan yang belum menemukan labnya."
              </div>
              <div className={styles.qSub}>
                — Visi Nalaria · Our founding vision
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
