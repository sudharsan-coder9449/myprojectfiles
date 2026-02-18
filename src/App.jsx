import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import './App.css';

function App() {
  const [user, setUser] = useState(null);
  const [currentPage, setCurrentPage] = useState('register');

  // ✅ Check login + theme on refresh
  useEffect(() => {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setCurrentPage('home');
    }

    const theme = localStorage.getItem('theme');
    if (theme === 'dark') {
      document.body.classList.add('dark');
    }
  }, []);

  // ✅ After register / login success
  const handleAuthSuccess = (userData) => {
    localStorage.setItem('currentUser', JSON.stringify(userData));
    setUser(userData);
    setCurrentPage('home');
  };

  // ✅ Logout
  const onLogout = () => {
    localStorage.removeItem('currentUser');
    setUser(null);
    setCurrentPage('login');
  };

  return (
    <div className="App">
      {user && <Navbar user={user} onLogout={onLogout} />}

      {!user ? (
        currentPage === 'register' ? (
          <Register
            setPage={setCurrentPage}
            onSuccess={handleAuthSuccess}
          />
        ) : (
          <Login
            setPage={setCurrentPage}
            onSuccess={handleAuthSuccess}
          />
        )
      ) : (
        <Home user={user} />
      )}
    </div>
  );
}

export default App;
