import styles from './Solution.module.css';
import { solutions } from '../content/solutions';
import SectionLabel from '../components/SectionLabel';
import Reveal from '../components/Reveal';

export default function Solution() {
  return (
    <section id="solution" className={styles.solution}>
      <div className="container">
        <div className={styles.head}>
          <Reveal>
            <SectionLabel color="var(--primary-soft)">Solusi Experia</SectionLabel>
          </Reveal>
          <Reveal>
            <h2>
              Belajar Menjadi<br />Petualangan Nyata
            </h2>
          </Reveal>
          <Reveal>
            <p className={styles.headIntro}>
              Kit eksperimen, modul terstruktur, dan panduan fasilitasi yang dirancang khusus untuk membuat belajar jadi pengalaman yang tak terlupakan.
            </p>
          </Reveal>
        </div>
        <div className={styles.grid}>
          {solutions.map((s, i) => (
            <Reveal key={s.title} delay={(i + 1) as 1 | 2 | 3 | 4}>
              <div
                className={`${styles.card} ${s.highlight ? styles.highlight : ''}`}
              >
                <div className={styles.icon}>{s.icon}</div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
