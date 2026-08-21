import React, { useEffect, useState } from 'react';
import Sidebar from './sidebar';
import moment from 'jalali-moment';
import axios from 'axios';
import { FaSave } from 'react-icons/fa';

export default function Addworklist() {
  const [d, setd] = useState([]);
  const currentDate = new Date();
  const formattedCurrentDate = currentDate.toISOString().split('T')[0];
  const convertedDate = moment(formattedCurrentDate, 'YYYY-MM-DD').locale('fa').format('YYYY-MM-DD');

  async function handlesubmit(e) {
    e.preventDefault();
    var data = {
      date: e.target.date.value,
      title: e.target.code.value,
      prio: e.target.prio.value,
      stat: '0',
      from: e.target.esti.value,
      to: e.target.to.value,
      spen: 0,
      frome: '',
      toe: '',
      done: false,
      user: localStorage.username,
    };
    await axios.post('http://localhost:8184/work', data).catch(e => alert(e));
    window.location = '../../worklist';
  }

  async function getact() {
    var res = await axios.get(`http://localhost:8184/worklist?user=${localStorage.username}`);
    setd(res.data);
  }

  useEffect(() => {
    getact();
  }, []);

  return (
    <div style={{ minHeight: '100vh', background: '#0a0e1a', display: 'flex', direction: 'rtl' }}>
      <Sidebar />
      <div style={{ flex: 1, marginRight: 260, padding: '24px 32px', display: 'flex', justifyContent: 'center' }}>
        <div className="fade-in" style={{ width: '100%', maxWidth: 600 }}>
          <h1 style={{ color: '#f1f5f9', fontSize: '1.5rem', fontWeight: 700, marginBottom: 4, textAlign: 'center' }}>
            ثبت برنامه‌ریزی جدید
          </h1>
          <p style={{ color: '#64748b', fontSize: '0.85rem', textAlign: 'center', marginBottom: 32 }}>
            یک فعالیت جدید به برنامه امروز اضافه کنید
          </p>

          <div style={{
            background: '#1a1f2e',
            border: '1px solid rgba(255,255,255,0.06)',
            borderRadius: '16px',
            padding: '32px',
          }}>
            <form onSubmit={(e) => handlesubmit(e)}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
                <div>
                  <label style={{ display: 'block', color: '#94a3b8', fontSize: '0.8rem', marginBottom: 6 }}>تاریخ برنامه (شمسی)</label>
                  <input
                    defaultValue={convertedDate}
                    name="date"
                    type="date"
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
                    onFocus={(e) => { e.target.style.borderColor = '#f59e0b'; }}
                    onBlur={(e) => { e.target.style.borderColor = 'rgba(255,255,255,0.06)'; }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', color: '#94a3b8', fontSize: '0.8rem', marginBottom: 6 }}>کار</label>
                  <select
                    name="code"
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
                      direction: 'rtl',
                    }}
                  >
                    {d.map((e, i) => (
                      <option key={i} value={e.title}>{e.title}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
                <div>
                  <label style={{ display: 'block', color: '#94a3b8', fontSize: '0.8rem', marginBottom: 6 }}>از (ساعت)</label>
                  <input
                    required
                    name="esti"
                    type="time"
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
                    onFocus={(e) => { e.target.style.borderColor = '#f59e0b'; }}
                    onBlur={(e) => { e.target.style.borderColor = 'rgba(255,255,255,0.06)'; }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', color: '#94a3b8', fontSize: '0.8rem', marginBottom: 6 }}>تا (ساعت)</label>
                  <input
                    required
                    name="to"
                    type="time"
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
                    onFocus={(e) => { e.target.style.borderColor = '#f59e0b'; }}
                    onBlur={(e) => { e.target.style.borderColor = 'rgba(255,255,255,0.06)'; }}
                  />
                </div>
              </div>

              <div style={{ marginBottom: 24 }}>
                <label style={{ display: 'block', color: '#94a3b8', fontSize: '0.8rem', marginBottom: 6 }}>اولویت</label>
                <select
                  name="prio"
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
                    direction: 'rtl',
                  }}
                >
                  <option value="h">بالا</option>
                  <option value="l">پایین</option>
                </select>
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
                  transition: 'all 150ms ease',
                }}
              >
                <FaSave size={14} />
                ثبت برنامه
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
