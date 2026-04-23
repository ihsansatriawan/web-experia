import styles from './Gallery.module.css';
import { gallery } from '../content/gallery';
import SectionLabel from '../components/SectionLabel';
import Reveal from '../components/Reveal';

export default function Gallery() {
  return (
    <section id="gallery" className={styles.gallery}>
      <div className="container">
        <div className={styles.head}>
          <Reveal>
            <SectionLabel>Galeri Aktivitas</SectionLabel>
          </Reveal>
          <Reveal>
            <h2>
              Lihat Mereka<br />Bereksplorasi
            </h2>
          </Reveal>
        </div>
        <Reveal>
          <div className={styles.grid}>
            {gallery.map((g) => (
              <div
                key={g.src}
                className={`${styles.item} ${g.wide ? styles.wide : ''}`}
              >
                <img src={g.src} alt={g.alt} />
                <div className={styles.over}>
                  <span>{g.caption}</span>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
