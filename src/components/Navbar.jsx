import React from 'react';

const Navbar = ({ user, onLogout }) => {
  return (
    <nav className="nav-container">
      <h2>Homies Attendance</h2>

      <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
        <button
          onClick={() => {
            document.body.classList.toggle("dark");
            localStorage.setItem(
              "theme",
              document.body.classList.contains("dark") ? "dark" : "light"
            );
          }}
          style={{
            padding: '6px 14px',
            borderRadius: '6px',
            border: '1px solid #475569',
            background: 'transparent',
            color: 'inherit',
            cursor: 'pointer'
          }}
        >
          🌙
        </button>

        <span>{user.name}</span>
        <button className="logout-btn" onClick={onLogout}>Logout</button>
      </div>
    </nav>
  );
};

export default Navbar;
