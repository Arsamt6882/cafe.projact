import React, { useState, useEffect } from 'react';
import { surveyAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

function StarRating({ value, onChange, label }) {
  const [hover, setHover] = useState(0);
  return (
    <div style={styles.ratingGroup}>
      <label style={styles.ratingLabel}>{label}</label>
      <div style={styles.stars}>
        {[1, 2, 3, 4, 5].map(star => (
          <span
            key={star}
            style={{ ...styles.star, color: star <= (hover || value) ? '#d4a054' : '#ddd' }}
            onClick={() => onChange(star)}
            onMouseEnter={() => setHover(star)}
            onMouseLeave={() => setHover(0)}
          >★</span>
        ))}
      </div>
    </div>
  );
}

export default function SurveyPage() {
  const { user } = useAuth();
  const [surveys, setSurveys] = useState([]);
  const [stats, setStats] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: user ? `${user.first_name} ${user.last_name}` : '',
    email: user?.email || '',
    phone: '',
    service_rating: 0,
    food_rating: 0,
    ambiance_rating: 0,
    comment: '',
    visit_date: new Date().toISOString().split('T')[0],
  });

  useEffect(() => {
    surveyAPI.getAll()
      .then(res => {
        setSurveys(res.data.surveys || []);
        setStats(res.data.stats);
      })
      .catch(() => {});
  }, [submitted]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.service_rating || !form.food_rating || !form.ambiance_rating) {
      alert('لطفاً به همه موارد امتیاز دهید');
      return;
    }
    setLoading(true);
    try {
      await surveyAPI.submit(form);
      setSubmitted(true);
      setForm({ ...form, service_rating: 0, food_rating: 0, ambiance_rating: 0, comment: '' });
    } catch {
      alert('خطا در ارسال نظرسنجی');
    } finally {
      setLoading(false);
    }
  };

  const avgOverall = stats
    ? (((stats.avg_service || 0) + (stats.avg_food || 0) + (stats.avg_ambiance || 0)) / 3).toFixed(1)
    : '—';

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <h1 style={styles.headerTitle}>نظرسنجی مشتریان</h1>
        <p style={styles.headerSub}>نظر شما برای ما ارزشمند است</p>
      </div>

      <div style={styles.container}>
        {/* Stats */}
        {stats && (
          <div style={styles.statsRow}>
            <div style={styles.statCard}>
              <span style={styles.statNum}>{avgOverall}</span>
              <span style={styles.statLabel}>امتیاز کلی از ۵</span>
            </div>
            <div style={styles.statCard}>
              <span style={styles.statNum}>{stats.avg_service?.toFixed(1) || '—'}</span>
              <span style={styles.statLabel}>کیفیت خدمات</span>
            </div>
            <div style={styles.statCard}>
              <span style={styles.statNum}>{stats.avg_food?.toFixed(1) || '—'}</span>
              <span style={styles.statLabel}>کیفیت غذا</span>
            </div>
            <div style={styles.statCard}>
              <span style={styles.statNum}>{stats.avg_ambiance?.toFixed(1) || '—'}</span>
              <span style={styles.statLabel}>کیفیت فضا</span>
            </div>
          </div>
        )}

        {submitted && (
          <div style={styles.success}>
            ✅ نظر شما با موفقیت ثبت شد! از مشارکت شما سپاسگزاریم.
            <button style={styles.newSurveyBtn} onClick={() => setSubmitted(false)}>ثبت نظر جدید</button>
          </div>
        )}

        <div style={styles.mainGrid}>
          {/* Form */}
          <div style={styles.formBox}>
            <h2 style={styles.boxTitle}>ثبت نظر جدید</h2>
            <form onSubmit={handleSubmit} style={styles.form}>
              <div style={styles.row}>
                <input style={styles.input} placeholder="نام شما" value={form.name}
                  onChange={e => setForm({ ...form, name: e.target.value })} required />
                <input style={styles.input} placeholder="ایمیل (اختیاری)" value={form.email}
                  onChange={e => setForm({ ...form, email: e.target.value })} type="email" />
              </div>
              <input style={styles.input} placeholder="شماره تلفن (اختیاری)" value={form.phone}
                onChange={e => setForm({ ...form, phone: e.target.value })} />
              <input style={styles.input} type="date" value={form.visit_date}
                onChange={e => setForm({ ...form, visit_date: e.target.value })} required />

              <div style={styles.ratingsBox}>
                <StarRating label="کیفیت خدمات" value={form.service_rating}
                  onChange={v => setForm({ ...form, service_rating: v })} />
                <StarRating label="کیفیت غذا و نوشیدنی" value={form.food_rating}
                  onChange={v => setForm({ ...form, food_rating: v })} />
                <StarRating label="فضا و محیط" value={form.ambiance_rating}
                  onChange={v => setForm({ ...form, ambiance_rating: v })} />
              </div>

              <textarea
                style={{ ...styles.input, height: '100px', resize: 'vertical' }}
                placeholder="نظر و پیشنهاد شما..."
                value={form.comment}
                onChange={e => setForm({ ...form, comment: e.target.value })}
              />
              <button type="submit" style={styles.submitBtn} disabled={loading}>
                {loading ? 'در حال ارسال...' : 'ارسال نظر'}
              </button>
            </form>
          </div>

          {/* Recent reviews */}
          <div style={styles.reviewsBox}>
            <h2 style={styles.boxTitle}>نظرات اخیر</h2>
            {surveys.length === 0 ? (
              <p style={{ color: '#999', textAlign: 'center', padding: '20px' }}>هنوز نظری ثبت نشده</p>
            ) : (
              surveys.map(s => (
                <div key={s.id} style={styles.reviewCard}>
                  <div style={styles.reviewHeader}>
                    <strong style={{ color: '#2c1810' }}>{s.name}</strong>
                    <span style={styles.reviewDate}>{s.visit_date}</span>
                  </div>
                  <div style={styles.reviewRatings}>
                    <span>خدمات: {'★'.repeat(s.service_rating)}</span>
                    <span>غذا: {'★'.repeat(s.food_rating)}</span>
                    <span>فضا: {'★'.repeat(s.ambiance_rating)}</span>
                  </div>
                  {s.comment && <p style={styles.reviewComment}>{s.comment}</p>}
                </div>
              ))
            )}
          </div>
        </div>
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
  container: { maxWidth: '1100px', margin: '0 auto', padding: '30px 20px 60px' },
  statsRow: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(150px,1fr))', gap: '15px', marginBottom: '30px' },
  statCard: {
    backgroundColor: '#2c1810', color: '#f0e0c8',
    padding: '20px', borderRadius: '10px', textAlign: 'center',
    display: 'flex', flexDirection: 'column', gap: '5px',
  },
  statNum: { fontSize: '2rem', fontWeight: 'bold', color: '#d4a054' },
  statLabel: { fontSize: '0.85rem' },
  success: {
    backgroundColor: '#e8f5e9', border: '1px solid #a5d6a7', color: '#2e7d32',
    padding: '15px 20px', borderRadius: '10px', marginBottom: '20px',
    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
  },
  newSurveyBtn: {
    backgroundColor: '#2e7d32', color: '#fff',
    border: 'none', padding: '8px 15px', borderRadius: '6px', cursor: 'pointer',
  },
  mainGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' },
  formBox: { backgroundColor: '#fff', padding: '25px', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.08)' },
  reviewsBox: { backgroundColor: '#fff', padding: '25px', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.08)', overflowY: 'auto', maxHeight: '600px' },
  boxTitle: { color: '#2c1810', marginBottom: '20px', fontSize: '1.2rem' },
  form: { display: 'flex', flexDirection: 'column', gap: '12px' },
  row: { display: 'flex', gap: '10px' },
  input: {
    flex: 1, padding: '10px 14px', border: '2px solid #e0d0c0',
    borderRadius: '8px', fontSize: '0.9rem', textAlign: 'right', color: '#333',
    fontFamily: 'inherit',
  },
  ratingsBox: { backgroundColor: '#fdf6ee', padding: '15px', borderRadius: '8px', display: 'flex', flexDirection: 'column', gap: '10px' },
  ratingGroup: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  ratingLabel: { color: '#555', fontSize: '0.9rem' },
  stars: { display: 'flex', gap: '3px', direction: 'ltr' },
  star: { fontSize: '1.5rem', cursor: 'pointer', transition: 'color 0.1s' },
  submitBtn: {
    backgroundColor: '#2c1810', color: '#fff',
    padding: '12px', border: 'none', borderRadius: '8px',
    fontSize: '1rem', fontWeight: 'bold', cursor: 'pointer',
  },
  reviewCard: {
    borderBottom: '1px solid #f0e0c8', paddingBottom: '15px',
    marginBottom: '15px',
  },
  reviewHeader: { display: 'flex', justifyContent: 'space-between', marginBottom: '5px' },
  reviewDate: { color: '#999', fontSize: '0.85rem' },
  reviewRatings: { display: 'flex', gap: '12px', color: '#d4a054', fontSize: '0.85rem', marginBottom: '5px' },
  reviewComment: { color: '#555', fontSize: '0.9rem', lineHeight: '1.5' },
};
