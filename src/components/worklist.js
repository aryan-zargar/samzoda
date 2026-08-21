import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { FaArrowDown, FaArrowUp, FaPlus, FaTrash, FaCheckCircle } from 'react-icons/fa';
import Sidebar from './sidebar';

export default function Worklist() {
  const [d, setd] = useState([]);
  const [data, setdata] = useState([]);

  async function fetchWorkList() {
    var res = await axios.get(`http://localhost:8184/work?user=${localStorage.username}`);
    var a = res.data;
    a.reverse();
    setdata(a);
  }

  function handledelete(id) {
    axios.delete(`http://localhost:8184/work/${id}`);
    window.location = '../worklist';
  }

  async function getact() {
    var res = await axios.get(`http://localhost:8184/worklist?user=${localStorage.username}`);
    setd(res.data);
  }

  async function handlechange(w) {
    var res;
    if (w != "") {
      res = await axios.get(`http://localhost:8184/work?user=${localStorage.username}&title=${w}`);
    } else {
      res = await axios.get(`http://localhost:8184/work?user=${localStorage.username}`);
    }
    setdata(res.data);
  }

  useEffect(() => {
    fetchWorkList();
    getact();
  }, []);

  return (
    <div style={{ minHeight: '100vh', background: '#0a0e1a', display: 'flex', direction: 'rtl' }}>
      <Sidebar />
      <div style={{ flex: 1, marginRight: 260, padding: '24px 32px' }}>
        <div className="fade-in" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
          <div>
            <h1 style={{ color: '#f1f5f9', fontSize: '1.5rem', fontWeight: 700, marginBottom: 4 }}>برنامه‌ریزی</h1>
            <p style={{ color: '#64748b', fontSize: '0.85rem' }}>تمام برنامه‌های ثبت شده</p>
          </div>
          <button
            onClick={() => window.location = '../../addworklist'}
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
            }}
          >
            <FaPlus size={14} />
            اضافه کردن
          </button>
        </div>

        {/* Filter */}
        <div className="fade-in" style={{ marginBottom: 16, animationDelay: '0.1s' }}>
          <label style={{ display: 'block', color: '#94a3b8', fontSize: '0.8rem', marginBottom: 6 }}>جستجو بر اساس کار</label>
          <select
            onChange={(e) => handlechange(e.target.value)}
            style={{
              background: '#161b2e',
              border: '1px solid rgba(255,255,255,0.06)',
              borderRadius: '10px',
              color: '#f1f5f9',
              padding: '10px 14px',
              fontSize: '0.85rem',
              fontFamily: 'Vazirmatn, sans-serif',
              outline: 'none',
              minWidth: 250,
              direction: 'rtl',
            }}
          >
            <option value="">همه کارها</option>
            {d.map((e, i) => (
              <option key={i} value={e.title}>{e.title}</option>
            ))}
          </select>
        </div>

        {/* Table */}
        <div className="fade-in" style={{
          background: '#1a1f2e',
          border: '1px solid rgba(255,255,255,0.06)',
          borderRadius: '14px',
          overflow: 'hidden',
          animationDelay: '0.2s',
        }}>
          <div style={{ maxHeight: 450, overflowY: 'auto' }}>
            <table className="table-dark-custom">
              <thead>
                <tr>
                  <th>تاریخ</th>
                  <th>کار</th>
                  <th>از</th>
                  <th>تا</th>
                  <th>اولویت</th>
                  <th>وضعیت</th>
                  <th>واقعی از</th>
                  <th>واقعی تا</th>
                  <th>زمان</th>
                  <th>حذف</th>
                  <th>انجام</th>
                </tr>
              </thead>
              <tbody>
                {data.length === 0 ? (
                  <tr>
                    <td colSpan={11} style={{ color: '#64748b', padding: 40, textAlign: 'center' }}>
                      برنامه‌ای ثبت نشده
                    </td>
                  </tr>
                ) : data.map((e, i) => (
                  <tr key={i}>
                    <td style={{ fontSize: '0.8rem', color: '#94a3b8' }}>{e.date}</td>
                    <td style={{ fontWeight: 500 }}>{e.title}</td>
                    <td>{e.from}</td>
                    <td>{e.to}</td>
                    <td>
                      {e.prio === 'h' ? (
                        <FaArrowUp color="#ef4444" size={14} />
                      ) : (
                        <FaArrowDown color="#3b82f6" size={14} />
                      )}
                    </td>
                    <td>
                      <span className={`badge-dark ${e.stat == '1' ? 'badge-success' : 'badge-warning'}`}>
                        {e.stat == '1' ? 'انجام شده' : 'انجام نشده'}
                      </span>
                    </td>
                    <td style={{ color: e.frome ? '#f1f5f9' : '#475569' }}>{e.frome || '-'}</td>
                    <td style={{ color: e.toe ? '#f1f5f9' : '#475569' }}>{e.toe || '-'}</td>
                    <td style={{ fontWeight: 600, color: '#f59e0b' }}>{e.spen || 0}h</td>
                    <td>
                      <button
                        onClick={() => handledelete(e.id)}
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
                    <td>
                      <button
                        disabled={e.done}
                        onClick={() => { window.location = `../donework/${e.id}`; }}
                        style={{
                          background: e.done ? 'rgba(16,185,129,0.1)' : 'rgba(245,158,11,0.15)',
                          border: `1px solid ${e.done ? 'rgba(16,185,129,0.2)' : 'rgba(245,158,11,0.2)'}`,
                          borderRadius: '8px',
                          padding: '6px 10px',
                          cursor: e.done ? 'default' : 'pointer',
                          opacity: e.done ? 0.5 : 1,
                          color: e.done ? '#10b981' : '#f59e0b',
                          transition: 'all 150ms ease',
                        }}
                      >
                        <FaCheckCircle size={14} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
