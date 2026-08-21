import React, { useEffect, useState } from 'react';
import { FaArrowUp, FaArrowDown, FaCheckCircle } from 'react-icons/fa';
import Sidebar from './sidebar';
import axios from 'axios';
import moment from 'jalali-moment';
import { PieChart, pieArcLabelClasses } from '@mui/x-charts';

const Home = () => {
  const [pieLL2, setPiell2] = useState([]);
  const [pieLL, setPieLL] = useState([]);
  const [data, setdata] = useState([]);
  const [d, setd] = useState([]);
  const sizing = { legend: { hidden: true } };

  useEffect(() => {
    fetchWorkList();
    getact();
  }, []);

  const username = localStorage.getItem('username');
  if (!username) {
    window.location.href = '../auth';
    return null;
  }

  async function fetchWorkList() {
    const currentDate = new Date();
    const l = currentDate.toISOString().split('T')[0];
    const convertedDate = moment(l, 'YYYY-MM-DD').locale('fa').format('YYYY-MM-DD');
    var res = await axios.get(`http://localhost:8184/work?user=${localStorage.username}&date=${convertedDate}`);
    var a = res.data;
    a.reverse();
    setdata(a);
    var sum = 0;
    a.forEach(element => { sum = sum + element.spen; });
    var total = sum;

    var pieLIST = [];
    var id = 0;
    a.forEach(element => {
      if (element.spen != 0) {
        pieLIST.push({
          id: id,
          value: Number(((element.spen * 100) / total).toFixed(2)),
          label: element.title,
        });
        id += 1;
      }
    });
    var bb = [];
    for (let index = 0; index < pieLIST.length; index++) {
      for (let index1 = index + 1; index1 < pieLIST.length; index1++) {
        if (pieLIST[index].label == pieLIST[index1].label) {
          pieLIST[index].value = Number(pieLIST[index].value) + Number(pieLIST[index1].value);
          bb.push(index1);
        }
      }
    }
    for (let index = 0; index < bb.length; index++) {
      pieLIST.splice(bb[index], 1);
    }
    setPieLL(pieLIST);

    var done = 0, undone = 0;
    a.forEach(element => {
      if (element.done == true) done += 1; else undone += 1;
    });
    setPiell2([
      { id: 0, label: 'انجام شده', value: done },
      { id: 1, label: 'انجام نشده', value: undone },
    ]);
  }

  const TOTAL = pieLL2.map((item) => item.value).reduce((a, b) => a + b, 0);
  const TOTAL1 = pieLL.length > 0 ? pieLL.map((item) => item.value).reduce((a, b) => a + b, 0) : 0;

  const getArcLabel = (params) => {
    if (TOTAL === 0) return '0';
    return (params.value / TOTAL * 100).toFixed(0);
  };
  const getArcLabel2 = (params) => {
    if (TOTAL1 === 0) return '0';
    return (params.value / TOTAL1 * 100).toFixed(0);
  };

  async function getact() {
    var res = await axios.get(`http://localhost:8184/worklist?user=${localStorage.username}`);
    setd(res.data);
  }

  async function handlechange(w) {
    const currentDate = new Date();
    const l = currentDate.toISOString().split('T')[0];
    const convertedDate = moment(l, 'YYYY-MM-DD').locale('fa').format('YYYY-MM-DD');
    var res;
    if (w != "") {
      res = await axios.get(`http://localhost:8184/work?user=${localStorage.username}&title=${w}&date=${convertedDate}`);
    } else {
      res = await axios.get(`http://localhost:8184/work?user=${localStorage.username}&date=${convertedDate}`);
    }
    setdata(res.data);
  }

  const completedCount = data.filter(e => e.done).length;
  const totalHours = data.reduce((sum, e) => sum + (e.spen || 0), 0);

  return (
    <div style={{
      minHeight: '100vh',
      background: '#0a0e1a',
      display: 'flex',
      direction: 'rtl',
    }}>
      <Sidebar />
      <div style={{
        flex: 1,
        marginRight: 260,
        padding: '24px 32px',
      }}>
        {/* Header */}
        <div className="fade-in" style={{ marginBottom: 24 }}>
          <h1 style={{ color: '#f1f5f9', fontSize: '1.5rem', fontWeight: 700, marginBottom: 4 }}>
            برنامه‌های امروز
          </h1>
          <p style={{ color: '#64748b', fontSize: '0.85rem' }}>
            مدیریت و پیگیری فعالیت‌های روزانه
          </p>
        </div>

        {/* Stats Cards */}
        <div className="fade-in" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 16,
          marginBottom: 24,
          animationDelay: '0.1s',
        }}>
          {[
            { label: 'کل فعالیت‌ها', value: data.length, color: '#3b82f6', icon: '📋' },
            { label: 'انجام شده', value: completedCount, color: '#10b981', icon: '✅' },
            { label: 'ساعات فعالیت', value: totalHours.toFixed(1), color: '#f59e0b', icon: '⏱' },
          ].map((stat, i) => (
            <div key={i} style={{
              background: '#1a1f2e',
              border: '1px solid rgba(255,255,255,0.06)',
              borderRadius: '14px',
              padding: '18px 20px',
              display: 'flex',
              alignItems: 'center',
              gap: 14,
            }}>
              <div style={{
                width: 44,
                height: 44,
                borderRadius: '12px',
                background: `${stat.color}15`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.2rem',
              }}>{stat.icon}</div>
              <div>
                <div style={{ color: '#64748b', fontSize: '0.75rem', marginBottom: 2 }}>{stat.label}</div>
                <div style={{ color: '#f1f5f9', fontSize: '1.3rem', fontWeight: 700 }}>{stat.value}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Charts */}
        <div className="fade-in" style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 16,
          marginBottom: 24,
          animationDelay: '0.2s',
        }}>
          <div style={{
            background: '#1a1f2e',
            border: '1px solid rgba(255,255,255,0.06)',
            borderRadius: '14px',
            padding: '20px',
          }}>
            <h3 style={{ color: '#f1f5f9', fontSize: '0.9rem', fontWeight: 600, marginBottom: 12, textAlign: 'center' }}>
              درصد فعالیت‌ها
            </h3>
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <PieChart
                series={[{ data: pieLL, arcLabel: getArcLabel2 }]}
                width={320}
                height={180}
                {...sizing}
                sx={{
                  [`& .${pieArcLabelClasses.root}`]: { fill: '#fff', fontSize: 12 },
                  '& .MuiPieArc-root': { stroke: '#1a1f2e', strokeWidth: 2 },
                }}
              />
            </div>
          </div>
          <div style={{
            background: '#1a1f2e',
            border: '1px solid rgba(255,255,255,0.06)',
            borderRadius: '14px',
            padding: '20px',
          }}>
            <h3 style={{ color: '#f1f5f9', fontSize: '0.9rem', fontWeight: 600, marginBottom: 12, textAlign: 'center' }}>
              میزان کارهای انجام شده
            </h3>
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <PieChart
                series={[{ data: pieLL2, arcLabel: getArcLabel }]}
                width={280}
                height={180}
                {...sizing}
                sx={{
                  [`& .${pieArcLabelClasses.root}`]: { fill: '#fff', fontSize: 12 },
                  '& .MuiPieArc-root': { stroke: '#1a1f2e', strokeWidth: 2 },
                }}
              />
            </div>
          </div>
        </div>

        {/* Filter */}
        <div className="fade-in" style={{ marginBottom: 16, animationDelay: '0.3s' }}>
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
              minWidth: 200,
              direction: 'rtl',
            }}
          >
            <option value="">همه فعالیت‌ها</option>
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
          animationDelay: '0.4s',
        }}>
          <div style={{ maxHeight: 300, overflowY: 'auto' }}>
            <table className="table-dark-custom">
              <thead>
                <tr>
                  <th>کار</th>
                  <th>از (ساعت)</th>
                  <th>تا (ساعت)</th>
                  <th>اولویت</th>
                  <th>وضعیت</th>
                  <th>از (واقعی)</th>
                  <th>تا (واقعی)</th>
                  <th>زمان</th>
                  <th>انجام</th>
                </tr>
              </thead>
              <tbody>
                {data.length === 0 ? (
                  <tr>
                    <td colSpan={9} style={{ color: '#64748b', padding: 40 }}>
                      فعالیتی برای امروز ثبت نشده
                    </td>
                  </tr>
                ) : data.map((e, i) => (
                  <tr key={i}>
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
};

export default Home;
