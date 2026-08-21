import React, { useState } from 'react';
import axios from 'axios';
import { FaUser, FaLock, FaEye, FaEyeSlash } from 'react-icons/fa';

const AuthComponent = () => {
  const [loginData, setLoginData] = useState({ username: '', password: '' });
  const [isLoggedIn, setLoggedIn] = useState(false);
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  React.useEffect(() => {
    const username = localStorage.getItem('username');
    if (username) setLoggedIn(true);
  }, []);

  const handleLogin = async () => {
    if (!loginData.username || !loginData.password) {
      setError('لطفاً نام کاربری و رمز عبور را وارد کنید');
      setTimeout(() => setError(''), 3000);
      return;
    }
    setIsLoading(true);
    try {
      const response = await axios.get(
        `http://localhost:8184/users?username=${loginData.username}&password=${loginData.password}`
      );
      const ss = response.data[0].username;
      localStorage.setItem('username', ss);
      localStorage.setItem('theme', 'dark');
      setLoggedIn(true);
      window.location.href = '../../';
    } catch (error) {
      setError('نام کاربری یا رمز عبور اشتباه است');
      setTimeout(() => setError(''), 3000);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegister = async () => {
    if (!loginData.username || !loginData.password) {
      setError('لطفاً نام کاربری و رمز عبور را وارد کنید');
      setTimeout(() => setError(''), 3000);
      return;
    }
    setIsLoading(true);
    try {
      const usernameExists = await axios.get(
        `http://localhost:8184/users?username=${loginData.username}`
      );
      if (usernameExists.data.length > 0) {
        setError('این نام کاربری قبلاً انتخاب شده');
        setTimeout(() => setError(''), 3000);
        setIsLoading(false);
        return;
      }
      await axios.post('http://localhost:8184/users', loginData);
      const response2 = await axios.get(
        `http://localhost:8184/users?username=${loginData.username}`
      );
      const ss = response2.data[0].username;
      localStorage.setItem('username', ss);
      localStorage.setItem('theme', 'dark');
      setLoggedIn(true);
      window.location.href = '../../';
    } catch (error) {
      setError('خطا در ثبت نام');
      setTimeout(() => setError(''), 3000);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleLogin();
  };

  if (isLoggedIn) return null;

  return (
    <div style={{
      minHeight: '100vh',
      background: '#0a0e1a',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      direction: 'rtl',
      padding: '20px',
    }}>
      <div style={{
        display: 'flex',
        width: '100%',
        maxWidth: '900px',
        minHeight: '500px',
        borderRadius: '20px',
        overflow: 'hidden',
        boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
        border: '1px solid rgba(255,255,255,0.06)',
      }}>
        {/* Left Panel - Branding */}
        <div style={{
          flex: '1',
          background: 'linear-gradient(135deg, #0d1220 0%, #1a1f2e 100%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '40px',
          position: 'relative',
          overflow: 'hidden',
        }}>
          <div style={{
            position: 'absolute',
            top: '-50%',
            left: '-50%',
            width: '200%',
            height: '200%',
            background: 'radial-gradient(circle at 30% 50%, rgba(245,158,11,0.08) 0%, transparent 50%)',
            pointerEvents: 'none',
          }} />
          <img
            src={require('./components/images/logo.png')}
            alt="لوگو"
            style={{ width: 80, height: 80, marginBottom: 20, position: 'relative' }}
          />
          <h1 style={{
            color: '#f59e0b',
            fontSize: '1.8rem',
            fontWeight: 700,
            marginBottom: 8,
            position: 'relative',
          }}>سم زدا</h1>
          <p style={{
            color: '#94a3b8',
            fontSize: '0.9rem',
            textAlign: 'center',
            lineHeight: 1.6,
            position: 'relative',
          }}>سامانه مدیریت زمان<br />دانش‌آموزان</p>

          <div style={{
            marginTop: 40,
            display: 'flex',
            flexDirection: 'column',
            gap: 16,
            position: 'relative',
          }}>
            {['پیگیری روزانه برنامه‌ها', 'گزارش‌گیری پیشرفته', ' مدیریت اولویت‌ها'].map((text, i) => (
              <div key={i} style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                color: '#64748b',
                fontSize: '0.85rem',
              }}>
                <div style={{
                  width: 6,
                  height: 6,
                  borderRadius: '50%',
                  background: '#f59e0b',
                  opacity: 0.6,
                }} />
                {text}
              </div>
            ))}
          </div>
        </div>

        {/* Right Panel - Form */}
        <div style={{
          flex: '1.2',
          background: '#111827',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '40px',
        }}>
          <div style={{ width: '100%', maxWidth: 320 }}>
            <h2 style={{
              color: '#f1f5f9',
              fontSize: '1.3rem',
              fontWeight: 600,
              marginBottom: 8,
              textAlign: 'center',
            }}>ورود / ثبت نام</h2>
            <p style={{
              color: '#64748b',
              fontSize: '0.8rem',
              textAlign: 'center',
              marginBottom: 32,
            }}>با نام کاربری خود وارد شوید</p>

            {/* Username */}
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: 'block', color: '#94a3b8', fontSize: '0.8rem', marginBottom: 6 }}>نام کاربری</label>
              <div style={{ position: 'relative' }}>
                <FaUser style={{
                  position: 'absolute',
                  right: 12,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: '#64748b',
                  fontSize: 14,
                }} />
                <input
                  type="text"
                  placeholder="نام کاربری خود را وارد کنید"
                  value={loginData.username}
                  onChange={(e) => setLoginData({ ...loginData, username: e.target.value })}
                  onKeyDown={handleKeyDown}
                  style={{
                    width: '100%',
                    background: '#161b2e',
                    border: '1px solid rgba(255,255,255,0.06)',
                    borderRadius: '10px',
                    padding: '12px 40px 12px 12px',
                    color: '#f1f5f9',
                    fontSize: '0.9rem',
                    fontFamily: 'Vazirmatn, sans-serif',
                    outline: 'none',
                    transition: 'border-color 150ms ease',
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
            </div>

            {/* Password */}
            <div style={{ marginBottom: 24 }}>
              <label style={{ display: 'block', color: '#94a3b8', fontSize: '0.8rem', marginBottom: 6 }}>رمز عبور</label>
              <div style={{ position: 'relative' }}>
                <FaLock style={{
                  position: 'absolute',
                  right: 12,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: '#64748b',
                  fontSize: 14,
                }} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="رمز عبور خود را وارد کنید"
                  value={loginData.password}
                  onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                  onKeyDown={handleKeyDown}
                  style={{
                    width: '100%',
                    background: '#161b2e',
                    border: '1px solid rgba(255,255,255,0.06)',
                    borderRadius: '10px',
                    padding: '12px 40px 12px 40px',
                    color: '#f1f5f9',
                    fontSize: '0.9rem',
                    fontFamily: 'Vazirmatn, sans-serif',
                    outline: 'none',
                    transition: 'border-color 150ms ease',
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
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{
                    position: 'absolute',
                    left: 12,
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'none',
                    border: 'none',
                    color: '#64748b',
                    cursor: 'pointer',
                    padding: 4,
                  }}
                >
                  {showPassword ? <FaEyeSlash size={14} /> : <FaEye size={14} />}
                </button>
              </div>
            </div>

            {/* Error */}
            {error && (
              <div style={{
                background: 'rgba(239,68,68,0.1)',
                border: '1px solid rgba(239,68,68,0.2)',
                borderRadius: '10px',
                padding: '10px 14px',
                marginBottom: 16,
                color: '#ef4444',
                fontSize: '0.8rem',
                textAlign: 'center',
              }}>{error}</div>
            )}

            {/* Buttons */}
            <div style={{ display: 'flex', gap: 10 }}>
              <button
                onClick={handleLogin}
                disabled={isLoading}
                style={{
                  flex: 1,
                  background: 'linear-gradient(135deg, #f59e0b, #d97706)',
                  color: '#000',
                  border: 'none',
                  borderRadius: '10px',
                  padding: '12px',
                  fontWeight: 600,
                  fontSize: '0.9rem',
                  fontFamily: 'Vazirmatn, sans-serif',
                  cursor: isLoading ? 'not-allowed' : 'pointer',
                  opacity: isLoading ? 0.7 : 1,
                  transition: 'all 150ms ease',
                }}
              >
                {isLoading ? '...' : 'ورود'}
              </button>
              <button
                onClick={handleRegister}
                disabled={isLoading}
                style={{
                  flex: 1,
                  background: 'rgba(99, 102, 241, 0.15)',
                  color: '#6366f1',
                  border: '1px solid rgba(99, 102, 241, 0.2)',
                  borderRadius: '10px',
                  padding: '12px',
                  fontWeight: 600,
                  fontSize: '0.9rem',
                  fontFamily: 'Vazirmatn, sans-serif',
                  cursor: isLoading ? 'not-allowed' : 'pointer',
                  opacity: isLoading ? 0.7 : 1,
                  transition: 'all 150ms ease',
                }}
              >
                {isLoading ? '...' : 'ثبت نام'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthComponent;
