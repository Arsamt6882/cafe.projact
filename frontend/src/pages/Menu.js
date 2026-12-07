import React, { useState, useEffect } from 'react';
import { menuAPI } from '../services/api';

const CATEGORIES = [
  { value: '', label: 'همه' },
  { value: 'coffee', label: '☕ قهوه' },
  { value: 'tea', label: '🍵 چای' },
  { value: 'cold', label: '🧃 نوشیدنی سرد' },
  { value: 'cake', label: '🍰 کیک و شیرینی' },
  { value: 'food', label: '🍽️ غذا' },
];

// آیتم‌های نمونه برای زمانی که بکند متصل نیست
const SAMPLE_ITEMS = [
  { id: 1, name: 'اسپرسو', category: 'coffee', price: 45000, description: 'قهوه اسپرسو خالص با دانه‌های اتیوپیایی', is_available: true },
  { id: 2, name: 'لاته', category: 'coffee', price: 65000, description: 'اسپرسو با شیر بخار داده شده', is_available: true },
  { id: 3, name: 'کاپوچینو', category: 'coffee', price: 60000, description: 'اسپرسو با فوم شیر غلیظ', is_available: true },
  { id: 4, name: 'موکا', category: 'coffee', price: 70000, description: 'قهوه با شکلات و شیر', is_available: true },
  { id: 5, name: 'چای ایرانی', category: 'tea', price: 25000, description: 'چای سیاه با نبات', is_available: true },
  { id: 6, name: 'دمنوش گیاهی', category: 'tea', price: 35000, description: 'ترکیبی از گیاهان معطر', is_available: true },
  { id: 7, name: 'آیس لاته', category: 'cold', price: 75000, description: 'لاته سرد با یخ', is_available: true },
  { id: 8, name: 'اسموتی توت‌فرنگی', category: 'cold', price: 85000, description: 'اسموتی میوه تازه', is_available: true },
  { id: 9, name: 'کیک شکلاتی', category: 'cake', price: 55000, description: 'کیک شکلاتی تازه', is_available: true },
  { id: 10, name: 'چیزکیک', category: 'cake', price: 65000, description: 'چیزکیک نیویورکی', is_available: true },
  { id: 11, name: 'ساندویچ کلاب', category: 'food', price: 95000, description: 'ساندویچ سه طبقه با مرغ', is_available: true },
  { id: 12, name: 'سالاد فصل', category: 'food', price: 75000, description: 'سالاد با سبزیجات تازه', is_available: true },
];

const EMOJI_MAP = { coffee: '☕', tea: '🍵', cold: '🧃', cake: '🍰', food: '🍽️' };

export default function MenuPage() {
  const [items, setItems] = useState([]);
  const [activeCategory, setActiveCategory] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    menuAPI.getAll(activeCategory)
      .then(res => setItems(res.data.results || res.data))
      .catch(() => {
        // استفاده از داده‌های نمونه
        const filtered = activeCategory
          ? SAMPLE_ITEMS.filter(i => i.category === activeCategory)
          : SAMPLE_ITEMS;
        setItems(filtered);
      })
      .finally(() => setLoading(false));
  }, [activeCategory]);

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <h1 style={styles.title}>منوی cafe coco</h1>
        <p style={styles.sub}>بهترین نوشیدنی‌ها و خوراکی‌ها برای لحظات شما</p>
      </div>

      <div style={styles.tabs}>
        {CATEGORIES.map(cat => (
          <button
            key={cat.value}
            style={{ ...styles.tab, ...(activeCategory === cat.value ? styles.tabActive : {}) }}
            onClick={() => { setActiveCategory(cat.value); setLoading(true); }}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {loading ? (
        <div style={styles.loading}>در حال بارگذاری...</div>
      ) : (
        <div style={styles.grid}>
          {items.map(item => (
            <div key={item.id} style={styles.card}>
              <div style={styles.cardImg}>
                {item.image
                  ? <img src={item.image} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  : <span style={styles.emoji}>{EMOJI_MAP[item.category] || '☕'}</span>
                }
              </div>
              <div style={styles.cardBody}>
                <h3 style={styles.cardTitle}>{item.name}</h3>
                <p style={styles.cardDesc}>{item.description}</p>
                <div style={styles.cardFooter}>
                  <span style={styles.price}>{Number(item.price).toLocaleString('fa-IR')} تومان</span>
                  <span style={item.is_available ? styles.available : styles.unavailable}>
                    {item.is_available ? 'موجود' : 'ناموجود'}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const styles = {
  page: { direction: 'rtl', fontFamily: 'Vazirmatn, Tahoma, sans-serif', padding: '0 0 60px' },
  header: {
    background: 'linear-gradient(135deg, #2c1810, #5c3317)',
    padding: '50px 20px', textAlign: 'center',
  },
  title: { color: '#d4a054', fontSize: '2.2rem', marginBottom: '10px' },
  sub: { color: '#f0e0c8', fontSize: '1rem' },
  tabs: {
    display: 'flex', gap: '10px', overflowX: 'auto',
    padding: '20px', maxWidth: '1200px', margin: '0 auto',
  },
  tab: {
    padding: '8px 18px', border: '2px solid #d4a054',
    borderRadius: '20px', cursor: 'pointer',
    backgroundColor: '#fff', color: '#d4a054',
    fontWeight: 'bold', whiteSpace: 'nowrap', fontSize: '0.9rem',
  },
  tabActive: { backgroundColor: '#d4a054', color: '#fff' },
  loading: { textAlign: 'center', padding: '60px', color: '#888', fontSize: '1.1rem' },
  grid: {
    display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px,1fr))',
    gap: '20px', maxWidth: '1200px', margin: '0 auto', padding: '0 20px',
  },
  card: {
    backgroundColor: '#fff', borderRadius: '12px',
    overflow: 'hidden', boxShadow: '0 4px 15px rgba(0,0,0,0.08)',
    border: '1px solid #f0e0c8',
  },
  cardImg: {
    height: '160px', backgroundColor: '#f5ebe0',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
  },
  emoji: { fontSize: '4rem' },
  cardBody: { padding: '15px' },
  cardTitle: { color: '#2c1810', fontSize: '1.1rem', marginBottom: '8px' },
  cardDesc: { color: '#777', fontSize: '0.85rem', lineHeight: '1.5', marginBottom: '12px' },
  cardFooter: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  price: { color: '#d4a054', fontWeight: 'bold', fontSize: '1rem' },
  available: { backgroundColor: '#e8f5e9', color: '#2e7d32', padding: '3px 10px', borderRadius: '12px', fontSize: '0.8rem' },
  unavailable: { backgroundColor: '#fce4ec', color: '#c62828', padding: '3px 10px', borderRadius: '12px', fontSize: '0.8rem' },
};
