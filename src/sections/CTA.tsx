import { useEffect, useState } from 'react';
import styles from './CTA.module.css';
import SectionLabel from '../components/SectionLabel';
import Button from '../components/Button';
import Reveal from '../components/Reveal';

type FormStatus = 'idle' | 'sent' | 'invalid';

export default function CTA() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<FormStatus>('idle');

  useEffect(() => {
    if (status === 'idle') return;
    const ms = status === 'sent' ? 3000 : 1500;
    const t = setTimeout(() => setStatus('idle'), ms);
    return () => clearTimeout(t);
  }, [status]);

  const onSubmit = () => {
    if (email.includes('@')) {
      setStatus('sent');
      setEmail('');
    } else {
      setStatus('invalid');
    }
  };

  const inputCls = `${styles.input} ${status === 'invalid' ? styles.invalid : ''}`;
  const submitCls = `${styles.submit} ${status === 'sent' ? styles.sent : ''}`;

  return (
    <section id="cta" className={styles.cta}>
      <div className={`${styles.blob} ${styles.cb1}`}></div>
      <div className={`${styles.blob} ${styles.cb2}`}></div>
      <div className="container">
        <div className={styles.in}>
          <Reveal>
            <SectionLabel color="var(--primary-soft)">Siap Berkolaborasi?</SectionLabel>
          </Reveal>
          <Reveal>
            <h2>
              Mari Hadirkan Experia<br />di Sekolah Anda
            </h2>
          </Reveal>
          <Reveal>
            <p className={styles.intro}>
              Bergabunglah dengan 500+ sekolah yang telah merasakan transformasi nyata dalam cara anak-anak mereka belajar dan berkembang.
            </p>
          </Reveal>
          <Reveal>
            <div className={styles.btns}>
              <Button variant="primary" href="mailto:hello@nalaria.id">
                Hubungi Tim Kami
              </Button>
              <Button variant="outline-orange" href="#programs">
                Unduh Brosur Program
              </Button>
            </div>
          </Reveal>
          <Reveal delay={2}>
            <div className={styles.form}>
              <input
                className={inputCls}
                type="email"
                placeholder="Masukkan email sekolah Anda..."
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <Button
                variant="primary"
                onClick={onSubmit}
                className={submitCls}
              >
                {status === 'sent' ? '✓ Terkirim!' : 'Kirim →'}
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
