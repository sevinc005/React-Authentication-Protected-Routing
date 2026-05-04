import React, { useState } from 'react';
import { useRegister } from '../hooks/useAuth';
import './LoginPage.css';

const RegisterPage = () => {
  const [username, setUsername] = useState(''); // İstifadəçi adı üçün state
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { mutate, isPending } = useRegister();

  const handleSubmit = (e) => {
    e.preventDefault();
    mutate({ username, email, password });
  };

  return (
    <div className="login-container">
      <form onSubmit={handleSubmit} className="login-card">
        <h2 className="login-title">Qeydiyyat</h2>
        <div className="input-group">
          <label>İstifadəçi adı:</label>
          <input 
            type="text" 
            className="input-field"
            value={username} 
            onChange={(e) => setUsername(e.target.value)} 
            placeholder="Məsələn: murad_01"
            required 
          />
        </div>

        <div className="input-group">
          <label>Email:</label>
          <input 
            type="email" 
            className="input-field"
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
            placeholder="E-mail ünvanınız"
            required 
          />
        </div>

        <div className="input-group">
          <label>Şifrə:</label>
          <input 
            type="password" 
            className="input-field"
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
            placeholder="Şifrəniz"
            required 
          />
        </div>

        <button type="submit" disabled={isPending} className="login-button">
          {isPending ? 'Hesab yaradılır...' : 'Qeydiyyatdan keç'}
        </button>
      </form>
    </div>
  );
};

export default RegisterPage;