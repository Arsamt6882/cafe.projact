import React from 'react';
import { Link } from 'react-router-dom';

const features = [
  { icon: '☕', title: 'قهوه اصیل', desc: 'بهترین دانه‌های قهوه از سراسر جهان' },
  { icon: '🍰', title: 'شیرینی‌های تازه', desc: 'پخته شده هر روز صبح توسط شیرینی‌پز ما' },
  { icon: '🌿', title: 'فضای آرام', desc: 'محیطی دنج برای کار و استراحت' },
  { icon: '🎵', title: 'موسیقی زنده', desc: 'هر جمعه شب از ساعت ۸ تا ۱۱' },
];

export default function Home() {
  return (
    <div style={styles.page}>
      {/* Hero */}
      <section style={styles.hero}>
        <div style={styles.heroOverlay}>
          <h1 style={styles.heroTitle}>cafe coco</h1>
          <p style={styles.heroSub}>جایی که هر لحظه با طعم قهوه ماندگار می‌شود</p>
          <div style={styles.heroBtns}>
            <Link to="/menu" style={styles.btnPrimary}>مشاهده منو</Link>
            <Link to="/reservation" style={styles.btnSecondary}>رزرو میز</Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section style={styles.section}>
        <h2 style={styles.sectionTitle}>why cafe coco?</h2>
        <div style={styles.grid4}>
          {features.map((f, i) => (
            <div key={i} style={styles.featureCard}>
              <div style={styles.featureIcon}>{f.icon}</div>
              <h3 style={styles.featureTitle}>{f.title}</h3>
              <p style={styles.featureDesc}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* About */}
      <section style={{ ...styles.section, backgroundColor: '#fdf6ee' }}>
        <div style={styles.aboutGrid}>
          <div style={styles.aboutText}>
            <h2 style={styles.sectionTitle}>درباره ما</h2>
            <p style={styles.aboutP}>
              کافه کوکو از سال ۱۳۹۵ با هدف ایجاد فضایی گرم و صمیمی برای عاشقان قهوه افتتاح شد.
              ما با انتخاب بهترین دانه‌های قهوه از برزیل، اتیوپی و کلمبیا، تجربه‌ای منحصربه‌فرد
              برای مشتریان عزیزمان فراهم می‌کنیم.
            </p>
            <p style={styles.aboutP}>
              تیم ما متشکل از باریستاهای حرفه‌ای است که با عشق و دقت، هر فنجان قهوه را آماده می‌کنند.
            </p>
            <div style={styles.stats}>
              <div style={styles.stat}><span style={styles.statNum}>۵۰۰۰+</span><span>مشتری راضی</span></div>
              <div style={styles.stat}><span style={styles.statNum}>۸+</span><span>سال تجربه</span></div>
              <div style={styles.stat}><span style={styles.statNum}>۳۰+</span><span>نوع نوشیدنی</span></div>
            </div>
          </div>
          <div style={styles.aboutImgBox}>
            <div style={styles.aboutImgPlaceholder}>☕</div>
          </div>
        </div>
      </section>

      {/* Hours */}
      <section style={styles.section}>
        <h2 style={styles.sectionTitle}>ساعات کاری</h2>
        <div style={styles.hoursGrid}>
          {[
            { day: 'شنبه تا چهارشنبه', time: '۸:۰۰ - ۲۳:۰۰' },
            { day: 'پنجشنبه', time: '۸:۰۰ - ۲۴:۰۰' },
            { day: 'جمعه', time: '۱۰:۰۰ - ۲۴:۰۰' },
          ].map((h, i) => (
            <div key={i} style={styles.hourCard}>
              <strong>{h.day}</strong>
              <span style={styles.hourTime}>{h.time}</span>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={styles.ctaSection}>
        <h2 style={{ color: '#fff', marginBottom: '10px' }}>عضو باشگاه مشتریان شوید</h2>
        <p style={{ color: '#f0e0c8', marginBottom: '20px' }}>از تخفیف‌ها و مزایای ویژه بهره‌مند شوید</p>
        <Link to="/login" style={styles.btnPrimary}>ثبت‌نام رایگان</Link>
      </section>
    </div>
  );
}

const styles = {
  page: { direction: 'rtl', fontFamily: 'Vazirmatn, Tahoma, sans-serif' },
  hero: {
    minHeight: '80vh',
    background: 'linear-gradient(135deg, #2c1810 0%, #5c3317 50%, #8b5e3c 100%)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  heroOverlay: { textAlign: 'center', padding: '40px 20px' },
  heroTitle: { color: '#d4a054', fontSize: 'clamp(2rem,6vw,4rem)', marginBottom: '15px', textShadow: '2px 2px 8px rgba(0,0,0,0.5)' },
  heroSub: { color: '#f0e0c8', fontSize: '1.2rem', marginBottom: '35px' },
  heroBtns: { display: 'flex', gap: '15px', justifyContent: 'center', flexWrap: 'wrap' },
  btnPrimary: {
    backgroundColor: '#d4a054', color: '#2c1810',
    padding: '12px 30px', borderRadius: '30px',
    fontWeight: 'bold', textDecoration: 'none', fontSize: '1rem',
  },
  btnSecondary: {
    backgroundColor: 'transparent', color: '#d4a054',
    border: '2px solid #d4a054',
    padding: '12px 30px', borderRadius: '30px',
    fontWeight: 'bold', textDecoration: 'none', fontSize: '1rem',
  },
  section: { padding: '60px 20px', maxWidth: '1200px', margin: '0 auto' },
  sectionTitle: { textAlign: 'center', color: '#2c1810', fontSize: '2rem', marginBottom: '40px' },
  grid4: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: '25px' },
  featureCard: {
    backgroundColor: '#fff', padding: '30px 20px', borderRadius: '12px',
    textAlign: 'center', boxShadow: '0 4px 15px rgba(0,0,0,0.08)',
    border: '1px solid #f0e0c8',
  },
  featureIcon: { fontSize: '2.5rem', marginBottom: '15px' },
  featureTitle: { color: '#2c1810', fontSize: '1.1rem', marginBottom: '10px' },
  featureDesc: { color: '#666', fontSize: '0.9rem', lineHeight: '1.6' },
  aboutGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '50px', alignItems: 'center' },
  aboutText: {},
  aboutP: { color: '#555', lineHeight: '1.8', marginBottom: '15px' },
  stats: { display: 'flex', gap: '30px', marginTop: '25px' },
  stat: { display: 'flex', flexDirection: 'column', alignItems: 'center', color: '#666' },
  statNum: { fontSize: '2rem', fontWeight: 'bold', color: '#d4a054' },
  aboutImgBox: { display: 'flex', justifyContent: 'center' },
  aboutImgPlaceholder: {
    width: '250px', height: '250px', backgroundColor: '#2c1810',
    borderRadius: '50%', display: 'flex', alignItems: 'center',
    justifyContent: 'center', fontSize: '6rem',
  },
  hoursGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: '20px', maxWidth: '700px', margin: '0 auto' },
  hourCard: {
    backgroundColor: '#2c1810', color: '#f0e0c8',
    padding: '20px', borderRadius: '10px',
    display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px',
  },
  hourTime: { color: '#d4a054', fontSize: '1.1rem' },
  ctaSection: {
    backgroundColor: '#2c1810', padding: '60px 20px',
    textAlign: 'center',
  },
};
