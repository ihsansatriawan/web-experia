import styles from './Programs.module.css';
import { programs } from '../content/programs';
import SectionLabel from '../components/SectionLabel';
import Reveal from '../components/Reveal';

export default function Programs() {
  return (
    <section id="programs" className={styles.programs}>
      <div className="container">
        <div className={styles.head}>
          <Reveal>
            <SectionLabel>Jenjang Program</SectionLabel>
          </Reveal>
          <Reveal>
            <h2>
              Dirancang untuk<br />Setiap Tahap Tumbuh
            </h2>
          </Reveal>
          <Reveal>
            <p className={styles.headIntro}>
              Setiap program disesuaikan dengan tahap perkembangan kognitif dan emosional anak — dari TK hingga SD kelas 6.
            </p>
          </Reveal>
        </div>
        <div className={styles.grid}>
          {programs.map((p, i) => (
            <Reveal key={p.title} delay={(i + 1) as 1 | 2 | 3}>
              <article className={`${styles.card} ${styles[p.variant]}`}>
                <div className={styles.cardHead}>
                  <span className={styles.badge}>{p.badge}</span>
                  <h3>{p.title}</h3>
                  <p className={styles.age}>{p.age}</p>
                </div>
                <div className={styles.thumb}>
                  <img src={p.image} alt={p.imageAlt} />
                </div>
                <div className={styles.feats}>
                  {p.features.map((f) => (
                    <div key={f} className={styles.feat}>
                      {f}
                    </div>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
