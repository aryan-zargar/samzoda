import React, { useEffect, useState } from 'react';
import Sidebar from './sidebar';
import axios from 'axios';
import { FaPlus, FaTrash, FaFolder } from 'react-icons/fa';

export default function Activitylist() {
  const [data, setdata] = useState([]);

  async function fetchActivitylist() {
    var res = await axios.get(`http://localhost:8184/worklist?user=${localStorage.username}`);
    setdata(res.data);
  }

  function deleteActivity(id) {
    if (window.location.pathname === '../activitylist') return;
    axios.delete(`http://localhost:8184/worklist/${id}`);
    window.location = '../activitylist';
  }

  useEffect(() => {
    fetchActivitylist();
  }, []);

  return (
    <div style={{ minHeight: '100vh', background: '#0a0e1a', display: 'flex', direction: 'rtl' }}>
      <Sidebar />
      <div style={{ flex: 1, marginRight: 260, padding: '24px 32px' }}>
        <div className="fade-in" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
          <div>
            <h1 style={{ color: '#f1f5f9', fontSize: '1.5rem', fontWeight: 700, marginBottom: 4 }}>لیست کارها</h1>
            <p style={{ color: '#64748b', fontSize: '0.85rem' }}>مدیریت عنوان فعالیت‌های خود</p>
          </div>
          <button
            onClick={() => window.location = '../../addactivitylist'}
            style={{
              background: 'linear-gradient(135deg, #f59e0b, #d97706)',
              color: '#000',
              border: 'none',
              borderRadius: '10px',
              padding: '10px 20px',
              fontWeight: 600,
              fontSize: '0.85rem',
              fontFamily: 'Vazirmatn, sans-serif',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              transition: 'all 150ms ease',
            }}
          >
            <FaPlus size={14} />
            اضافه کردن
          </button>
        </div>

        <div className="fade-in" style={{
          background: '#1a1f2e',
          border: '1px solid rgba(255,255,255,0.06)',
          borderRadius: '14px',
          overflow: 'hidden',
          animationDelay: '0.1s',
        }}>
          <table className="table-dark-custom">
            <thead>
              <tr>
                <th>عنوان</th>
                <th>کد</th>
                <th style={{ width: 80 }}>حذف</th>
              </tr>
            </thead>
            <tbody>
              {data.length === 0 ? (
                <tr>
                  <td colSpan={3} style={{ color: '#64748b', padding: 40, textAlign: 'center' }}>
                    <FaFolder size={32} style={{ marginBottom: 8, opacity: 0.3 }} />
                    <div>هنوز لیست کاری ثبت نشده</div>
                  </td>
                </tr>
              ) : data.map((e, i) => (
                <tr key={i}>
                  <td style={{ fontWeight: 500, display: 'flex', alignItems: 'center', gap: 8, justifyContent: 'center' }}>
                    <FaFolder size={14} color="#3b82f6" />
                    {e.title}
                  </td>
                  <td>
                    <span style={{
                      background: 'rgba(99,102,241,0.1)',
                      color: '#6366f1',
                      padding: '3px 10px',
                      borderRadius: '6px',
                      fontSize: '0.8rem',
                      fontWeight: 500,
                    }}>{e.code}</span>
                  </td>
                  <td>
                    <button
                      onClick={() => deleteActivity(e.id)}
                      style={{
                        background: 'rgba(239,68,68,0.1)',
                        border: '1px solid rgba(239,68,68,0.15)',
                        borderRadius: '8px',
                        padding: '6px 10px',
                        cursor: 'pointer',
                        color: '#ef4444',
                        transition: 'all 150ms ease',
                      }}
                    >
                      <FaTrash size={12} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
