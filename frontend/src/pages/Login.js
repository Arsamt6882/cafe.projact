import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [mode, setMode] = useState('login'); // 'login' | 'register'
  const [form, setForm] = useState({
    username: '', password: '', password2: '',
    first_name: '', last_name: '', email: '', phone: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login, register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      if (mode === 'login') {
        await login(form.username, form.password);
      } else {
        if (form.password !== form.password2) {
          setError('رمزهای عبور یکسان نیستند');
          setLoading(false);
          return;
        }
        await register(form);
      }
      navigate('/');
    } catch (err) {
      const data = err.response?.data;
      if (typeof data === 'object') {
        const msgs = Object.values(data).flat().join(' | ');
        setError(msgs);
      } else {
        setError('خطا در اتصال به سرور');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <div style={styles.logo}>☕</div>
        <h2 style={styles.title}>
          {mode === 'login' ? 'ورود به حساب کاربری' : 'ثبت نام کافه در کافه کوکو'}
        </h2>

        <div style={styles.tabs}>
          <button
            style={{ ...styles.tab, ...(mode === 'login' ? styles.tabActive : {}) }}
            onClick={() => { setMode('login'); setError(''); }}
          >ورود</button>
          <button
            style={{ ...styles.tab, ...(mode === 'register' ? styles.tabActive : {}) }}
            onClick={() => { setMode('register'); setError(''); }}
          >ثبت‌نام</button>
        </div>

        {error && <div style={styles.error}>{error}</div>}

        <form onSubmit={handleSubmit} style={styles.form}>
          {mode === 'register' && (
            <>
              <div style={styles.row}>
                <input style={styles.input} name="first_name" placeholder="نام" value={form.first_name} onChange={handleChange} required />
                <input style={styles.input} name="last_name" placeholder="نام خانوادگی" value={form.last_name} onChange={handleChange} required />
              </div>
              <input style={styles.input} name="email" type="email" placeholder="ایمیل" value={form.email} onChange={handleChange} required />
              <input style={styles.input} name="phone" placeholder="شماره موبایل" value={form.phone} onChange={handleChange} />
            </>
          )}
          <input style={styles.input} name="username" placeholder="نام کاربری" value={form.username} onChange={handleChange} required />
          <input style={styles.input} name="password" type="password" placeholder="رمز عبور" value={form.password} onChange={handleChange} required />
          {mode === 'register' && (
            <input style={styles.input} name="password2" type="password" placeholder="تکرار رمز عبور" value={form.password2} onChange={handleChange} required />
          )}

          <button type="submit" style={styles.submitBtn} disabled={loading}>
            {loading ? 'در حال پردازش...' : (mode === 'login' ? 'ورود' : 'ثبت‌نام')}
          </button>
        </form>

        {mode === 'login' && (
          <p style={styles.hint}>
            حساب کاربری ندارید؟{' '}
            <span style={styles.link} onClick={() => setMode('register')}>ثبت‌نام کنید</span>
          </p>
        )}
      </div>
    </div>
  );
}

const styles = {
  page: {
    direction: 'rtl', minHeight: '100vh',
    background: 'linear-gradient(135deg, #2c1810, #5c3317)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    padding: '20px', fontFamily: 'Vazirmatn, Tahoma, sans-serif',
  },
  card: {
    backgroundColor: '#fff', borderRadius: '16px',
    padding: '40px 35px', width: '100%', maxWidth: '480px',
    boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
  },
  logo: { textAlign: 'center', fontSize: '3rem', marginBottom: '10px' },
  title: { textAlign: 'center', color: '#2c1810', fontSize: '1.3rem', marginBottom: '20px' },
  tabs: { display: 'flex', marginBottom: '25px', borderRadius: '8px', overflow: 'hidden', border: '2px solid #d4a054' },
  tab: {
    flex: 1, padding: '10px', border: 'none', cursor: 'pointer',
    backgroundColor: '#fff', color: '#d4a054', fontWeight: 'bold', fontSize: '0.95rem',
  },
  tabActive: { backgroundColor: '#d4a054', color: '#fff' },
  error: {
    backgroundColor: '#fee', border: '1px solid #fcc',
    color: '#c00', padding: '10px', borderRadius: '8px',
    marginBottom: '15px', fontSize: '0.9rem',
  },
  form: { display: 'flex', flexDirection: 'column', gap: '12px' },
  row: { display: 'flex', gap: '10px' },
  input: {
    flex: 1, padding: '12px 15px', border: '2px solid #e0d0c0',
    borderRadius: '8px', fontSize: '0.95rem', outline: 'none',
    textAlign: 'right', color: '#333',
  },
  submitBtn: {
    backgroundColor: '#2c1810', color: '#fff',
    padding: '13px', border: 'none', borderRadius: '8px',
    fontSize: '1rem', fontWeight: 'bold', cursor: 'pointer',
    marginTop: '5px',
  },
  hint: { textAlign: 'center', marginTop: '15px', color: '#666', fontSize: '0.9rem' },
  link: { color: '#d4a054', cursor: 'pointer', fontWeight: 'bold' },
};
