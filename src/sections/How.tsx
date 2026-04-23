import styles from './How.module.css';
import { steps } from '../content/steps';
import SectionLabel from '../components/SectionLabel';
import Reveal from '../components/Reveal';

export default function How() {
  return (
    <section id="how" className={styles.how}>
      <div className="container">
        <div className={styles.head}>
          <Reveal>
            <SectionLabel>Cara Kerja</SectionLabel>
          </Reveal>
          <Reveal>
            <h2>
              Mudah Dimulai,<br />Terasa Perubahannya
            </h2>
          </Reveal>
        </div>
        <div className={styles.wrap}>
          <div className={styles.line}></div>
          <div className={styles.grid}>
            {steps.map((s, i) => {
              const isLast = i === steps.length - 1;
              return (
                <Reveal key={s.number} delay={(i + 1) as 1 | 2 | 3 | 4}>
                  <div className={`${styles.step} ${isLast ? styles.last : ''}`}>
                    <div className={styles.bubble}>
                      <span className={styles.number}>{s.number}</span>
                    </div>
                    <span className={styles.icon}>{s.icon}</span>
                    <h3>{s.title}</h3>
                    <p>{s.desc}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
