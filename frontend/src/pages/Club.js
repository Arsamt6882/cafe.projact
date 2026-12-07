import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { clubAPI } from '../services/api';

const LEVELS = {
  bronze: { label: 'برنزی', color: '#cd7f32', min: 0, max: 500, icon: '🥉' },
  silver: { label: 'نقره‌ای', color: '#aaa', min: 500, max: 2000, icon: '🥈' },
  gold: { label: 'طلایی', color: '#d4a054', min: 2000, max: 5000, icon: '🥇' },
  platinum: { label: 'پلاتینیوم', color: '#5c9ead', min: 5000, max: 5000, icon: '💎' },
};

const BENEFITS = [
  { level: 'bronze', perks: ['۵٪ تخفیف روز تولد', 'ارسال خبرنامه', 'اطلاع از آفرهای ویژه'] },
  { level: 'silver', perks: ['۱۰٪ تخفیف روز تولد', 'یک نوشیدنی رایگان در ماه', 'اولویت رزرو میز'] },
  { level: 'gold', perks: ['۱۵٪ تخفیف دائمی', '۲ نوشیدنی رایگان در ماه', 'دسترسی به منوی VIP', 'دعوت به رویدادهای خاص'] },
  { level: 'platinum', perks: ['۲۵٪ تخفیف دائمی', 'نوشیدنی رایگان نامحدود در هفته', 'میز اختصاصی', 'مشاور شخصی کافه'] },
];

