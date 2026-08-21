import React from 'react';
import { FaSignOutAlt } from 'react-icons/fa';

const LogoutButton = () => {
  const handleLogout = () => {
    localStorage.removeItem('username');
    window.location.reload();
  };

  return (
    <button
      onClick={handleLogout}
      style={{
        background: 'rgba(239, 68, 68, 0.1)',
        border: '1px solid rgba(239, 68, 68, 0.2)',
        borderRadius: '10px',
        padding: '8px 12px',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        gap: '6px',
        color: '#ef4444',
        fontSize: '0.8rem',
        fontFamily: 'Vazirmatn, sans-serif',
        transition: 'all 150ms ease',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = 'rgba(239, 68, 68, 0.2)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = 'rgba(239, 68, 68, 0.1)';
      }}
    >
      <FaSignOutAlt size={14} />
      <span>خروج</span>
    </button>
  );
};

export default LogoutButton;
