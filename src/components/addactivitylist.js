import axios from 'axios';
import React from 'react';
import Sidebar from './sidebar';
import { FaSave } from 'react-icons/fa';

export default function Addactivitylist() {
  async function handlesubmit(e) {
    e.preventDefault();
    var a = {
      code: e.target.code.value,
      user: localStorage.username,
      title: e.target.title.value,
    };
    await axios.post('http://localhost:8184/worklist/', a).catch(e => alert(e));
    window.location = '../activitylist';
  }

  return (
    <div style={{ minHeight: '100vh', background: '#0a0e1a', display: 'flex', direction: 'rtl' }}>
      <Sidebar />
      <div style={{ flex: 1, marginRight: 260, padding: '24px 32px', display: 'flex', justifyContent: 'center' }}>
        <div className="fade-in" style={{ width: '100%', maxWidth: 500 }}>
          <h1 style={{ color: '#f1f5f9', fontSize: '1.5rem', fontWeight: 700, marginBottom: 4, textAlign: 'center' }}>
            ثبت عنوان لیست کار
          </h1>
          <p style={{ color: '#64748b', fontSize: '0.85rem', textAlign: 'center', marginBottom: 32 }}>
            یک دسته‌بندی جدید برای کارهای خود ایجاد کنید
          </p>

          <div style={{
            background: '#1a1f2e',
            border: '1px solid rgba(255,255,255,0.06)',
            borderRadius: '16px',
            padding: '32px',
          }}>
            <form onSubmit={(e) => handlesubmit(e)}>
              <div style={{ marginBottom: 20 }}>
                <label style={{ display: 'block', color: '#94a3b8', fontSize: '0.8rem', marginBottom: 6 }}>عنوان کار</label>
                <input
                  name="title"
                  required
                  placeholder="عنوان فعالیت را وارد کنید"
                  style={{
                    width: '100%',
                    background: '#161b2e',
                    border: '1px solid rgba(255,255,255,0.06)',
                    borderRadius: '10px',
                    padding: '12px 14px',
                    color: '#f1f5f9',
                    fontSize: '0.9rem',
                    fontFamily: 'Vazirmatn, sans-serif',
                    outline: 'none',
                    boxSizing: 'border-box',
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = '#f59e0b';
                    e.target.style.boxShadow = '0 0 0 3px rgba(245,158,11,0.1)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = 'rgba(255,255,255,0.06)';
                    e.target.style.boxShadow = 'none';
                  }}
                />
              </div>

              <div style={{ marginBottom: 8 }}>
                <label style={{ display: 'block', color: '#94a3b8', fontSize: '0.8rem', marginBottom: 6 }}>کد کار</label>
                <input
                  name="code"
                  required
                  placeholder="مثلاً BZI برای بازی"
                  style={{
                    width: '100%',
                    background: '#161b2e',
                    border: '1px solid rgba(255,255,255,0.06)',
                    borderRadius: '10px',
                    padding: '12px 14px',
                    color: '#f1f5f9',
                    fontSize: '0.9rem',
                    fontFamily: 'Vazirmatn, sans-serif',
                    outline: 'none',
                    boxSizing: 'border-box',
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = '#f59e0b';
                    e.target.style.boxShadow = '0 0 0 3px rgba(245,158,11,0.1)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = 'rgba(255,255,255,0.06)';
                    e.target.style.boxShadow = 'none';
                  }}
                />
                <p style={{ color: '#64748b', fontSize: '0.75rem', marginTop: 6 }}>
                  کدی کوتاه برای شناسایی سریع دسته‌بندی
                </p>
              </div>

              <button
                type="submit"
                style={{
                  width: '100%',
                  background: 'linear-gradient(135deg, #f59e0b, #d97706)',
                  color: '#000',
                  border: 'none',
                  borderRadius: '10px',
                  padding: '12px',
                  fontWeight: 600,
                  fontSize: '0.9rem',
                  fontFamily: 'Vazirmatn, sans-serif',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 8,
                  marginTop: 24,
                  transition: 'all 150ms ease',
                }}
              >
                <FaSave size={14} />
                اضافه کردن
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