export default function ClubPage() {
  const { user } = useAuth();
  const [club, setClub] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      clubAPI.get()
        .then(res => setClub(res.data))
        .catch(() => setClub(null))
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, [user]);

  if (!user) {
    return (
      <div style={styles.page}>
        <div style={styles.header}>
          <h1 style={styles.headerTitle}>باشگاه مشتریان</h1>
        </div>
        <div style={styles.loginPrompt}>
          <div style={styles.loginIcon}>🏆</div>
          <h2>برای مشاهده باشگاه مشتریان وارد شوید</h2>
          <p style={styles.loginDesc}>با ثبت‌نام در کافه  کوکو از مزایای ویژه بهره‌مند شوید</p>
          <Link to="/login" style={styles.loginBtn}>ورود / ثبت‌نام</Link>
        </div>
        <LevelsInfo />
      </div>
    );
  }

  if (loading) return <div style={styles.loading}>در حال بارگذاری...</div>;

  const levelInfo = club ? LEVELS[club.level] : LEVELS.bronze;
  const progress = club
    ? Math.min(100, ((club.points - (LEVELS[club.level]?.min || 0)) / ((LEVELS[club.level]?.max || 500) - (LEVELS[club.level]?.min || 0))) * 100)
    : 0;

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <h1 style={styles.headerTitle}>باشگاه مشتریان</h1>
        <p style={styles.headerSub}>عضو یت ویژه شما در کافه کوکو   </p>
      </div>

      <div style={styles.container}>
        {club ? (
          <>
            {/* Card */}
            <div style={{ ...styles.memberCard, borderColor: levelInfo.color }}>
              <div style={styles.cardTop}>
                <div>
                  <p style={styles.cardLabel}>عضو کافه کوکو</p>
                  <h2 style={styles.cardName}>{user.first_name} {user.last_name}</h2>
                  <p style={styles.cardUsername}>@{user.username}</p>
                </div>
                <div style={styles.levelBadge}>
                  <span style={{ fontSize: '2.5rem' }}>{levelInfo.icon}</span>
                  <span style={{ ...styles.levelText, color: levelInfo.color }}>{levelInfo.label}</span>
                </div>
              </div>

              <div style={styles.pointsRow}>
                <div style={styles.pointBox}>
                  <span style={styles.pointNum}>{club.points.toLocaleString('fa-IR')}</span>
                  <span style={styles.pointLabel}>امتیاز</span>
                </div>
                <div style={styles.pointBox}>
                  <span style={styles.pointNum}>{Number(club.total_purchases).toLocaleString('fa-IR')}</span>
                  <span style={styles.pointLabel}>مجموع خرید (تومان)</span>
                </div>
                <div style={styles.pointBox}>
                  <span style={styles.pointNum}>{new Date(club.joined_at).toLocaleDateString('fa-IR')}</span>
                  <span style={styles.pointLabel}>تاریخ عضویت</span>
                </div>
              </div>

              {/* Progress bar */}
              {club.level !== 'platinum' && (
                <div style={styles.progressSection}>
                  <div style={styles.progressLabel}>
                    <span>پیشرفت به سطح بعدی</span>
                    <span style={{ color: levelInfo.color }}>{Math.round(progress)}٪</span>
                  </div>
                  <div style={styles.progressBar}>
                    <div style={{ ...styles.progressFill, width: `${progress}%`, backgroundColor: levelInfo.color }} />
                  </div>
                  <p style={styles.progressHint}>
                    {(LEVELS[club.level]?.max - club.points).toLocaleString('fa-IR')} امتیاز تا سطح بعدی
                  </p>
                </div>
              )}
            </div>

            {/* Current benefits */}
            <div style={styles.benefitsBox}>
              <h3 style={styles.benefitsTitle}>مزایای عضویت شما {levelInfo.icon}</h3>
              <ul style={styles.benefitsList}>
                {BENEFITS.find(b => b.level === club.level)?.perks.map((p, i) => (
                  <li key={i} style={styles.benefitItem}>✅ {p}</li>
                ))}
              </ul>
              <div style={styles.earnPoints}>
                <h4>چطور امتیاز کسب کنید؟</h4>
                <div style={styles.earnGrid}>
                  <div style={styles.earnItem}><span>📝</span><span>ثبت نظرسنجی: ۵۰ امتیاز</span></div>
                  <div style={styles.earnItem}><span>☕</span><span>هر ۱۰,۰۰۰ تومان خرید: ۱۰ امتیاز</span></div>
                  <div style={styles.earnItem}><span>🎂</span><span>روز تولد: ۱۰۰ امتیاز</span></div>
                  <div style={styles.earnItem}><span>👥</span><span>معرفی دوست: ۲۰۰ امتیاز</span></div>
                </div>
              </div>
            </div>
          </>
        ) : (
          <div style={styles.noClub}>
            <p>اطلاعات باشگاه شما یافت نشد. لطفاً با پشتیبانی تماس بگیرید.</p>
          </div>
        )}

        <LevelsInfo />
      </div>
    </div>
  );
}

