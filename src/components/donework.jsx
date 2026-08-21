import React from 'react';
import Sidebar from './sidebar';
import axios from 'axios';
import { useParams } from 'react-router-dom/cjs/react-router-dom.min';
import { FaCheck } from 'react-icons/fa';

export default function Donework() {
  let { id } = useParams();

  function handlesubmit(e) {
    e.preventDefault();
    var a = e.target.esti.value;
    var b = e.target.to.value;
    var ab = Number(a.split(':')[0]);
    var ac = Number(a.split(':')[1]);
    var bb = Number(b.split(':')[0]);
    var bc = Number(b.split(':')[1]);
    if (bb === 0) bb = 12;
    if (ab === 0) ab = 12;
    var c = bb - ab;
    if (ac < 45 && ac > 15) c = c - 0.5;
    else if (ac >= 30) c = c - 1;
    if (bc < 45 && bc > 15) c = c + 0.5;
    else if (bc >= 30) c = c + 1;
    if (c < 0) {
      var PlusC = 24 + c;
      var cpp = 24 - PlusC;
      c = cpp;
    }

    axios.patch(`http://localhost:8184/work/${id}`, {
      frome: e.target.esti.value,
      toe: e.target.to.value,
      spen: c,
      done: true,
      stat: '1',
    }).catch(err => {
      alert(err);
      window.location = '../worklist';
    });
    window.location = '../worklist';
  }

  return (
    <div style={{ minHeight: '100vh', background: '#0a0e1a', display: 'flex', direction: 'rtl' }}>
      <Sidebar />
      <div style={{ flex: 1, marginRight: 260, padding: '24px 32px', display: 'flex', justifyContent: 'center' }}>
        <div className="fade-in" style={{ width: '100%', maxWidth: 500 }}>
          <h1 style={{ color: '#f1f5f9', fontSize: '1.5rem', fontWeight: 700, marginBottom: 4, textAlign: 'center' }}>
            خاتمه برنامه
          </h1>
          <p style={{ color: '#64748b', fontSize: '0.85rem', textAlign: 'center', marginBottom: 32 }}>
            زمان واقعی انجام فعالیت را وارد کنید
          </p>

          <div style={{
            background: '#1a1f2e',
            border: '1px solid rgba(255,255,255,0.06)',
            borderRadius: '16px',
            padding: '32px',
          }}>
            <form onSubmit={(e) => handlesubmit(e)}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 24 }}>
                <div>
                  <label style={{ display: 'block', color: '#94a3b8', fontSize: '0.8rem', marginBottom: 6 }}>از (ساعت واقعی)</label>
                  <input
                    name="esti"
                    type="time"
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
                    onFocus={(e) => { e.target.style.borderColor = '#f59e0b'; }}
                    onBlur={(e) => { e.target.style.borderColor = 'rgba(255,255,255,0.06)'; }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', color: '#94a3b8', fontSize: '0.8rem', marginBottom: 6 }}>تا (ساعت واقعی)</label>
                  <input
                    name="to"
                    type="time"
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
                    onFocus={(e) => { e.target.style.borderColor = '#f59e0b'; }}
                    onBlur={(e) => { e.target.style.borderColor = 'rgba(255,255,255,0.06)'; }}
                  />
                </div>
              </div>

              <button
                type="submit"
                style={{
                  width: '100%',
                  background: 'linear-gradient(135deg, #10b981, #059669)',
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
                <FaCheck size={14} />
                ثبت خاتمه
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
