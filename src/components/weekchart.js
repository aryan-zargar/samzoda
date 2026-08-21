import React, { useEffect, useState } from 'react';
import Sidebar from './sidebar';
import axios from 'axios';

import { FaArrowDown, FaArrowUp } from 'react-icons/fa';
import { BarChart } from '@mui/x-charts';

export default function WeekChart() {
  const [data, setdata] = useState([]);
  const [exms, setexms] = useState([]);
  const [worklist, setworklist] = useState([]);
  const [hoursum, sethoursum] = useState(0);
  const [prece, setprece] = useState(0);
  const [sesum, setsesum] = useState(0);
  const [dataTitles, setDatatitle] = useState([]);
  const [dataTitlesValue, setDataTitleValue] = useState([]);

  useEffect(() => {
    async function fetchData() {
      var response = await axios.get(`http://localhost:8184/work?user=${localStorage.username}`);
      setdata(response.data);
      response = await axios.get(`http://localhost:8184/worklist?user=${localStorage.username}`);
      setworklist(response.data);
    }
    fetchData();
  }, []);

  useEffect(() => {
    async function doIT() {
      var sum = 0;
      data.forEach(element => { sum = sum + element.spen; });
      sethoursum(sum);

      var se = 0;
      data.forEach(element => { se = se + element.spen; });
      setsesum(se);

      var resWorkList = (await axios.get(`http://localhost:8184/worklist?user=${localStorage.username}`)).data;
      var dataTitleCache = [];
      resWorkList.forEach(element => { dataTitleCache.push(element.title); });
      setDatatitle(dataTitleCache);

      var dataNumbers = [];
      for (let index = 0; index < dataTitleCache.length; index++) {
        dataNumbers.push(0);
      }
      for (let i = 0; i < data.length; i++) {
        const e = data[i];
        for (let j = 0; j < resWorkList.length; j++) {
          const f = resWorkList[j];
          if (e.title == f.title) {
            dataNumbers[dataTitleCache.indexOf(f.title)] = dataNumbers[dataTitleCache.indexOf(f.title)] + e.spen;
          }
        }
      }
      setDataTitleValue(dataNumbers);
      setexms(data);
    }
    doIT();
  }, [data]);

  async function handlechange(e) {
    var sum = 0;
    var exm = [];
    data.forEach(element => {
      if (e.includes(element.title)) {
        sum = sum + element.spen;
        exm.push(element);
      }
    });
    sethoursum(sum);
    setexms(exm);
    setprece(((sum * 100) / sesum).toFixed(2));
  }

  return (
    <div style={{ minHeight: '100vh', background: '#0a0e1a', display: 'flex', direction: 'rtl' }}>
      <Sidebar />
      <div style={{ flex: 1, marginRight: 260, padding: '24px 32px' }}>
        <div className="fade-in" style={{ marginBottom: 24 }}>
          <h1 style={{ color: '#f1f5f9', fontSize: '1.5rem', fontWeight: 700, marginBottom: 4 }}>گزارش کلی</h1>
          <p style={{ color: '#64748b', fontSize: '0.85rem' }}>گزارش جامع فعالیت‌ها و عملکرد</p>
        </div>

        {/* Filter */}
        <div className="fade-in" style={{ marginBottom: 20, animationDelay: '0.1s' }}>
          <label style={{ display: 'block', color: '#94a3b8', fontSize: '0.8rem', marginBottom: 6 }}>نوع کار</label>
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
            {worklist.map((e, i) => (
              <option key={i} value={e.title}>{e.title}</option>
            ))}
          </select>
        </div>

        {/* Stats */}
        <div className="fade-in" style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 16,
          marginBottom: 24,
          animationDelay: '0.15s',
        }}>
          <div style={{
            background: '#1a1f2e',
            border: '1px solid rgba(255,255,255,0.06)',
            borderRadius: '14px',
            padding: '16px 20px',
            display: 'flex',
            alignItems: 'center',
            gap: 12,
          }}>
            <div style={{ width: 40, height: 40, borderRadius: '10px', background: 'rgba(245,158,11,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ fontSize: '1.1rem' }}>⏱</span>
            </div>
            <div>
              <div style={{ color: '#64748b', fontSize: '0.75rem' }}>جمع ساعات فعالیت</div>
              <div style={{ color: '#f1f5f9', fontSize: '1.2rem', fontWeight: 700 }}>{hoursum}</div>
            </div>
          </div>
          <div style={{
            background: '#1a1f2e',
            border: '1px solid rgba(255,255,255,0.06)',
            borderRadius: '14px',
            padding: '16px 20px',
            display: 'flex',
            alignItems: 'center',
            gap: 12,
          }}>
            <div style={{ width: 40, height: 40, borderRadius: '10px', background: 'rgba(99,102,241,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ fontSize: '1.1rem' }}>📊</span>
            </div>
            <div>
              <div style={{ color: '#64748b', fontSize: '0.75rem' }}>درصد فعالیت</div>
              <div style={{ color: '#f1f5f9', fontSize: '1.2rem', fontWeight: 700 }}>{prece}%</div>
            </div>
          </div>
        </div>

        {/* Chart */}
        <div className="fade-in" style={{
          background: '#1a1f2e',
          border: '1px solid rgba(255,255,255,0.06)',
          borderRadius: '14px',
          padding: '20px',
          marginBottom: 24,
          animationDelay: '0.2s',
        }}>
          <h3 style={{ color: '#f1f5f9', fontSize: '0.9rem', fontWeight: 600, marginBottom: 16 }}>نمودار فعالیت‌ها</h3>
          {dataTitlesValue.length > 0 ? (
            <BarChart
              xAxis={[{ scaleType: 'band', data: dataTitles }]}
              series={[{ data: dataTitlesValue, color: '#f59e0b' }]}
              width={600}
              height={280}
              sx={{
                '& .MuiBar-root': { fill: '#f59e0b' },
                '& .MuiChartsAxis-tickLabel': { fill: '#94a3b8', fontSize: 12 },
                '& .MuiChartsAxis-line': { stroke: 'rgba(255,255,255,0.06)' },
                '& .MuiChartsGrid-line': { stroke: 'rgba(255,255,255,0.04)' },
              }}
            />
          ) : (
            <div style={{ color: '#64748b', textAlign: 'center', padding: 40 }}>داده‌ای موجود نیست</div>
          )}
        </div>

        {/* Table */}
        <div className="fade-in" style={{
          background: '#1a1f2e',
          border: '1px solid rgba(255,255,255,0.06)',
          borderRadius: '14px',
          overflow: 'hidden',
          animationDelay: '0.25s',
        }}>
          <div style={{ maxHeight: 300, overflowY: 'auto' }}>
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
                </tr>
              </thead>
              <tbody>
                {exms.length === 0 ? (
                  <tr>
                    <td colSpan={9} style={{ color: '#64748b', padding: 40, textAlign: 'center' }}>داده‌ای موجود نیست</td>
                  </tr>
                ) : exms.map((e, i) => (
                  <tr key={i}>
                    <td style={{ fontSize: '0.8rem', color: '#94a3b8' }}>{e.date}</td>
                    <td style={{ fontWeight: 500 }}>{e.title}</td>
                    <td>{e.from}</td>
                    <td>{e.to}</td>
                    <td>{e.prio === 'h' ? <FaArrowUp color="#ef4444" size={14} /> : <FaArrowDown color="#3b82f6" size={14} />}</td>
                    <td>
                      <span className={`badge-dark ${e.stat == '1' ? 'badge-success' : 'badge-warning'}`}>
                        {e.stat == '1' ? 'انجام شده' : 'انجام نشده'}
                      </span>
                    </td>
                    <td style={{ color: e.frome ? '#f1f5f9' : '#475569' }}>{e.frome || '-'}</td>
                    <td style={{ color: e.toe ? '#f1f5f9' : '#475569' }}>{e.toe || '-'}</td>
                    <td style={{ fontWeight: 600, color: '#f59e0b' }}>{e.spen || 0}h</td>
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
