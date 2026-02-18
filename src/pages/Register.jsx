import React, { useState } from 'react';

const Register = ({ setPage, onSuccess }) => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });

  const handleRegister = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.password) {
      alert("Fill all fields");
      return;
    }

    localStorage.setItem('userDB', JSON.stringify(formData));
    onSuccess(formData); // 👈 direct Home
  };

  return (
    <div className="auth-card" data-type="register">
      <h2>Create Account</h2>
      <p>Join our Attendance System</p>

      <form onSubmit={handleRegister}>
        <input placeholder="Full Name" onChange={e => setFormData({...formData, name: e.target.value})} />
        <input placeholder="Email" onChange={e => setFormData({...formData, email: e.target.value})} />
        <input placeholder="Password" type="password" onChange={e => setFormData({...formData, password: e.target.value})} />
        <button className="btn-main">Register</button>
      </form>

      <p>
        Already have an account?{' '}
        <span className="link-text" onClick={() => setPage('login')}>Login</span>
      </p>
      

    </div>
  );
};

export default Register;