function LevelsInfo() {
  return (
    <div style={styles.levelsSection}>
      <h2 style={styles.levelsTitle}>سطوح عضویت</h2>
      <div style={styles.levelsGrid}>
        {Object.entries(LEVELS).map(([key, lvl]) => (
          <div key={key} style={{ ...styles.levelCard, borderTop: `4px solid ${lvl.color}` }}>
            <div style={styles.levelCardIcon}>{lvl.icon}</div>
            <h3 style={{ color: lvl.color }}>{lvl.label}</h3>
            <p style={styles.levelRange}>از {lvl.min.toLocaleString('fa-IR')} امتیاز</p>
            <ul style={styles.levelPerks}>
              {BENEFITS.find(b => b.level === key)?.perks.map((p, i) => (
                <li key={i} style={styles.levelPerk}>• {p}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  page: { direction: 'rtl', fontFamily: 'Vazirmatn, Tahoma, sans-serif' },
  header: {
    background: 'linear-gradient(135deg, #2c1810, #5c3317)',
    padding: '50px 20px', textAlign: 'center',
  },
  headerTitle: { color: '#d4a054', fontSize: '2rem', marginBottom: '10px' },
  headerSub: { color: '#f0e0c8' },
  container: { maxWidth: '1000px', margin: '0 auto', padding: '30px 20px 60px' },
  loading: { textAlign: 'center', padding: '80px', color: '#888', fontSize: '1.1rem' },
  loginPrompt: {
    textAlign: 'center', padding: '60px 20px',
    backgroundColor: '#fff', margin: '30px auto',
    maxWidth: '500px', borderRadius: '12px',
    boxShadow: '0 4px 15px rgba(0,0,0,0.08)',
  },
  loginIcon: { fontSize: '4rem', marginBottom: '15px' },
  loginDesc: { color: '#666', marginBottom: '25px' },
  loginBtn: {
    backgroundColor: '#d4a054', color: '#2c1810',
    padding: '12px 30px', borderRadius: '30px',
    fontWeight: 'bold', textDecoration: 'none', fontSize: '1rem',
  },
  memberCard: {
    backgroundColor: '#2c1810', color: '#f0e0c8',
    borderRadius: '16px', padding: '30px',
    border: '3px solid', marginBottom: '25px',
    boxShadow: '0 8px 30px rgba(0,0,0,0.2)',
  },
  cardTop: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '25px' },
  cardLabel: { color: '#d4a054', fontSize: '0.85rem', marginBottom: '5px' },
  cardName: { fontSize: '1.5rem', marginBottom: '3px' },
  cardUsername: { color: '#aaa', fontSize: '0.9rem' },
  levelBadge: { textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' },
  levelText: { fontWeight: 'bold', fontSize: '1rem', marginTop: '5px' },
  pointsRow: { display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '15px', marginBottom: '20px' },
  pointBox: { textAlign: 'center', backgroundColor: 'rgba(255,255,255,0.05)', padding: '12px', borderRadius: '8px' },
  pointNum: { display: 'block', fontSize: '1.3rem', fontWeight: 'bold', color: '#d4a054' },
  pointLabel: { fontSize: '0.8rem', color: '#aaa' },
  progressSection: { marginTop: '10px' },
  progressLabel: { display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '0.9rem' },
  progressBar: { height: '8px', backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: '4px', overflow: 'hidden' },
  progressFill: { height: '100%', borderRadius: '4px', transition: 'width 0.5s' },
  progressHint: { textAlign: 'left', color: '#aaa', fontSize: '0.8rem', marginTop: '5px' },
  benefitsBox: {
    backgroundColor: '#fff', padding: '25px', borderRadius: '12px',
    boxShadow: '0 4px 15px rgba(0,0,0,0.08)', marginBottom: '30px',
  },
  benefitsTitle: { color: '#2c1810', marginBottom: '15px', fontSize: '1.2rem' },
  benefitsList: { listStyle: 'none', padding: 0, marginBottom: '20px' },
  benefitItem: { padding: '7px 0', borderBottom: '1px solid #f0e0c8', color: '#333' },
  earnPoints: { backgroundColor: '#fdf6ee', padding: '15px', borderRadius: '8px', marginTop: '15px' },
  earnGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginTop: '10px' },
  earnItem: { display: 'flex', gap: '8px', color: '#555', fontSize: '0.9rem' },
  noClub: { textAlign: 'center', padding: '40px', color: '#888' },
  levelsSection: { marginTop: '30px' },
  levelsTitle: { textAlign: 'center', color: '#2c1810', fontSize: '1.5rem', marginBottom: '25px' },
  levelsGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: '20px' },
  levelCard: {
    backgroundColor: '#fff', padding: '20px', borderRadius: '12px',
    boxShadow: '0 4px 15px rgba(0,0,0,0.08)', textAlign: 'center',
  },
  levelCardIcon: { fontSize: '2.5rem', marginBottom: '10px' },
  levelRange: { color: '#888', fontSize: '0.85rem', marginBottom: '10px' },
  levelPerks: { listStyle: 'none', padding: 0, textAlign: 'right' },
  levelPerk: { padding: '4px 0', fontSize: '0.85rem', color: '#555' },
};
