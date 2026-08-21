import React from 'react';
import Sidebar from './sidebar';
import LogoutButton from './logout';
import axios from 'axios';
import { FaUser, FaLock, FaSave } from 'react-icons/fa';

export default function Prf() {
  if (!localStorage.username) {
    window.location = '../../auth';
  }
  var username = localStorage.username;

  async function handleedit(e) {
    e.preventDefault();
    if (e.target[0].value === e.target[1].value) {
      var a = (await axios.get(`http://localhost:8184/users/?username=${localStorage.username}`)).data;
      var id = a[0].id;
      axios.patch(`http://localhost:8184/users/${id}`, { password: e.target[0].value });
      e.target[0].value = '';
      e.target[1].value = '';
      alert('رمز عبور با موفقیت تغییر کرد');
    } else {
      alert('پسورد همخوانی ندارد');
    }
  }

  return (
    <div style={{ minHeight: '100vh', background: '#0a0e1a', display: 'flex', direction: 'rtl' }}>
      <Sidebar />
      <div style={{ flex: 1, marginRight: 260, padding: '24px 32px' }}>
        <div className="fade-in" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 }}>
          <div>
            <h1 style={{ color: '#f1f5f9', fontSize: '1.5rem', fontWeight: 700, marginBottom: 4 }}>پروفایل</h1>
            <p style={{ color: '#64748b', fontSize: '0.85rem' }}>مدیریت حساب کاربری</p>
          </div>
          <LogoutButton />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, maxWidth: 700 }}>
          {/* User Info */}
          <div className="fade-in" style={{
            background: '#1a1f2e',
            border: '1px solid rgba(255,255,255,0.06)',
            borderRadius: '16px',
            padding: '28px',
            animationDelay: '0.1s',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 24 }}>
              <div style={{
                width: 52,
                height: 52,
                borderRadius: '14px',
                background: 'linear-gradient(135deg, rgba(245,158,11,0.2), rgba(245,158,11,0.05))',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                <FaUser size={22} color="#f59e0b" />
              </div>
              <div>
                <div style={{ color: '#64748b', fontSize: '0.75rem', marginBottom: 2 }}>نام کاربری</div>
                <div style={{ color: '#f1f5f9', fontSize: '1.1rem', fontWeight: 600 }}>{username}</div>
              </div>
            </div>

            <div style={{
              background: 'rgba(255,255,255,0.02)',
              borderRadius: '10px',
              padding: '14px',
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
                <span style={{ color: '#64748b', fontSize: '0.8rem' }}>وضعیت حساب</span>
                <span className="badge-dark badge-success">فعال</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#64748b', fontSize: '0.8rem' }}>نوع دسترسی</span>
                <span style={{ color: '#f1f5f9', fontSize: '0.8rem' }}>دانش‌آموز</span>
              </div>
            </div>
          </div>

          {/* Change Password */}
          <div className="fade-in" style={{
            background: '#1a1f2e',
            border: '1px solid rgba(255,255,255,0.06)',
            borderRadius: '16px',
            padding: '28px',
            animationDelay: '0.2s',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 24 }}>
              <FaLock size={16} color="#6366f1" />
              <h3 style={{ color: '#f1f5f9', fontSize: '1rem', fontWeight: 600 }}>تغییر رمز عبور</h3>
            </div>

            <form onSubmit={(e) => handleedit(e)}>
              <div style={{ marginBottom: 16 }}>
                <label style={{ display: 'block', color: '#94a3b8', fontSize: '0.8rem', marginBottom: 6 }}>رمز عبور جدید</label>
                <input
                  type="password"
                  required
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
                  onFocus={(e) => { e.target.style.borderColor = '#6366f1'; e.target.style.boxShadow = '0 0 0 3px rgba(99,102,241,0.1)'; }}
                  onBlur={(e) => { e.target.style.borderColor = 'rgba(255,255,255,0.06)'; e.target.style.boxShadow = 'none'; }}
                />
              </div>
              <div style={{ marginBottom: 20 }}>
                <label style={{ display: 'block', color: '#94a3b8', fontSize: '0.8rem', marginBottom: 6 }}>تکرار رمز عبور</label>
                <input
                  type="password"
                  required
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
                  onFocus={(e) => { e.target.style.borderColor = '#6366f1'; e.target.style.boxShadow = '0 0 0 3px rgba(99,102,241,0.1)'; }}
                  onBlur={(e) => { e.target.style.borderColor = 'rgba(255,255,255,0.06)'; e.target.style.boxShadow = 'none'; }}
                />
              </div>
              <button
                type="submit"
                style={{
                  width: '100%',
                  background: 'linear-gradient(135deg, #6366f1, #4f46e5)',
                  color: '#fff',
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
                  transition: 'all 150ms ease',
                }}
              >
                <FaSave size={14} />
                ثبت تغییرات
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
