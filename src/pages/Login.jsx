import React, { useState } from 'react';

const Login = ({ setPage, onSuccess }) => {
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');

  const handleLogin = () => {
    const savedUser = JSON.parse(localStorage.getItem('userDB'));

    if (savedUser && savedUser.email === email && savedUser.password === pass) {
      onSuccess(savedUser);
    } else {
      alert("Invalid Email or Password");
    }
  };

  return (
    <div className="auth-card" data-type="login">
      <h2>Welcome Back</h2>
      <input placeholder="Email" onChange={e => setEmail(e.target.value)} />
      <input placeholder="Password" type="password" onChange={e => setPass(e.target.value)} />
      <button className="btn-main" onClick={handleLogin}>Login</button>

      <p>
        New user?{' '}
        <span className="link-text" onClick={() => setPage('register')}>Register</span>
      </p>
      

    </div>
  );
};

export default Login;
