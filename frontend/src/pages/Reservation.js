import React, { useState } from 'react';
import { reservationAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

const TIME_SLOTS = ['۱۱:۰۰', '۱۲:۰۰', '۱۳:۰۰', '۱۴:۰۰', '۱۵:۰۰', '۱۶:۰۰', '۱۷:۰۰', '۱۸:۰۰', '۱۹:۰۰', '۲۰:۰۰', '۲۱:۰۰', '۲۲:۰۰'];
const TIME_SLOTS_EN = ['11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00', '21:00', '22:00'];

export default function ReservationPage() {
  const { user } = useAuth();
  const [form, setForm] = useState({
    name: user ? `${user.first_name} ${user.last_name}` : '',
    phone: '',
    date: '',
    time: '',
    guests: 2,
    note: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!form.date || !form.time) {
      setError('لطفاً تاریخ و ساعت را انتخاب کنید');
      return;
    }
    const timeIdx = TIME_SLOTS.indexOf(form.time);
    const timeEn = timeIdx >= 0 ? TIME_SLOTS_EN[timeIdx] : form.time;
    setLoading(true);
    try {
      await reservationAPI.create({ ...form, time: timeEn });
      setSubmitted(true);
    } catch {
      setError('خطا در ثبت رزرو. لطفاً دوباره تلاش کنید.');
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div style={styles.page}>
        <div style={styles.successBox}>
          <div style={styles.successIcon}>✅</div>
          <h2 style={styles.successTitle}>رزرو شما با موفقیت ثبت شد!</h2>
          <div style={styles.confirmDetails}>
            <p><strong>نام:</strong> {form.name}</p>
            <p><strong>تاریخ:</strong> {form.date}</p>
            <p><strong>ساعت:</strong> {form.time}</p>
            <p><strong>تعداد نفر:</strong> {form.guests}</p>
          </div>
          <p style={styles.confirmNote}>تیم ما با شماره {form.phone} با شما تماس خواهند گرفت.</p>
          <button style={styles.newBtn} onClick={() => { setSubmitted(false); setForm({ ...form, date: '', time: '', note: '' }); }}>
            رزرو جدید
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <h1 style={styles.headerTitle}>رزرو میز</h1>
        <p style={styles.headerSub}>میز خود را از پیش رزرو کنید</p>
      </div>

      <div style={styles.container}>
        <div style={styles.grid}>
          {/* Form */}
          <div style={styles.formBox}>
            <h2 style={styles.boxTitle}>اطلاعات رزرو</h2>
            {error && <div style={styles.error}>{error}</div>}

            <form onSubmit={handleSubmit} style={styles.form}>
              <div style={styles.formGroup}>
                <label style={styles.label}>نام و نام خانوادگی *</label>
                <input style={styles.input} value={form.name}
                  onChange={e => setForm({ ...form, name: e.target.value })} required />
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>شماره تماس *</label>
                <input style={styles.input} value={form.phone} placeholder="09xxxxxxxxx"
                  onChange={e => setForm({ ...form, phone: e.target.value })} required />
              </div>

              <div style={styles.row}>
                <div style={{ ...styles.formGroup, flex: 1 }}>
                  <label style={styles.label}>تاریخ *</label>
                  <input style={styles.input} type="date" value={form.date}
                    min={new Date().toISOString().split('T')[0]}
                    onChange={e => setForm({ ...form, date: e.target.value })} required />
                </div>
                <div style={{ ...styles.formGroup, flex: 1 }}>
                  <label style={styles.label}>تعداد نفر *</label>
                  <select style={styles.input} value={form.guests}
                    onChange={e => setForm({ ...form, guests: Number(e.target.value) })}>
                    {[1,2,3,4,5,6,7,8].map(n => (
                      <option key={n} value={n}>{n} نفر</option>
                    ))}
                  </select>
                </div>
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>ساعت *</label>
                <div style={styles.timeGrid}>
                  {TIME_SLOTS.map((t, i) => (
                    <button key={t} type="button"
                      style={{ ...styles.timeBtn, ...(form.time === t ? styles.timeBtnActive : {}) }}
                      onClick={() => setForm({ ...form, time: t })}>
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>یادداشت (اختیاری)</label>
                <textarea style={{ ...styles.input, height: '80px', resize: 'vertical' }}
                  placeholder="درخواست‌های خاص، مناسبت ویژه و..."
                  value={form.note}
                  onChange={e => setForm({ ...form, note: e.target.value })} />
              </div>

              <button type="submit" style={styles.submitBtn} disabled={loading}>
                {loading ? 'در حال ثبت...' : 'تأیید رزرو'}
              </button>
            </form>
          </div>

          {/* Info */}
          <div style={styles.infoBox}>
            <div style={styles.infoCard}>
              <h3 style={styles.infoTitle}>🕐 ساعات کاری</h3>
              <p>شنبه تا چهارشنبه: ۸:۰۰ - ۲۳:۰۰</p>
              <p>پنجشنبه: ۸:۰۰ - ۲۴:۰۰</p>
              <p>جمعه: ۱۰:۰۰ - ۲۴:۰۰</p>
            </div>
            <div style={styles.infoCard}>
              <h3 style={styles.infoTitle}>📍 آدرس</h3>
              <p>تهران، خیابان ولیعصر، کوچه آرامش، پلاک ۱۲</p>
            </div>
            <div style={styles.infoCard}>
              <h3 style={styles.infoTitle}>📞 تماس</h3>
              <p>۰۲۱-۱۲۳۴۵۶۷۸</p>
              <p>۰۹۱۲-۳۴۵۶۷۸۹</p>
            </div>
            <div style={styles.infoCard}>
              <h3 style={styles.infoTitle}>ℹ️ قوانین رزرو</h3>
              <ul style={styles.rulesList}>
                <li>رزرو حداقل ۲ ساعت قبل از ورود</li>
                <li>لغو رزرو تا ۱ ساعت قبل امکان‌پذیر است</li>
                <li>میز ۱۵ دقیقه نگه داشته می‌شود</li>
                <li>برای مناسبت‌های ویژه تماس بگیرید</li>
              </ul>
            </div>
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
  grid: { display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '25px' },
  formBox: {
    backgroundColor: '#fff', padding: '30px', borderRadius: '12px',
    boxShadow: '0 4px 15px rgba(0,0,0,0.08)',
  },
  infoBox: { display: 'flex', flexDirection: 'column', gap: '15px' },
  infoCard: {
    backgroundColor: '#fff', padding: '20px', borderRadius: '10px',
    boxShadow: '0 4px 15px rgba(0,0,0,0.06)',
  },
  infoTitle: { color: '#2c1810', marginBottom: '10px', fontSize: '1rem' },
  rulesList: { paddingRight: '15px', color: '#555', lineHeight: '1.8', fontSize: '0.9rem' },
  boxTitle: { color: '#2c1810', fontSize: '1.2rem', marginBottom: '20px' },
  error: {
    backgroundColor: '#fee', border: '1px solid #fcc', color: '#c00',
    padding: '10px', borderRadius: '8px', marginBottom: '15px', fontSize: '0.9rem',
  },
  form: { display: 'flex', flexDirection: 'column', gap: '15px' },
  formGroup: { display: 'flex', flexDirection: 'column', gap: '6px' },
  label: { color: '#555', fontSize: '0.9rem', fontWeight: 'bold' },
  input: {
    padding: '10px 14px', border: '2px solid #e0d0c0',
    borderRadius: '8px', fontSize: '0.95rem', textAlign: 'right',
    color: '#333', fontFamily: 'inherit', width: '100%', boxSizing: 'border-box',
  },
  row: { display: 'flex', gap: '15px' },
  timeGrid: { display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '8px' },
  timeBtn: {
    padding: '8px 5px', border: '2px solid #e0d0c0', borderRadius: '6px',
    cursor: 'pointer', backgroundColor: '#fff', color: '#555', fontSize: '0.85rem',
  },
  timeBtnActive: { backgroundColor: '#d4a054', borderColor: '#d4a054', color: '#fff', fontWeight: 'bold' },
  submitBtn: {
    backgroundColor: '#2c1810', color: '#fff', padding: '14px',
    border: 'none', borderRadius: '8px', fontSize: '1rem',
    fontWeight: 'bold', cursor: 'pointer', marginTop: '5px',
  },
  successBox: {
    maxWidth: '500px', margin: '60px auto', backgroundColor: '#fff',
    padding: '40px', borderRadius: '16px', textAlign: 'center',
    boxShadow: '0 10px 40px rgba(0,0,0,0.12)',
  },
  successIcon: { fontSize: '3rem', marginBottom: '15px' },
  successTitle: { color: '#2e7d32', marginBottom: '20px' },
  confirmDetails: {
    backgroundColor: '#f5f5f5', padding: '15px', borderRadius: '8px',
    textAlign: 'right', marginBottom: '15px', lineHeight: '2',
  },
  confirmNote: { color: '#666', fontSize: '0.9rem', marginBottom: '20px' },
  newBtn: {
    backgroundColor: '#2c1810', color: '#fff', padding: '12px 30px',
    border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '1rem',
  },
};
