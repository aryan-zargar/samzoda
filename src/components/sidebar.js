import React from 'react';
import {
  FaChartPie, FaFolderPlus, FaFolder, FaRegCalendarPlus,
  FaCalendarAlt, FaChartBar, FaUserCircle
} from 'react-icons/fa';
import { BiLineChart } from 'react-icons/bi';
import { IoIosTimer } from 'react-icons/io';
import moment from 'jalali-moment';

const menuItems = [
  { icon: FaChartPie, label: 'برنامه امروز', path: '../..', color: '#f59e0b' },
  { icon: FaFolderPlus, label: 'ثبت لیست کار جدید', path: '../addactivitylist', color: '#6366f1' },
  { icon: FaFolder, label: 'لیست کار', path: '../activitylist', color: '#3b82f6' },
  { icon: FaRegCalendarPlus, label: 'ثبت برنامه‌ریزی جدید', path: '../addworklist', color: '#10b981' },
  { icon: FaCalendarAlt, label: 'برنامه‌ریزی', path: '../worklist', color: '#8b5cf6' },
  { icon: FaChartBar, label: 'گزارش کلی', path: '../weekchart', color: '#ec4899' },
  { icon: BiLineChart, label: 'گزارش یک ماه اخیر', path: '../monthchart', color: '#14b8a6' },
  { icon: IoIosTimer, label: 'پومودورو', path: '../monthchart', color: '#f97316', badge: 'در توسعه' },
];

export default function Sidebar() {
  const currentDate = new Date();
  const l = currentDate.toISOString().split('T')[0];
  const convertedDate = moment(l, 'YYYY-MM-DD').locale('fa').format('YYYY-MM-DD');

  return (
    <div style={{
      width: 260,
      minHeight: '100vh',
      background: '#0d1220',
      borderLeft: '1px solid rgba(255,255,255,0.06)',
      padding: '20px 12px',
      display: 'flex',
      flexDirection: 'column',
      position: 'fixed',
      right: 0,
      top: 0,
      zIndex: 100,
      overflowY: 'auto',
    }}>
      {/* Header */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 8px',
        marginBottom: 20,
      }}>
        <img
          src={require('./images/logo.png')}
          alt="لوگو"
          style={{ width: 36, height: 36, cursor: 'pointer' }}
          onClick={() => { window.location = '../../'; }}
        />
        <button
          onClick={() => window.location = '../../profile'}
          style={{
            background: 'rgba(245,158,11,0.1)',
            border: '1px solid rgba(245,158,11,0.15)',
            borderRadius: '10px',
            padding: '8px',
            cursor: 'pointer',
            color: '#f59e0b',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'all 150ms ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'rgba(245,158,11,0.2)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'rgba(245,158,11,0.1)';
          }}
        >
          <FaUserCircle size={20} />
        </button>
      </div>

      {/* Brand */}
      <div style={{
        textAlign: 'center',
        marginBottom: 20,
        padding: '0 8px',
      }}>
        <h3 style={{
          color: '#f59e0b',
          fontSize: '1.1rem',
          fontWeight: 700,
          marginBottom: 4,
        }}>سمزدا</h3>
        <p style={{
          color: '#64748b',
          fontSize: '0.7rem',
          marginBottom: 4,
        }}>سامانه مدیریت زمان</p>
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 6,
          background: 'rgba(255,255,255,0.04)',
          borderRadius: '8px',
          padding: '4px 10px',
          fontSize: '0.75rem',
          color: '#94a3b8',
        }}>
          {convertedDate}
        </div>
      </div>

      {/* Divider */}
      <div style={{
        height: 1,
        background: 'rgba(255,255,255,0.06)',
        margin: '0 8px 16px',
      }} />

      {/* Menu */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 2 }}>
        {menuItems.map((item, i) => {
          const Icon = item.icon;
          return (
            <button
              key={i}
              onClick={() => { window.location = item.path; }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                padding: '10px 12px',
                borderRadius: '10px',
                border: 'none',
                background: 'transparent',
                color: '#94a3b8',
                fontSize: '0.85rem',
                fontFamily: 'Vazirmatn, sans-serif',
                cursor: 'pointer',
                transition: 'all 150ms ease',
                textAlign: 'right',
                width: '100%',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.04)';
                e.currentTarget.style.color = '#f1f5f9';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'transparent';
                e.currentTarget.style.color = '#94a3b8';
              }}
            >
              <div style={{
                width: 32,
                height: 32,
                borderRadius: '8px',
                background: `${item.color}15`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}>
                <Icon size={16} color={item.color} />
              </div>
              <span style={{ flex: 1 }}>{item.label}</span>
              {item.badge && (
                <span style={{
                  fontSize: '0.65rem',
                  background: 'rgba(245,158,11,0.15)',
                  color: '#f59e0b',
                  padding: '2px 8px',
                  borderRadius: '12px',
                  whiteSpace: 'nowrap',
                }}>{item.badge}</span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
