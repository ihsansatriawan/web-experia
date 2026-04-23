import styles from './Problem.module.css';
import { problems } from '../content/problems';
import SectionLabel from '../components/SectionLabel';
import Reveal from '../components/Reveal';

export default function Problem() {
  return (
    <section id="problem" className={styles.problem}>
      <div className="container">
        <div className={styles.head}>
          <Reveal>
            <SectionLabel>Tantangan Nyata</SectionLabel>
          </Reveal>
          <Reveal>
            <h2>
              Mengapa Cara Belajar<br />Konvensional Tidak Cukup?
            </h2>
          </Reveal>
          <Reveal>
            <p className={styles.headIntro}>
              Sistem pendidikan tradisional masih banyak mengandalkan hafalan dan ceramah satu arah. Anak menjadi pasif dan kehilangan rasa ingin tahu alami mereka.
            </p>
          </Reveal>
        </div>
        <div className={styles.grid}>
          {problems.map((p, i) => (
            <Reveal key={p.number} delay={(i + 1) as 1 | 2 | 3}>
              <div className={styles.card}>
                <div className={styles.number}>{p.number}</div>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
